import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface PortfolioImage {
  id: string;
  title: string;
  description: string;
  category: 'wedding' | 'portrait' | 'maternity' | 'fashion' | 'event' | 'album';
  image_url: string;
  thumbnail_url?: string;
  ai_confidence: number;
  likes_count: number;
  is_featured: boolean;
  sort_order: number;
  featured_section: string | null;
  created_at: string;
  updated_at: string;
}
