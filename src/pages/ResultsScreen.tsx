import React, { useEffect, useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { useAppStore } from '@/contexts/AppStore';
import { supabase } from '@/integrations/supabase/client';

const ResultsScreen: React.FC = () => {
  const { user } = useAuth();
  const store = useAppStore();
  const [resultados, setResultados] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadResults();
  }, [user?.id, store.tipoCandidatura]);

  const loadResults = async () => {
    if (!user?.id || !store.tipoCandidatura) return;
    setLoading(true);
    try {
      const { data: evaluaciones } = await supabase
        .from('evaluaciones')
        .select('propuesta_id, tipo')
        .eq('usuario_id', user.id);

      if (!evaluaciones) return;

      const likedIds = evaluaciones.filter((e: any) => e.tipo === 'like').map((e: any) => e.propuesta_id);

      const { data: propuestas } = await supabase
        .from('propuestas')
        .select('id, candidato_id')
        .in('id', likedIds)
        .eq('tipo_candidatura', store.tipoCandidatura);

      const likeCounts: Record<string, number> = {};
      (propuestas || []).forEach((p: any) => {
        likeCounts[p.candidato_id] = (likeCounts[p.candidato_id] || 0) + 1;
      });

      const totalLikes = likedIds.length || 1;

      const { data: candidatos } = await supabase
        .from('candidatos')
        .select('*')
        .eq('tipo_candidatura', store.tipoCandidatura);

      const matches = (candidatos || []).map((c: any) => ({
        candidato: c,
        porcentaje: Math.round(((likeCounts[c.id] || 0) / totalLikes) * 100),
        likesCount: likeCounts[c.id] || 0,
      }))
        .sort((a, b) => b.porcentaje - a.porcentaje)
        .slice(0, 5);

      setResultados(matches);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Tu Match Electoral 2026</h1>
          <p className="text-sm text-gray-600">Top 5 candidatos según tus likes</p>
        </div>

        {loading && <div>Cargando resultados...</div>}

        {!loading && resultados.length === 0 && (
          <Card>
            <CardContent className="p-6 text-center">Aún no tienes suficientes evaluaciones. Evalúa 15 propuestas para ver resultados.</CardContent>
          </Card>
        )}

        {!loading && resultados.length > 0 && (
          <div className="space-y-4">
            {resultados.map((r: any, idx: number) => (
              <Card key={r.candidato.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{idx + 1}. {r.candidato.nombre}</div>
                    <div className="text-sm text-gray-600">{r.candidato.partido}</div>
                  </div>
                  <div className="w-1/3 text-right">
                    <div className="text-2xl font-bold">{r.porcentaje}%</div>
                    <div className="text-xs text-gray-500">{r.likesCount} coincidencias</div>
                    <div className="mt-2 h-3 bg-gray-200 rounded overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-600 to-blue-400" style={{ width: `${r.porcentaje}%` }} />
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default ResultsScreen;
