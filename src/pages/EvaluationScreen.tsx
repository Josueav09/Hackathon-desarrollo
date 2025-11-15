import React, { useEffect, useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { CandidatureSelector } from '@/components/onboarding/CandidatureSelector';
import { TopicsSelector } from '@/components/onboarding/TopicsSelector';
import { ProposalCard } from '@/components/evaluation/ProposalCard';
import { Tutorial } from '@/components/onboarding/Tutorial';
import { useAppStore } from '@/contexts/AppStore';
import { useAuth } from '@/contexts/AuthContext';
import { fetchProposals, insertEvaluation, undoLastEvaluation } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';

const EvaluationScreen: React.FC = () => {
  const store = useAppStore();
  const { user } = useAuth();
  const [step, setStep] = useState<'candidatura' | 'temas' | 'evaluacion'>(() =>
    store.tipoCandidatura ? (store.temasInteres.length >= 3 ? 'evaluacion' : 'temas') : 'candidatura'
  );

  const [propuestas, setPropuestas] = useState<any[]>([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showTutorial, setShowTutorial] = useState(!store.tutorialCompletado);

  useEffect(() => {
    if (step === 'evaluacion') loadPropuestas();
  }, [step, store.tipoCandidatura, store.temasInteres]);

  const loadPropuestas = async () => {
    if (!store.tipoCandidatura) return;
    setLoading(true);
    try {
      const data = await fetchProposals({
        tipoCandidatura: store.tipoCandidatura,
        sectores: store.temasInteres.length > 0 ? store.temasInteres : null,
        limit: 200,
        offset: 0,
      });
      setPropuestas(data || []);
      store.setProgresoEvaluacion(0, (data || []).length);
      setIndex(0);
    } catch (err: unknown) {
      toast.error('Error cargando propuestas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCandidatura = (tipo: any) => {
    store.setTipoCandidatura(tipo);
    setStep('temas');
  };

  const handleToggleTema = (tema: any) => {
    const updated = store.temasInteres.includes(tema)
      ? store.temasInteres.filter((t: any) => t !== tema)
      : [...store.temasInteres, tema];
    store.setTemasInteres(updated);
  };

  const handleContinue = () => setStep('evaluacion');

  const current = propuestas[index];

  const handleAction = async (tipo: 'like' | 'dislike') => {
    if (!current || !user?.id) return;
    try {
      await insertEvaluation({ usuario_id: user.id, propuesta_id: current.id, tipo });
      store.addEvaluacion({ usuario_id: user.id, propuesta_id: current.id, tipo });
      store.setProgresoEvaluacion(index + 1, propuestas.length);
      setIndex(i => i + 1);
    } catch (err) {
      toast.error('Error guardando evaluación');
      console.error(err);
    }
  };

  const handleUndo = async () => {
    try {
      await undoLastEvaluation();
      const removed = store.removeUltimaEvaluacion();
      if (removed && index > 0) setIndex(i => i - 1);
      toast.success('Acción deshecha');
    } catch (err) {
      toast.error('No hay evaluaciones para deshacer');
    }
  };

  return (
    <MainLayout hideNav={false}>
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
          <CandidatureSelector selectedType={store.tipoCandidatura || undefined} onSelect={handleSelectCandidatura} />
        )}

        {step === 'temas' && (
          <TopicsSelector selectedTopics={store.temasInteres} onToggleTopic={handleToggleTema} onContinue={handleContinue} />
        )}

        {step === 'evaluacion' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Evalúa propuestas</h2>
              <div className="flex items-center gap-2">
                <Button variant="ghost" onClick={handleUndo} disabled={store.evaluacionesLocales.length === 0}>Deshacer</Button>
              </div>
            </div>

            {loading && <Card className="p-6">Cargando propuestas...</Card>}

            {!loading && current && (
              <ProposalCard
                propuesta={current}
                onLike={() => handleAction('like')}
                onDislike={() => handleAction('dislike')}
                onViewSimple={() => {
                  // open modal within ProposalCard via props, ProposalCard provides button
                }}
                progress={`${index + 1} de ${propuestas.length}`}
              />
            )}

            {!loading && !current && propuestas.length === 0 && (
              <Card className="p-6 text-center">No hay propuestas disponibles para tus filtros.</Card>
            )}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default EvaluationScreen;
