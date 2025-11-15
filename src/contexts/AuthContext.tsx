import { createContext, useContext, useEffect, useState } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, metadata: { dni: string; nombre_completo: string; fecha_nacimiento: string }) => Promise<void>;
  signIn: (dni: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, metadata: { dni: string; nombre_completo: string; fecha_nacimiento: string }) => {
    try {
      const redirectUrl = `${window.location.origin}/`;
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: redirectUrl,
          data: metadata
        }
      });
      
      if (error) throw error;
      
      toast.success("Registro exitoso", {
        description: "Tu cuenta ha sido creada correctamente"
      });
      navigate("/");
    } catch (error: any) {
      toast.error("Error en el registro", {
        description: error.message
      });
      throw error;
    }
  };

  const signIn = async (dni: string, password: string) => {
    try {
      // Call edge function to get email from DNI
      const { data: emailData, error: emailError } = await supabase.functions.invoke('login-with-dni', {
        body: { dni, password }
      });

      if (emailError || !emailData?.email) {
        throw new Error("DNI no encontrado");
      }

      const { error } = await supabase.auth.signInWithPassword({
        email: emailData.email,
        password,
      });

      if (error) throw error;

      toast.success("Inicio de sesión exitoso");
      navigate("/");
    } catch (error: any) {
      toast.error("Error al iniciar sesión", {
        description: error.message
      });
      throw error;
    }
  };

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      toast.success("Sesión cerrada correctamente");
      navigate("/auth");
    } catch (error: any) {
      toast.error("Error al cerrar sesión", {
        description: error.message
      });
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
