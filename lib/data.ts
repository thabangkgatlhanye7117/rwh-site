import 'server-only'
import { supabaseAdmin } from './supabase'
import {
  placeholderRuns, placeholderMarathons, placeholderGallery, placeholderMembers, placeholderQuote,
  type RunItem, type MarathonItem, type GalleryPhoto, type MemberItem, type QuoteItem,
} from './content'

// Every function falls back to clearly-marked placeholders if Supabase is not
// configured or returns nothing, so the site always renders.
// PUBLIC member data is limited to first_name, photo_url, why_i_run. Never email.

export async function getUpcomingRuns(limit = 8): Promise<{ runs: RunItem[]; placeholder: boolean }> {
  const db = supabaseAdmin()
  if (db) {
    const { data } = await db.from('runs').select('*').gte('run_date', new Date().toISOString()).order('run_date').limit(limit)
    if (data && data.length) return { runs: data as RunItem[], placeholder: false }
  }
  return { runs: placeholderRuns().slice(0, limit), placeholder: true }
}

export async function getUpcomingMarathons(): Promise<MarathonItem[]> {
  const db = supabaseAdmin()
  if (db) {
    const today = new Date().toISOString().slice(0, 10)
    const { data } = await db.from('marathons').select('*').gte('race_date', today).order('race_date')
    if (data && data.length) return data as MarathonItem[]
  }
  return placeholderMarathons
}

export async function getGallery(): Promise<GalleryPhoto[]> {
  const db = supabaseAdmin()
  if (db) {
    const { data } = await db
      .from('marathon_photos')
      .select('id,image_url,caption,year,marathons(name)')
      .order('sort_order')
    if (data && data.length) {
      return (data as any[]).map((p) => ({
        id: p.id, image_url: p.image_url, caption: p.caption, year: p.year, marathon: p.marathons?.name ?? null,
      }))
    }
  }
  return placeholderGallery
}

export async function getLatestMembers(limit = 10): Promise<{ members: MemberItem[]; placeholder: boolean }> {
  const db = supabaseAdmin()
  if (db) {
    const { data } = await db
      .from('members')
      .select('id,first_name,photo_url,why_i_run')
      .eq('status', 'approved')
      .eq('display_consent', true)
      .order('created_at', { ascending: false })
      .limit(limit)
    if (data && data.length) return { members: data as MemberItem[], placeholder: false }
  }
  return { members: placeholderMembers, placeholder: true }
}

export async function getQuoteOfWeek(): Promise<QuoteItem | null> {
  const db = supabaseAdmin()
  if (db) {
    const { data } = await db
      .from('quote_of_week')
      .select('quote, members(first_name, photo_url)')
      .eq('is_active', true)
      .order('week_start', { ascending: false })
      .limit(1)
    const row = (data as any[] | null)?.[0]
    if (row) return { quote: row.quote, first_name: row.members?.first_name ?? '', photo_url: row.members?.photo_url ?? null }
    return null // database is live but no quote picked: hide the section
  }
  return placeholderQuote
}
