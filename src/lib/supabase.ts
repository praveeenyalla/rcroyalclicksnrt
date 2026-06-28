import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

if (!isSupabaseConfigured) {
  console.warn(
    'Warning: Supabase environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY) are missing. ' +
    'The app will run in offline/local-fallback mode.'
  );
}

// Create a mock Supabase client if not configured to prevent runtime crashes.
const createMockSupabase = () => {
  const makeChainableMock = (finalValue: any): any => {
    const proxy: any = new Proxy(() => {}, {
      get(_target, prop) {
        if (prop === 'then') {
          return (resolve: any) => resolve(finalValue);
        }
        return () => proxy;
      }
    });
    return proxy;
  };

  const SESSION_KEY = 'royalclicks_local_session';
  const ADMIN_EMAIL = 'royalphotographynrt@gmail.com';
  const ADMIN_PASSWORD = 'Suhanasmath@63643';
  const ADMIN_ID = 'local-admin-id';

  const mockAuth = {
    getSession: () => {
      const hasSession = sessionStorage.getItem(SESSION_KEY) === 'true';
      return Promise.resolve({
        data: {
          session: hasSession ? { user: { id: ADMIN_ID, email: ADMIN_EMAIL } } : null
        },
        error: null
      });
    },
    signInWithPassword: ({ email, password }: any) => {
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        sessionStorage.setItem(SESSION_KEY, 'true');
        return Promise.resolve({
          data: { user: { id: ADMIN_ID, email } },
          error: null
        });
      }
      return Promise.resolve({
        data: { user: null },
        error: new Error('Invalid email or password.')
      });
    },
    signOut: () => {
      sessionStorage.removeItem(SESSION_KEY);
      return Promise.resolve({ error: null });
    },
  };

  const mockStorage = {
    from: () => ({
      upload: () => Promise.resolve({ data: null, error: new Error('Supabase is not configured') }),
      getPublicUrl: () => ({ data: { publicUrl: '' } }),
    }),
  };

  return {
    from: (table: string) => {
      if (table === 'admin_users') {
        const hasSession = sessionStorage.getItem(SESSION_KEY) === 'true';
        return makeChainableMock({
          data: hasSession ? { id: ADMIN_ID, email: ADMIN_EMAIL } : null,
          error: null
        });
      }
      return makeChainableMock({ data: null, error: null });
    },
    auth: mockAuth,
    storage: mockStorage,
  } as any;
};

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createMockSupabase();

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
