import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Language } from '../types';

export type UserRole = 'resident' | 'authority' | 'admin';

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  role: UserRole;
  displayName: string;
  preferredLanguage: Language;
  assignedWards: string[];
  loading: boolean;
  signOut: () => Promise<void>;
  refreshAuthData: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  session: null,
  user: null,
  role: 'resident',
  displayName: '',
  preferredLanguage: 'en',
  assignedWards: [],
  loading: false,
  signOut: async () => {},
  refreshAuthData: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole>('resident');
  const [displayName, setDisplayName] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState<Language>('en');
  const [assignedWards, setAssignedWards] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);

  const loadUserDetails = useCallback(async (uid: string) => {
    if (!supabase) return;
    try {
      const [roleRes, profileRes, wardsRes] = await Promise.all([
        supabase.from('user_roles').select('role').eq('user_id', uid).maybeSingle(),
        supabase.from('profiles').select('display_name, preferred_language').eq('id', uid).maybeSingle(),
        supabase.from('authority_memberships').select('ward_name').eq('user_id', uid),
      ]);

      const fetchedRole = roleRes.data?.role;
      if (fetchedRole === 'admin' || fetchedRole === 'authority' || fetchedRole === 'resident') {
        setRole(fetchedRole);
      } else {
        setRole('resident');
      }

      if (profileRes.data) {
        setDisplayName(profileRes.data.display_name || '');
        const lang = profileRes.data.preferred_language;
        if (lang === 'en' || lang === 'hi' || lang === 'mr' || lang === 'ur') {
          setPreferredLanguage(lang);
        }
      }

      if (wardsRes.data) {
        setAssignedWards(wardsRes.data.map((w: { ward_name: string }) => w.ward_name));
      } else {
        setAssignedWards([]);
      }
    } catch {
      setRole('resident');
      setAssignedWards([]);
    }
  }, []);

  const refreshAuthData = useCallback(async () => {
    if (user) {
      await loadUserDetails(user.id);
    }
  }, [user, loadUserDetails]);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    let mounted = true;

    supabase.auth.getSession().then(async ({ data }) => {
      if (!mounted) return;
      const currentSession = data.session;
      setSession(currentSession);
      setUser(currentSession?.user ?? null);
      if (currentSession?.user) {
        await loadUserDetails(currentSession.user.id);
      }
      if (mounted) setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
      if (!mounted) return;
      setSession(newSession);
      setUser(newSession?.user ?? null);
      if (newSession?.user) {
        await loadUserDetails(newSession.user.id);
      } else {
        setRole('resident');
        setDisplayName('');
        setAssignedWards([]);
      }
      setLoading(false);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [loadUserDetails]);

  const signOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
    setUser(null);
    setRole('resident');
    setDisplayName('');
    setAssignedWards([]);
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        role,
        displayName,
        preferredLanguage,
        assignedWards,
        loading,
        signOut,
        refreshAuthData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
