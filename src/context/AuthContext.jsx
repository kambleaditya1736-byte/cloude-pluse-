import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext(null);

function authErrorMessage(error) {
  if (!error) return 'Authentication failed. Please try again.';
  const code = error.code || '';
  const message = error.message?.toLowerCase() || '';
  if (code === 'over_email_send_rate_limit') {
    return 'Too many confirmation emails have been sent. Please wait a few minutes before requesting another signup email.';
  }
  if (code === 'over_request_rate_limit') {
    return 'Too many signup requests were sent recently. Please wait a few minutes, then try again.';
  }
  if (message.includes('invalid login credentials')) return 'The email or password is incorrect.';
  if (message.includes('email not confirmed')) return 'Please verify your email before signing in.';
  if (message.includes('user already registered')) return 'An account already exists with this email.';
  if (message.includes('password')) return 'The password does not meet the account requirements.';
  if (message.includes('rate limit')) return 'Too many attempts. Please wait a few minutes before trying again.';
  return error.message || 'Authentication failed. Please try again.';
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = async (authUser) => {
    if (!authUser) {
      setProfile(null);
      return null;
    }
    const { data, error } = await supabase
      .from('profiles')
      .select('id, full_name, avatar_url, created_at, updated_at')
      .eq('id', authUser.id)
      .maybeSingle();
    if (error) {
      setProfile(null);
      return null;
    }
    setProfile(data);
    return data;
  };

  const refreshProfile = async () => {
    if (!user) return null;
    return loadProfile(user);
  };

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) {
        setSession(null);
        setUser(null);
        setProfile(null);
      } else {
        const restoredSession = data.session;
        setSession(restoredSession);
        setUser(restoredSession?.user ?? null);
        loadProfile(restoredSession?.user ?? null);
      }
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      setLoading(false);
      loadProfile(nextSession?.user ?? null);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(authErrorMessage(error));
    return data;
  };

  const signUp = async ({ email, password, name }) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name.trim() } },
    });
    if (error) {
      const authError = new Error(authErrorMessage(error));
      authError.code = error.code;
      authError.status = error.status;
      throw authError;
    }
    return data;
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(authErrorMessage(error));
  };

  const value = useMemo(() => ({
    session,
    user,
    profile,
    loading,
    refreshProfile,
    signIn,
    signUp,
    signOut,
  }), [session, user, profile, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
