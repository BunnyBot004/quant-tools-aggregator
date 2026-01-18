/**
 * Supabase client configuration for Quantify
 * Shared authentication across all apps in the Quantify suite
 */

import { createClient } from '@supabase/supabase-js';

// These should match Quanto's Supabase instance for unified auth
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://ubzebztespxxbqwrlght.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InViemVienRlc3B4eGJxd3JsZ2h0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQzMTQ2OTAsImV4cCI6MjA2OTg5MDY5MH0.5n8rR2TIxSlSnYGz0010bh9C_YVsBDRxldWHE8foZe0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
