import { createClient } from '@supabase/supabase-js';

// these read the values from your .env file
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// this connects your app to your Supabase project
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
