import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const authHeader = req.headers.get('authorization') || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;
    if (!token) return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

    const { data: userData, error: userErr } = await supabase.auth.getUser(token);
    if (userErr || !userData?.user) return new Response(JSON.stringify({ error: 'Invalid token' }), { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

    const user = userData.user;

    // Check admin in profiles table (assumes `profiles` has `role` or `is_admin`)
    const { data: profile, error: profErr } = await supabase.from('profiles').select('id, role, is_admin').eq('id', user.id).maybeSingle();
    if (profErr) return new Response(JSON.stringify({ error: profErr.message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    const isAdmin = profile && ((profile.role && profile.role === 'admin') || profile.is_admin === true);
    if (!isAdmin) return new Response(JSON.stringify({ error: 'Forbidden' }), { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

    // Parse query filters
    const url = new URL(req.url);
    const tipo_candidatura = url.searchParams.get('tipo_candidatura');
    const sector = url.searchParams.get('sector');
    const visible = url.searchParams.get('visible') === 'true' ? true : null;
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '20');
    const offset = (page - 1) * limit;

    let queryBuilder = supabase.from('propuestas').select('*', { count: 'exact' });
    if (tipo_candidatura) queryBuilder = queryBuilder.eq('tipo_candidatura', tipo_candidatura);
    if (sector) queryBuilder = queryBuilder.eq('sector', sector);
    if (visible !== null) queryBuilder = queryBuilder.eq('visible', visible);

    const { data, error, count } = await queryBuilder.order('created_at', { ascending: false }).range(offset, offset + limit - 1);
    if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

    return new Response(JSON.stringify({ propuestas: data, total: count, page, limit }), { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  } catch (err) {
    console.error('list-propuestas error', err);
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : 'Unknown error' }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
});
