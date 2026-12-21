import React, { createContext, useContext, useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { toast } from "sonner";

export interface AdminUser {
  id: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: AdminUser | null;
  isAuthenticated: boolean;
  isDemoMode: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const CMS_STORAGE_KEYS = ["suhrid_dynamic_cms_v2", "suhrid_dynamic_cms_v1"];

/** Strips cached inquiry PII from browser storage when no staff member is signed in. */
function clearCachedInquiries() {
  for (const key of CMS_STORAGE_KEYS) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && "inquiries" in parsed) {
        delete parsed.inquiries;
        localStorage.setItem(key, JSON.stringify(parsed));
      }
    } catch {
      // Ignore malformed cache entries
    }
  }
}

async function verifyAdminAccess(authUser: User): Promise<boolean> {
  if (authUser.app_metadata?.role === "admin") {
    return true;
  }
  if (!supabase) return false;

  try {
    const { data, error } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", authUser.id)
      .maybeSingle();

    if (!error && data) {
      return true;
    }

    if (authUser.email) {
      const { data: emailMatch, error: emailError } = await supabase
        .from("admin_users")
        .select("user_id")
        .ilike("email", authUser.email)
        .maybeSingle();

      if (!emailError && emailMatch) {
        return true;
      }
    }
  } catch (err) {
    console.error("Admin verification error:", err);
  }

  return false;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const isCloud = isSupabaseConfigured();

  useEffect(() => {
    let mounted = true;
    let subscription: { unsubscribe: () => void } | null = null;

    const applySessionUser = async (sessionUser: User | null) => {
      if (!sessionUser) {
        if (mounted) setUser(null);
        return;
      }

      const allowed = await verifyAdminAccess(sessionUser);
      if (!mounted) return;

      if (allowed) {
        setUser({
          id: sessionUser.id,
          email: sessionUser.email || "",
          role: "admin",
        });
      } else {
        setUser(null);
        clearCachedInquiries();
        if (supabase) {
          await supabase.auth.signOut();
        }
      }
    };

    const initAuth = async () => {
      try {
        if (isCloud && supabase) {
          const {
            data: { session },
          } = await supabase.auth.getSession();

          await applySessionUser(session?.user ?? null);

          const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
            void applySessionUser(nextSession?.user ?? null);
          });
          subscription = data.subscription;
        } else if (mounted) {
          setUser(null);
        }
      } catch (err) {
        console.error("Auth initialization error:", err);
      } finally {
        if (mounted) setIsLoading(false);
      }
    };

    void initAuth();

    return () => {
      mounted = false;
      subscription?.unsubscribe();
    };
  }, [isCloud]);

  const login = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      if (isCloud && supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) {
          return { success: false, error: error.message };
        }

        if (data.user) {
          const allowed = await verifyAdminAccess(data.user);
          if (!allowed) {
            await supabase.auth.signOut();
            setUser(null);
            clearCachedInquiries();
            return {
              success: false,
              error:
                "This account is not authorized for Staff Portal access. Ask an administrator to add your email to public.admin_users.",
            };
          }

          setUser({
            id: data.user.id,
            email: data.user.email || email.trim(),
            role: "admin",
          });
          toast.success("Welcome back!", {
            description: "Your website editor is ready.",
          });
          return { success: true };
        }
      }

      return {
        success: false,
        error: "Online sign-in is not available right now. Please try again later or contact support.",
      };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to sign in";
      return { success: false, error: msg };
    }
  };

  const logout = async () => {
    try {
      if (isCloud && supabase) {
        await supabase.auth.signOut();
      }
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      clearCachedInquiries();
      setUser(null);
      toast.info("Signed out successfully");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isDemoMode: false,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
