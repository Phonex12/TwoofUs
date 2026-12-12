import express from 'express';
import crypto from 'node:crypto';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { db, logActivity } from '../db.js';

const router = express.Router();

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests from this IP. Please try again in a few minutes.' },
});

function cleanText(val) {
  if (typeof val !== 'string') return '';
  return val.replace(/[<>]/g, '').trim();
}

function safeJsonParse(str, fallback) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

export function formatProject(row) {
  return {
    ...row,
    featured: Boolean(row.featured),
    objectives: safeJsonParse(row.objectives, []),
    services_provided: safeJsonParse(row.services_provided, []),
    gallery_images: safeJsonParse(row.gallery_images, []),
    desktop_preview_data: safeJsonParse(row.desktop_preview_data, {}),
    mobile_preview_data: safeJsonParse(row.mobile_preview_data, {}),
  };
}

export function getSettingsObject() {
  const rows = db.prepare('SELECT key, value FROM site_settings').all();
  const obj = {};
  for (const r of rows) {
    if (r.key === 'verifiedLogos') {
      obj[r.key] = safeJsonParse(r.value, []);
    } else if (r.key === 'showVerifiedLogos') {
      obj[r.key] = r.value === 'true';
    } else {
      obj[r.key] = r.value;
    }
  }
  return obj;
}

router.get('/content', (req, res) => {
  const settings = getSettingsObject();
  const projects = db
    .prepare('SELECT * FROM projects ORDER BY sort_order ASC, id ASC')
    .all()
    .map(formatProject);

  const services = db
    .prepare('SELECT * FROM services ORDER BY sort_order ASC, id ASC')
    .all()
    .map((s) => ({
      ...s,
      deliverables: safeJsonParse(s.deliverables, []),
    }));

  const packages = db
    .prepare('SELECT * FROM packages ORDER BY sort_order ASC, id ASC')
    .all()
    .map((p) => ({
      ...p,
      is_popular: Boolean(p.is_popular),
      features: safeJsonParse(p.features, {}),
    }));

  const faqs = db.prepare('SELECT * FROM faqs ORDER BY sort_order ASC, id ASC').all();

  const testimonials = db
    .prepare('SELECT * FROM testimonials ORDER BY sort_order ASC, id ASC')
    .all()
    .map((t) => ({
      ...t,
      is_sample: Boolean(t.is_sample),
    }));

  res.json({ settings, projects, services, packages, faqs, testimonials });
});

router.get('/projects/:slug', (req, res) => {
  const project = db.prepare('SELECT * FROM projects WHERE slug = ?').get(req.params.slug);
  if (!project) {
    return res.status(404).json({ error: 'Project not found.' });
  }
  const related = db
    .prepare('SELECT * FROM projects WHERE slug != ? ORDER BY sort_order ASC LIMIT 3')
    .all(req.params.slug)
    .map(formatProject);

  return res.json({
    project: formatProject(project),
    related,
  });
});

const enquirySchema = z.object({
  source: z
    .enum(['contact_form', 'presence_checker', 'custom_plan', 'quote_request'])
    .optional()
    .default('contact_form'),
  business_name: z.string().min(2, 'Business name is required').max(120),
  business_type: z.string().min(2, 'Business category is required').max(80),
  city: z.string().min(2, 'City is required').max(80),
  existing_website: z.string().max(250).optional().default(''),
  services_selected: z.array(z.string().max(100)).min(1, 'Select at least one service'),
  package_interest: z.string().max(60).optional().default(''),
  timeline: z.string().max(80).optional().default(''),
  budget_range: z.string().max(80).optional().default(''),
  goals: z.string().max(2000).optional().default(''),
  contact_name: z.string().min(2, 'Your name is required').max(100),
  phone: z.string().min(7, 'Valid phone / WhatsApp number is required').max(30),
  email: z.string().email('Valid email address is required').max(140),
  checker_score: z.number().int().min(0).max(100).nullable().optional().default(null),
  checker_answers: z.record(z.any()).nullable().optional().default(null),
  website_hp: z.string().optional().default(''),
});

router.post('/enquiries', enquiryLimiter, (req, res) => {
  const parsed = enquirySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: 'Please check the form fields.',
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const data = parsed.data;
  if (data.website_hp && data.website_hp.trim().length > 0) {
    // Honeypot triggered: pretend success without storing spam
    return res.status(201).json({ ok: true, id: 0 });
  }

  const emailNorm = cleanText(data.email).toLowerCase();
  const businessNorm = cleanText(data.business_name).toLowerCase();
  const hash = crypto
    .createHash('sha256')
    .update(`${emailNorm}|${businessNorm}|${data.source}`)
    .digest('hex');

  const recentDup = db
    .prepare(
      `SELECT id FROM enquiries
       WHERE submission_hash = ?
       AND datetime(created_at) >= datetime('now', '-10 minutes')`
    )
    .get(hash);

  if (recentDup) {
    return res.status(409).json({
      error: 'We already received this request a few minutes ago — our team will reach out shortly.',
    });
  }

  const cleanedServices = data.services_selected.map(cleanText).filter(Boolean);

  const result = db
    .prepare(`
      INSERT INTO enquiries (
        source, business_name, business_type, city, existing_website,
        services_selected, package_interest, timeline, budget_range, goals,
        contact_name, phone, email, checker_score, checker_answers,
        status, submission_hash
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?)
    `)
    .run(
      data.source,
      cleanText(data.business_name),
      cleanText(data.business_type),
      cleanText(data.city),
      cleanText(data.existing_website),
      JSON.stringify(cleanedServices),
      cleanText(data.package_interest),
      cleanText(data.timeline),
      cleanText(data.budget_range),
      cleanText(data.goals),
      cleanText(data.contact_name),
      cleanText(data.phone),
      emailNorm,
      data.checker_score,
      data.checker_answers ? JSON.stringify(data.checker_answers) : null,
      hash
    );

  logActivity(
    'new_enquiry',
    `${cleanText(data.business_name)} (${cleanText(data.business_type)}) via ${data.source}`
  );

  return res.status(201).json({
    ok: true,
    id: Number(result.lastInsertRowid),
    message: 'Enquiry received! Our team will review your business details and reply within 1 business day.',
  });
});

export default router;
