import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { dni, password } = await req.json();

    if (!dni || !password) {
      return new Response(
        JSON.stringify({ error: 'DNI y contraseña son requeridos' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Buscar perfil por DNI
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id')
      .eq('dni', dni)
      .single();

    if (profileError || !profile) {
      return new Response(
        JSON.stringify({ error: 'DNI no encontrado' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 404 }
      );
    }

    // Obtener el email del usuario
    const { data: { user }, error: userError } = await supabase.auth.admin.getUserById(profile.id);

    if (userError || !user?.email) {
      return new Response(
        JSON.stringify({ error: 'Error al encontrar usuario' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 404 }
      );
    }

    // Retornar el email para que el cliente pueda hacer login
    return new Response(
      JSON.stringify({ email: user.email }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    );
  } catch (error) {
    console.error('Error in login-with-dni:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Error desconocido' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    );
  }
});
