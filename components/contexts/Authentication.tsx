import { supabase } from "@/supabase";
import { Session, User } from "@supabase/supabase-js";
import { createContext, useContext, useEffect, useState } from "react";

type AuthContextType = {
  user: User | null;
  session: Session | null;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  loading: true,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    // 🔹 1. Check current session
    const getInitialSession = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (error) console.error("getSession error:", error);

      if (mounted) {
        setSession(data.session);
        setUser(data.session?.user ?? null);
        setLoading(false);
      }
    };

    getInitialSession();

    // 🔹 2. Listen for changes (login, logout, refresh)
    const { data: subscription } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (mounted) {
          // For SIGNED_IN events, ensure we have the latest session
          if (event === "SIGNED_IN" && session) {
            // Refresh session to ensure it's up to date
            const { data: { session: refreshedSession } } = await supabase.auth.getSession();
            setSession(refreshedSession);
            setUser(refreshedSession?.user ?? null);
          } else {
            setSession(session);
            setUser(session?.user ?? null);
          }
          setLoading(false);
        }
      }
    );

    // 🔹 3. Cleanup listener on unmount
    return () => {
      mounted = false;
      subscription.subscription.unsubscribe();
    };
  }, []); // ✅ run only once

  return (
    <AuthContext.Provider value={{ user, session, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
