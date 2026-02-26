import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('CRITICAL ERROR: Supabase Environment Variables are missing entirely. Vercel must be redeployed with the keys.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
