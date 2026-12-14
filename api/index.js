import 'dotenv/config';
import express from 'express';
import crypto from 'node:crypto';
import helmet from 'helmet';
import { z } from 'zod';
import { insertEnquiryToSupabase, isSupabaseConfigured } from '../server/supabase.js';
import {
  STATIC_FAQS,
  STATIC_PROJECTS,
  STATIC_SETTINGS,
  STATIC_TESTIMONIALS,
} from '../server/staticData.js';

const app = express();

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(express.json({ limit: '2mb' }));

function cleanText(val) {
  if (typeof val !== 'string') return '';
  return val.replace(/[<>]/g, '').trim();
}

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
  website_hp: z.string().optional().default(''),
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: '2ofUs API (Vercel)',
    supabaseConfigured: isSupabaseConfigured(),
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/content', (_req, res) => {
  res.json({
    settings: STATIC_SETTINGS,
    projects: STATIC_PROJECTS,
    services: [],
    packages: [],
    faqs: STATIC_FAQS,
    testimonials: STATIC_TESTIMONIALS,
  });
});

app.get('/api/projects/:slug', (req, res) => {
  const project = STATIC_PROJECTS.find((p) => p.slug === req.params.slug);
  if (!project) {
    return res.status(404).json({ error: 'Project not found.' });
  }
  const related = STATIC_PROJECTS.filter((p) => p.slug !== req.params.slug).slice(0, 3);
  return res.json({ project, related });
});

app.post('/api/enquiries', async (req, res) => {
  const parsed = enquirySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: 'Please check the form fields.',
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const data = parsed.data;
  if (data.website_hp && data.website_hp.trim().length > 0) {
    return res.status(201).json({ ok: true, id: 0 });
  }

  if (!isSupabaseConfigured()) {
    return res.status(500).json({
      error:
        'Supabase is not configured on the server yet. Add SUPABASE_URL and SUPABASE_ANON_KEY in Vercel Environment Variables and redeploy.',
    });
  }

  const emailNorm = cleanText(data.email).toLowerCase();
  const businessNorm = cleanText(data.business_name).toLowerCase();
  const hash = crypto
    .createHash('sha256')
    .update(`${emailNorm}|${businessNorm}|${data.source}`)
    .digest('hex');

  const payload = {
    source: data.source,
    business_name: cleanText(data.business_name),
    business_type: cleanText(data.business_type),
    city: cleanText(data.city),
    existing_website: cleanText(data.existing_website),
    services_selected: data.services_selected.map(cleanText).filter(Boolean),
    timeline: cleanText(data.timeline),
    goals: cleanText(data.goals),
    contact_name: cleanText(data.contact_name),
    phone: cleanText(data.phone),
    email: emailNorm,
    submission_hash: hash,
  };

  try {
    const sbRes = await insertEnquiryToSupabase(payload);
    return res.status(201).json({
      ok: true,
      id: sbRes.id,
      supabaseSynced: true,
      message:
        'Enquiry received! Our team will review your business details and reply within 1 business day.',
    });
  } catch (err) {
    console.error('[Vercel Supabase Enquiry Error]', err.message);
    return res.status(502).json({
      error: `Could not save enquiry: ${err.message}`,
    });
  }
});

app.use((err, _req, res, _next) => {
  console.error('[Vercel API Error]', err);
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});

export default app;
