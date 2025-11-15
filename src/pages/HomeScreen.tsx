import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAppStore } from '@/contexts/AppStore';
import { useAuth } from '@/contexts/AuthContext';
import { supabase as supabaseClient } from '@/integrations/supabase/client';

const supabase = supabaseClient as any;

const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { tipoCandidatura, temasInteres, progresoEvaluacion, resultadosMatch, setResultadosMatch } = useAppStore();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If we have enough evaluations and no results in store, compute them
    if (user?.id && tipoCandidatura && progresoEvaluacion.actual >= 15 && resultadosMatch.length === 0) {
      loadResults();
    }
  }, [user?.id, tipoCandidatura, progresoEvaluacion.actual]);

  const loadResults = async () => {
    setLoading(true);
    try {
      interface EvalRecord {
        propuesta_id: string;
        tipo: string;
      }
      // Fetch user's evaluations
      const { data: evaluaciones } = await supabase
        .from('evaluaciones')
        .select('propuesta_id, tipo')
        .eq('usuario_id', user?.id);

      if (!evaluaciones) return;

      const liked = (evaluaciones as EvalRecord[]).filter((e: EvalRecord) => e.tipo === 'like').map((e: EvalRecord) => e.propuesta_id);

      // fetch propuestas liked with candidato_id
      const { data: propuestasLikes } = await supabase
        .from('propuestas')
        .select('id, candidato_id, tipo_candidatura')
        .in('id', liked)
        .eq('tipo_candidatura', tipoCandidatura);

      const likeCounts: Record<string, number> = {};
      (propuestasLikes || []).forEach((p: any) => {
        likeCounts[p.candidato_id] = (likeCounts[p.candidato_id] || 0) + 1;
      });

      const totalLikes = liked.length || 1;

      const { data: candidatos } = await supabase
        .from('candidatos')
        .select('*')
        .eq('tipo_candidatura', tipoCandidatura);

      const matches = (candidatos || []).map((c: any) => ({
        candidato: c,
        porcentaje: Math.round(((likeCounts[c.id] || 0) / totalLikes) * 100),
        likesCount: likeCounts[c.id] || 0,
        sectoresComunes: [] as string[],
      }))
        .sort((a, b) => b.porcentaje - a.porcentaje)
        .slice(0, 5);

      setResultadosMatch(matches);
    } catch (err: unknown) {
      console.error('loadResults error', err);
    } finally {
      setLoading(false);
    }
  };

  const progressPercent = progresoEvaluacion.total > 0 ? (progresoEvaluacion.actual / progresoEvaluacion.total) * 100 : 0;

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Tu Match Electoral 2026</h1>
            <p className="text-sm text-gray-600">Resumen y acceso rápido a tu evaluación</p>
          </div>
          <div>
            <Button onClick={() => navigate('/evaluation')}>Evaluar propuestas</Button>
          </div>
        </div>

        <Card>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-sm font-medium">Progreso de evaluación</div>
                <div className="text-xs text-muted-foreground">{progresoEvaluacion.actual} de {progresoEvaluacion.total}</div>
              </div>
              <div className="w-1/2">
                <Progress value={Math.min(progressPercent, 100)} />
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={() => navigate('/evaluation')} className="flex-1">Comenzar / Continuar</Button>
              <Button onClick={() => navigate('/results')} variant="outline" className="flex-1">Ver resultados</Button>
            </div>
          </CardContent>
        </Card>

        <section>
          <h2 className="text-xl font-semibold">Match destacado</h2>
          {loading && <div className="text-sm text-gray-500">Cargando...</div>}
          {!loading && resultadosMatch.length === 0 && (
            <div className="text-sm text-gray-500">Aún no hay resultados. Evalúa al menos 15 propuestas.</div>
          )}
          {!loading && resultadosMatch.length > 0 && (
            <div className="grid gap-3 mt-3">
              {resultadosMatch.map((r: any) => (
                <Card key={r.candidato.id} className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">{r.candidato.nombre}</div>
                      <div className="text-sm text-gray-600">{r.candidato.partido}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{Math.round(r.porcentaje)}%</div>
                      <div className="text-xs text-gray-500">{r.likesCount} coincidencias</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </MainLayout>
  );
};

export default HomeScreen;
