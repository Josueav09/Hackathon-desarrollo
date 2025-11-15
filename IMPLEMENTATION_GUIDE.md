# GUÍA DE IMPLEMENTACIÓN RÁPIDA - PANTALLAS PRINCIPALES

## 1. HOME SCREEN (/)

```tsx
import { useAuth } from '@/contexts/AuthContext';
import { useAppStore } from '@/contexts/AppStore';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useNavigate } from 'react-router-dom';

export const Home = () => {
  const { user } = useAuth();
  const { tipoCandidatura, temasInteres, progresoEvaluacion } = useAppStore();
  const navigate = useNavigate();

  const isReady = tipoCandidatura && temasInteres.length >= 3;
  const progressPercent = progresoEvaluacion.total > 0 
    ? (progresoEvaluacion.actual / progresoEvaluacion.total) * 100 
    : 0;

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto p-6 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold">Tu Match Electoral 2026</h1>
          <p className="text-gray-600">Encuentra tu compatibilidad con candidatos</p>
        </div>

        {/* Progress Card */}
        {isReady && progresoEvaluacion.total > 0 && (
          <Card className="p-6 space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold">Progreso de evaluación</span>
                <span className="text-sm text-gray-600">
                  {progresoEvaluacion.actual} de {progresoEvaluacion.total}
                </span>
              </div>
              <Progress value={progressPercent} className="h-2" />
            </div>
            <p className="text-sm text-gray-600">
              Necesitas 15 propuestas evaluadas para ver resultados
            </p>
          </Card>
        )}

        {/* CTA Buttons */}
        <div className="grid gap-4">
          {!isReady ? (
            <Button onClick={() => navigate('/evaluation')} size="lg" className="w-full">
              Comenzar evaluación
            </Button>
          ) : (
            <>
              <Button onClick={() => navigate('/evaluation')} size="lg" className="w-full">
                Continuar evaluando
              </Button>
              {progresoEvaluacion.actual >= 15 && (
                <Button onClick={() => navigate('/results')} size="lg" variant="outline" className="w-full">
                  Ver mis resultados
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default Home;
```

## 2. EVALUATION SCREEN (/evaluation)

```tsx
import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useAppStore } from '@/contexts/AppStore';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { CandidatureSelector } from '@/components/onboarding/CandidatureSelector';
import { TopicsSelector } from '@/components/onboarding/TopicsSelector';
import { ProposalCard } from '@/components/evaluation/ProposalCard';
import { Tutorial } from '@/components/onboarding/Tutorial';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { fetchProposalsFiltered, insertEvaluation, undoLastEvaluation } from '@/lib/api';
import { Undo2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import type { CandidatureType, Sector, Propuesta } from '@/types';

export const Evaluation = () => {
  const { user } = useAuth();
  const store = useAppStore();
  const [showTutorial, setShowTutorial] = useState(!store.tutorialCompletado);
  const [step, setStep] = useState<'candidatura' | 'temas' | 'evaluacion'>(
    store.tipoCandidatura ? (store.temasInteres.length > 0 ? 'evaluacion' : 'temas') : 'candidatura'
  );

  const [propuestas, setPropuestas] = useState<Propuesta[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showSimpleLanguage, setShowSimpleLanguage] = useState(false);
  const [simpleLanguageData, setSimpleLanguageData] = useState<any>(null);

  const currentPropuesta = propuestas[currentIndex];

  // Load propuestas when step changes to evaluation
  useEffect(() => {
    if (step === 'evaluacion' && store.tipoCandidatura && store.temasInteres.length > 0) {
      loadPropuestas();
    }
  }, [step, store.tipoCandidatura, store.temasInteres]);

  const loadPropuestas = async () => {
    if (!store.tipoCandidatura) return;
    
    try {
      setLoading(true);
      const data = await fetchProposalsFiltered({
        tipoCandidatura: store.tipoCandidatura,
        sectores: store.temasInteres,
        limit: 100,
        evaluated: true // Only show unevaluated proposals
      });
      setPropuestas(data);
      store.setProgresoEvaluacion(0, data.length);
    } catch (err: any) {
      toast.error('Error al cargar propuestas', { description: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCandidatura = (tipo: CandidatureType) => {
    store.setTipoCandidatura(tipo);
    store.clearEvaluaciones();
    setStep('temas');
  };

  const handleToggleTema = (tema: Sector) => {
    const updated = store.temasInteres.includes(tema)
      ? store.temasInteres.filter(t => t !== tema)
      : [...store.temasInteres, tema];
    store.setTemasInteres(updated);
  };

  const handleContinueToEvaluacion = () => {
    setStep('evaluacion');
  };

  const handleLike = async () => {
    if (!currentPropuesta || !user?.id) return;
    
    try {
      await insertEvaluation({
        usuario_id: user.id,
        propuesta_id: currentPropuesta.id,
        tipo: 'like'
      });
      
      store.addEvaluacion({
        usuario_id: user.id,
        propuesta_id: currentPropuesta.id,
        tipo: 'like'
      });
      
      store.setProgresoEvaluacion(currentIndex + 1, propuestas.length);
      setCurrentIndex(currentIndex + 1);
      
      if (currentIndex + 1 >= propuestas.length) {
        toast.success('Propuestas agotadas', { description: 'Haz evaluado todas las propuestas disponibles' });
      }
    } catch (err: any) {
      toast.error('Error al guardar evaluación');
    }
  };

  const handleDislike = async () => {
    if (!currentPropuesta || !user?.id) return;
    
    try {
      await insertEvaluation({
        usuario_id: user.id,
        propuesta_id: currentPropuesta.id,
        tipo: 'dislike'
      });
      
      store.addEvaluacion({
        usuario_id: user.id,
        propuesta_id: currentPropuesta.id,
        tipo: 'dislike'
      });
      
      store.setProgresoEvaluacion(currentIndex + 1, propuestas.length);
      setCurrentIndex(currentIndex + 1);
    } catch (err: any) {
      toast.error('Error al guardar evaluación');
    }
  };

  const handleUndo = async () => {
    try {
      await undoLastEvaluation();
      const removed = store.removeUltimaEvaluacion();
      if (removed && currentIndex > 0) {
        setCurrentIndex(currentIndex - 1);
        store.setProgresoEvaluacion(currentIndex - 1, propuestas.length);
        toast.success('Acción deshecha');
      }
    } catch (err: any) {
      toast.error('No hay evaluaciones para deshacer');
    }
  };

  return (
    <MainLayout hideNav={['candidatura', 'temas'].includes(step)}>
      {showTutorial && (
        <Tutorial
          onComplete={() => {
            setShowTutorial(false);
            store.setTutorialCompletado(true);
          }}
          onSkip={() => {
            setShowTutorial(false);
            store.setTutorialCompletado(true);
          }}
        />
      )}

      <div className="max-w-4xl mx-auto p-6">
        {step === 'candidatura' && (
          <CandidatureSelector
            selectedType={store.tipoCandidatura}
            onSelect={handleSelectCandidatura}
          />
        )}

        {step === 'temas' && (
          <TopicsSelector
            selectedTopics={store.temasInteres}
            onToggleTopic={handleToggleTema}
            onContinue={handleContinueToEvaluacion}
          />
        )}

        {step === 'evaluacion' && currentPropuesta && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Evalúa propuestas</h2>
              {currentIndex > 0 && (
                <Button onClick={handleUndo} variant="ghost" size="sm">
                  <Undo2 className="w-4 h-4 mr-2" />
                  Deshacer
                </Button>
              )}
            </div>

            <ProposalCard
              propuesta={currentPropuesta}
              onLike={handleLike}
              onDislike={handleDislike}
              onViewSimple={() => {
                setSimpleLanguageData(currentPropuesta);
                setShowSimpleLanguage(true);
              }}
              progress={`${currentIndex + 1} de ${propuestas.length}`}
            />
          </div>
        )}

        {step === 'evaluacion' && !currentPropuesta && propuestas.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 text-center">
            <AlertCircle className="w-12 h-12 text-amber-600 mx-auto mb-4" />
            <h3 className="font-semibold text-amber-900 mb-2">Propuestas agotadas</h3>
            <p className="text-amber-700 mb-4">
              Has evaluado todas las propuestas disponibles en tus temas de interés.
            </p>
            <Button onClick={() => window.location.reload()}>Recargar propuestas</Button>
          </div>
        )}
      </div>

      {/* Modal for simple language */}
      <Dialog open={showSimpleLanguage} onOpenChange={setShowSimpleLanguage}>
        <DialogContent className="max-w-2xl">
          <h3 className="font-bold text-lg">¿Qué significa esta propuesta?</h3>
          {simpleLanguageData && (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-sm">Explicación Simple</h4>
                <p>{simpleLanguageData.texto_simplificado}</p>
              </div>
              <div>
                <h4 className="font-semibold text-sm">Impacto Esperado</h4>
                <p>{simpleLanguageData.impacto_esperado}</p>
              </div>
              <div>
                <h4 className="font-semibold text-sm">Ejemplo Real</h4>
                <p>{simpleLanguageData.ejemplo_real}</p>
              </div>
            </div>
          )}
          <Button onClick={() => setShowSimpleLanguage(false)} className="w-full">
            Entendido
          </Button>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
};

export default Evaluation;
```

## 3. RESULTS SCREEN (/results)

```tsx
import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useAppStore } from '@/contexts/AppStore';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { MatchElectoral } from '@/types';

export const Results = () => {
  const { user } = useAuth();
  const store = useAppStore();
  const [resultados, setResultados] = useState<MatchElectoral[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResults();
  }, [user?.id, store.tipoCandidatura]);

  const loadResults = async () => {
    if (!user?.id || !store.tipoCandidatura) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      
      // Fetch evaluaciones del usuario para este tipo de candidatura
      const { data: evaluaciones } = await supabase
        .from('evaluaciones')
        .select('propuesta_id, tipo')
        .eq('usuario_id', user.id);

      if (!evaluaciones || evaluaciones.length === 0) {
        setLoading(false);
        return;
      }

      // Fetch candidatos y calcular compatibilidad
      const { data: candidatos } = await supabase
        .from('candidatos')
        .select('*')
        .eq('tipo_candidatura', store.tipoCandidatura);

      if (!candidatos) {
        setLoading(false);
        return;
      }

      // Calcular likes por candidato
      const { data: propuestasLikes } = await supabase
        .from('propuestas')
        .select('candidato_id, id')
        .eq('tipo_candidatura', store.tipoCandidatura)
        .in('id', evaluaciones.filter(e => e.tipo === 'like').map(e => e.propuesta_id));

      const likeCounts: Record<string, number> = {};
      propuestasLikes?.forEach(p => {
        likeCounts[p.candidato_id] = (likeCounts[p.candidato_id] || 0) + 1;
      });

      const totalLikes = evaluaciones.filter(e => e.tipo === 'like').length;

      const matches: MatchElectoral[] = candidatos
        .map(c => ({
          candidato: c,
          porcentaje: totalLikes > 0 ? (likeCounts[c.id] || 0) / totalLikes * 100 : 0,
          likesCount: likeCounts[c.id] || 0,
          sectoresComunes: []
        }))
        .sort((a, b) => b.porcentaje - a.porcentaje)
        .slice(0, 5);

      setResultados(matches);
    } catch (err) {
      console.error('Error loading results:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <MainLayout><div className="p-6 text-center">Cargando resultados...</div></MainLayout>;
  }

  if (resultados.length === 0) {
    return (
      <MainLayout>
        <div className="max-w-2xl mx-auto p-6 text-center">
          <h2 className="text-2xl font-bold mb-4">Aún no hay resultados</h2>
          <p className="text-gray-600 mb-6">Necesitas evaluar al menos 15 propuestas</p>
          <Button onClick={() => window.location.href = '/evaluation'}>Comenzar evaluación</Button>
        </div>
      </MainLayout>
    );
  }

  const chartData = resultados.map(r => ({
    nombre: r.candidato.nombre.substring(0, 10),
    compatibilidad: Math.round(r.porcentaje)
  }));

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto p-6 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold">Tu Match Electoral 2026</h1>
          <p className="text-gray-600">Top 5 candidatos con mayor compatibilidad</p>
        </div>

        {/* Chart */}
        <Card>
          <CardContent className="p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="nombre" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="compatibilidad" fill="#1E3A8A" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Results List */}
        <div className="space-y-4">
          {resultados.map((match, idx) => (
            <Card key={match.candidato.id} className="hover:shadow-lg transition">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-3xl font-bold text-blue-600">#{idx + 1}</div>
                    <div>
                      <h3 className="font-bold">{match.candidato.nombre}</h3>
                      <p className="text-sm text-gray-600">{match.candidato.partido}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-bold text-green-600">{Math.round(match.porcentaje)}%</div>
                    <p className="text-xs text-gray-600">{match.likesCount} propuestas coinciden</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default Results;
```

## PRÓXIMOS PASOS

1. Copiar e integrar estos componentes en las páginas correspondientes
2. Actualizar imports según sea necesario
3. Verificar tipos en `src/types/index.ts`
4. Añadir campos faltantes en la migración BD
5. Ejecutar la migración en Supabase
6. Testing de flujo completo

**Tiempo estimado**: 3-4 horas para terminar la implementación
