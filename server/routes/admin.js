import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { db, logActivity } from '../db.js';
import { COOKIE_NAME, requireAdmin, signAdminToken } from '../auth.js';
import { formatProject, getSettingsObject } from './public.js';

const router = express.Router();

const uploadDir = path.resolve(process.cwd(), 'server', 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase().replace(/[^a-z0-9.]/g, '');
    const base = path.basename(file.originalname, path.extname(file.originalname))
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, '-')
      .slice(0, 40);
    cb(null, `${Date.now()}-${base || 'asset'}${ext || '.png'}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/svg+xml'];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Only PNG, JPEG, WebP, GIF, or SVG images are allowed.'));
  },
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Please wait 15 minutes.' },
});

router.post('/login', loginLimiter, (req, res) => {
  const schema = z.object({
    email: z.string().email(),
    password: z.string().min(1),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Valid email and password are required.' });
  }

  const email = parsed.data.email.trim().toLowerCase();
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user || !bcrypt.compareSync(parsed.data.password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }

  const token = signAdminToken(user);
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  logActivity('admin_login', `Admin signed in: ${user.email}`);
  return res.json({
    ok: true,
    user: { id: user.id, email: user.email, name: user.name, role: user.role },
  });
});

router.post('/logout', (_req, res) => {
  res.clearCookie(COOKIE_NAME);
  res.json({ ok: true });
});

router.get('/me', requireAdmin, (req, res) => {
  res.json({ user: req.user });
});

router.get('/overview', requireAdmin, (_req, res) => {
  const totalEnquiries = db.prepare('SELECT COUNT(*) as c FROM enquiries').get().c;
  const newEnquiries = db.prepare("SELECT COUNT(*) as c FROM enquiries WHERE status = 'new'").get().c;
  const totalProjects = db.prepare('SELECT COUNT(*) as c FROM projects').get().c;
  const activePackages = db.prepare('SELECT COUNT(*) as c FROM packages').get().c;
  const recentActivity = db
    .prepare('SELECT * FROM activity_log ORDER BY id DESC LIMIT 12')
    .all();

  res.json({
    totalEnquiries,
    newEnquiries,
    totalProjects,
    activePackages,
    recentActivity,
  });
});

router.get('/enquiries', requireAdmin, (req, res) => {
  const { status, businessType, service, q } = req.query;
  const rows = db.prepare('SELECT * FROM enquiries ORDER BY id DESC').all();

  const mapped = rows
    .map((r) => ({
      ...r,
      services_selected: (() => {
        try {
          return JSON.parse(r.services_selected);
        } catch {
          return [];
        }
      })(),
      checker_answers: (() => {
        try {
          return r.checker_answers ? JSON.parse(r.checker_answers) : null;
        } catch {
          return null;
        }
      })(),
    }))
    .filter((r) => {
      if (status && status !== 'all' && r.status !== status) return false;
      if (businessType && businessType !== 'all' && r.business_type !== businessType) return false;
      if (service && service !== 'all') {
        const match = r.services_selected.some((s) =>
          s.toLowerCase().includes(String(service).toLowerCase())
        );
        if (!match) return false;
      }
      if (q && String(q).trim()) {
        const needle = String(q).toLowerCase().trim();
        const hay = `${r.business_name} ${r.contact_name} ${r.email} ${r.phone} ${r.city} ${r.goals}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });

  res.json({ enquiries: mapped });
});

router.patch('/enquiries/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const schema = z.object({
    status: z.enum(['new', 'contacted', 'qualified', 'proposal_sent', 'won', 'archived']).optional(),
    internal_notes: z.string().max(4000).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid update payload.' });
  }
  const existing = db.prepare('SELECT * FROM enquiries WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Enquiry not found.' });

  const nextStatus = parsed.data.status ?? existing.status;
  const nextNotes = parsed.data.internal_notes ?? existing.internal_notes;

  db.prepare("UPDATE enquiries SET status = ?, internal_notes = ?, updated_at = datetime('now') WHERE id = ?").run(
    nextStatus,
    nextNotes,
    id
  );
  logActivity('enquiry_updated', `Enquiry #${id} (${existing.business_name}) -> ${nextStatus}`);
  return res.json({ ok: true });
});

router.delete('/enquiries/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  db.prepare('DELETE FROM enquiries WHERE id = ?').run(id);
  logActivity('enquiry_deleted', `Deleted enquiry #${id}`);
  res.json({ ok: true });
});

// Upload image endpoint
router.post('/upload', requireAdmin, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file provided.' });
  }
  const url = `/uploads/${req.file.filename}`;
  logActivity('image_uploaded', `Uploaded ${req.file.filename}`);
  return res.json({ ok: true, url });
});

// Projects CRUD
router.post('/projects', requireAdmin, (req, res) => {
  const b = req.body;
  if (!b.title || !b.slug || !b.category) {
    return res.status(400).json({ error: 'Title, slug, and category are required.' });
  }
  try {
    const result = db
      .prepare(`
        INSERT INTO projects (
          slug, title, category, year, work_type, featured, hero_bg, accent_color,
          cover_image, hover_image, intro, challenge, objectives, creative_direction,
          design_process, services_provided, gallery_images, desktop_preview_data,
          mobile_preview_data, sort_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        String(b.slug).trim().toLowerCase().replace(/[^a-z0-9-]/g, '-'),
        b.title,
        b.category,
        b.year || '2026',
        b.work_type === 'client' ? 'client' : 'sample',
        b.featured ? 1 : 0,
        b.hero_bg || '#0A0A0C',
        b.accent_color || '#FF2E8B',
        b.cover_image || '/images/project-restaurant.png',
        b.hover_image || b.cover_image || '/images/project-restaurant-hover.png',
        b.intro || '',
        b.challenge || '',
        JSON.stringify(Array.isArray(b.objectives) ? b.objectives : []),
        b.creative_direction || '',
        b.design_process || '',
        JSON.stringify(Array.isArray(b.services_provided) ? b.services_provided : []),
        JSON.stringify(Array.isArray(b.gallery_images) ? b.gallery_images : []),
        JSON.stringify(b.desktop_preview_data || {}),
        JSON.stringify(b.mobile_preview_data || {}),
        Number(b.sort_order || 10)
      );
    logActivity('project_created', `Added project ${b.title}`);
    return res.status(201).json({ ok: true, id: Number(result.lastInsertRowid) });
  } catch (err) {
    return res.status(400).json({ error: err.message || 'Could not create project.' });
  }
});

router.put('/projects/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const b = req.body;
  const existing = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Project not found.' });

  db.prepare(`
    UPDATE projects SET
      title = ?, category = ?, year = ?, work_type = ?, featured = ?,
      hero_bg = ?, accent_color = ?, cover_image = ?, hover_image = ?,
      intro = ?, challenge = ?, objectives = ?, creative_direction = ?,
      design_process = ?, services_provided = ?, gallery_images = ?,
      desktop_preview_data = ?, mobile_preview_data = ?, sort_order = ?
    WHERE id = ?
  `).run(
    b.title ?? existing.title,
    b.category ?? existing.category,
    b.year ?? existing.year,
    b.work_type === 'client' ? 'client' : b.work_type === 'sample' ? 'sample' : existing.work_type,
    b.featured !== undefined ? (b.featured ? 1 : 0) : existing.featured,
    b.hero_bg ?? existing.hero_bg,
    b.accent_color ?? existing.accent_color,
    b.cover_image ?? existing.cover_image,
    b.hover_image ?? existing.hover_image,
    b.intro ?? existing.intro,
    b.challenge ?? existing.challenge,
    b.objectives ? JSON.stringify(b.objectives) : existing.objectives,
    b.creative_direction ?? existing.creative_direction,
    b.design_process ?? existing.design_process,
    b.services_provided ? JSON.stringify(b.services_provided) : existing.services_provided,
    b.gallery_images ? JSON.stringify(b.gallery_images) : existing.gallery_images,
    b.desktop_preview_data ? JSON.stringify(b.desktop_preview_data) : existing.desktop_preview_data,
    b.mobile_preview_data ? JSON.stringify(b.mobile_preview_data) : existing.mobile_preview_data,
    b.sort_order !== undefined ? Number(b.sort_order) : existing.sort_order,
    id
  );
  const updated = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
  logActivity('project_updated', `Updated project ${updated.title}`);
  return res.json({ ok: true, project: formatProject(updated) });
});

router.delete('/projects/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  db.prepare('DELETE FROM projects WHERE id = ?').run(id);
  logActivity('project_deleted', `Deleted project #${id}`);
  res.json({ ok: true });
});

// Services CRUD
router.post('/services', requireAdmin, (req, res) => {
  const b = req.body;
  if (!b.title || !b.slug) return res.status(400).json({ error: 'Title and slug required.' });
  const r = db
    .prepare('INSERT INTO services (slug, title, short_desc, full_desc, deliverables, sort_order) VALUES (?, ?, ?, ?, ?, ?)')
    .run(b.slug, b.title, b.short_desc || '', b.full_desc || '', JSON.stringify(b.deliverables || []), Number(b.sort_order || 10));
  logActivity('service_created', `Added service ${b.title}`);
  return res.status(201).json({ ok: true, id: Number(r.lastInsertRowid) });
});

router.put('/services/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const b = req.body;
  db.prepare('UPDATE services SET title = ?, short_desc = ?, full_desc = ?, deliverables = ?, sort_order = ? WHERE id = ?').run(
    b.title,
    b.short_desc,
    b.full_desc,
    JSON.stringify(b.deliverables || []),
    Number(b.sort_order || 0),
    id
  );
  logActivity('service_updated', `Updated service ${b.title}`);
  res.json({ ok: true });
});

router.delete('/services/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM services WHERE id = ?').run(Number(req.params.id));
  res.json({ ok: true });
});

// Packages CRUD
router.put('/packages/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const b = req.body;
  const priceVal = b.price_inr === '' || b.price_inr === null || b.price_inr === undefined ? null : Number(b.price_inr);
  db.prepare('UPDATE packages SET name = ?, tagline = ?, price_inr = ?, is_popular = ?, features = ? WHERE id = ?').run(
    b.name,
    b.tagline,
    Number.isFinite(priceVal) ? priceVal : null,
    b.is_popular ? 1 : 0,
    JSON.stringify(b.features || {}),
    id
  );
  logActivity('package_updated', `Updated package ${b.name}`);
  res.json({ ok: true });
});

// FAQs CRUD
router.post('/faqs', requireAdmin, (req, res) => {
  const { question, answer, sort_order } = req.body;
  if (!question || !answer) return res.status(400).json({ error: 'Question and answer required.' });
  const r = db
    .prepare('INSERT INTO faqs (question, answer, sort_order) VALUES (?, ?, ?)')
    .run(question, answer, Number(sort_order || 10));
  logActivity('faq_created', `Added FAQ: ${question.slice(0, 40)}`);
  return res.status(201).json({ ok: true, id: Number(r.lastInsertRowid) });
});

router.put('/faqs/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const { question, answer, sort_order } = req.body;
  db.prepare('UPDATE faqs SET question = ?, answer = ?, sort_order = ? WHERE id = ?').run(
    question,
    answer,
    Number(sort_order || 0),
    id
  );
  logActivity('faq_updated', `Updated FAQ #${id}`);
  res.json({ ok: true });
});

router.delete('/faqs/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM faqs WHERE id = ?').run(Number(req.params.id));
  res.json({ ok: true });
});

// Testimonials CRUD
router.post('/testimonials', requireAdmin, (req, res) => {
  const b = req.body;
  const r = db
    .prepare(`
      INSERT INTO testimonials (
        headline, quote, author_name, author_role, business_category,
        project_name, project_slug, photo_url, project_screenshot_url, is_sample, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    .run(
      b.headline || '',
      b.quote || '',
      b.author_name || '',
      b.author_role || '',
      b.business_category || '',
      b.project_name || '',
      b.project_slug || '',
      b.photo_url || '',
      b.project_screenshot_url || '',
      b.is_sample ? 1 : 0,
      Number(b.sort_order || 10)
    );
  logActivity('testimonial_created', `Added testimonial for ${b.project_name || b.author_name}`);
  return res.status(201).json({ ok: true, id: Number(r.lastInsertRowid) });
});

router.put('/testimonials/:id', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  const b = req.body;
  db.prepare(`
    UPDATE testimonials SET
      headline = ?, quote = ?, author_name = ?, author_role = ?, business_category = ?,
      project_name = ?, project_slug = ?, photo_url = ?, project_screenshot_url = ?, is_sample = ?
    WHERE id = ?
  `).run(
    b.headline,
    b.quote,
    b.author_name,
    b.author_role,
    b.business_category,
    b.project_name,
    b.project_slug || '',
    b.photo_url || '',
    b.project_screenshot_url || '',
    b.is_sample ? 1 : 0,
    id
  );
  logActivity('testimonial_updated', `Updated testimonial #${id}`);
  res.json({ ok: true });
});

router.delete('/testimonials/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM testimonials WHERE id = ?').run(Number(req.params.id));
  res.json({ ok: true });
});

// Site settings / homepage CMS
router.put('/settings', requireAdmin, (req, res) => {
  const upsert = db.prepare('INSERT INTO site_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value');
  for (const [k, v] of Object.entries(req.body || {})) {
    if (k === 'verifiedLogos') {
      upsert.run(k, JSON.stringify(Array.isArray(v) ? v : []));
    } else if (k === 'showVerifiedLogos') {
      upsert.run(k, v ? 'true' : 'false');
    } else if (typeof v === 'string' || typeof v === 'number') {
      upsert.run(k, String(v));
    }
  }
  logActivity('settings_updated', 'Updated site & homepage configuration');
  res.json({ ok: true, settings: getSettingsObject() });
});

export default router;
