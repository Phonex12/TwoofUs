import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
const supabaseKey = (
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  ''
).trim();

const enquiriesTable = (process.env.SUPABASE_ENQUIRIES_TABLE || 'enquiries').trim();

export const supabase =
  supabaseUrl && supabaseKey
    ? createClient(supabaseUrl, supabaseKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;

export function isSupabaseConfigured() {
  return Boolean(supabase);
}

export async function insertEnquiryToSupabase(enquiry) {
  if (!supabase) {
    return { skipped: true, ok: false };
  }

  const { error } = await supabase.from(enquiriesTable).insert([
    {
      source: enquiry.source,
      business_name: enquiry.business_name,
      business_type: enquiry.business_type,
      city: enquiry.city,
      existing_website: enquiry.existing_website,
      services_selected: enquiry.services_selected,
      timeline: enquiry.timeline,
      goals: enquiry.goals,
      contact_name: enquiry.contact_name,
      phone: enquiry.phone,
      email: enquiry.email,
      status: 'new',
      submission_hash: enquiry.submission_hash,
    },
  ]);

  if (error) {
    throw new Error(error.message || 'Supabase insert failed');
  }

  return { skipped: false, ok: true, id: null };
}
