import React, { createContext, useContext, useEffect, useState } from "react";

export interface User {
  id: string;
  email: string;
}

export interface Profile {
  id: string;
  user_id: string;
  display_name: string;
  avatar_url: string | null;
  bio?: string;
  location?: string;
  trust_score: number;
  sessions_completed?: number;
  availability?: string[];
}

interface AuthContextType {
  user: User | null;
  session: { access_token: string } | null;
  profile: Profile | null;
  loading: boolean;
  signUp: (email: string, password: string, displayName: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = "http://localhost:5000/api";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<{ access_token: string } | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load auth from localStorage on mount
    const token = localStorage.getItem("auth_token");
    const storedUser = localStorage.getItem("auth_user");
    
    if (token && storedUser) {
      setSession({ access_token: token });
      const userData = JSON.parse(storedUser);
      setUser({ id: userData.id, email: userData.email });
      setProfile({
        id: userData.id,
        user_id: userData.id,
        display_name: userData.displayName,
        avatar_url: userData.avatarUrl || null,
        trust_score: userData.trustScore || 0
      });
    }
    setLoading(false);
  }, []);

  const signUp = async (email: string, password: string, displayName: string) => {
    try {
      const res = await fetch(`${API_URL}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, displayName }),
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || "Signup failed");
      
      localStorage.setItem("auth_token", data.token);
      localStorage.setItem("auth_user", JSON.stringify(data.user));
      
      setSession({ access_token: data.token });
      setUser({ id: data.user.id, email: data.user.email });
      setProfile({
        id: data.user.id,
        user_id: data.user.id,
        display_name: data.user.displayName,
        avatar_url: data.user.avatarUrl || null,
        trust_score: data.user.trustScore || 0
      });
      
      return { error: null };
    } catch (error) {
      return { error: error as Error };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || "Login failed");
      
      localStorage.setItem("auth_token", data.token);
      localStorage.setItem("auth_user", JSON.stringify(data.user));
      
      setSession({ access_token: data.token });
      setUser({ id: data.user.id, email: data.user.email });
      setProfile({
        id: data.user.id,
        user_id: data.user.id,
        display_name: data.user.displayName,
        avatar_url: data.user.avatarUrl || null,
        trust_score: data.user.trustScore || 0
      });
      
      return { error: null };
    } catch (error) {
      return { error: error as Error };
    }
  };

  const signOut = async () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    setSession(null);
    setUser(null);
    setProfile(null);
  };

  const refreshProfile = async () => {
    // In a full implementation, this would fetch latest profile from backend
  };

  return (
    <AuthContext.Provider value={{
      user, session, profile, loading,
      signUp, signIn, signOut, refreshProfile,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
