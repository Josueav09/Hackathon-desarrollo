import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { fetchProposals, insertEvaluation } from '@/lib/api';
import { Propuesta } from '@/types';
import { ProposalCard } from '@/components/evaluation/ProposalCard';
import { storage } from '@/lib/storage';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const Evaluation = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [proposals, setProposals] = useState<Propuesta[]>([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    loadProposals();
  }, [user]);

  const loadProposals = async () => {
    setLoading(true);
    try {
      const userProfile = user as any;
      // In this app, user's tipo de candidatura and temas might be stored in profile metadata
      // We'll try to read from local storage fallback
      const localUser = JSON.parse(localStorage.getItem('electoral_user') || 'null');
      const tipo = localUser?.tipoCandidatura || null;
      const temas = localUser?.temasInteres || null;

      const data = await fetchProposals({ tipoCandidatura: tipo, sectores: temas });
      // Shuffle to avoid ordering bias
      const shuffled = data.sort(() => Math.random() - 0.5);
      setProposals(shuffled);
      setIndex(0);
    } catch (err) {
      console.error(err);
      toast.error('Error cargando propuestas');
    } finally {
      setLoading(false);
    }
  };

  const handleEval = async (tipo: 'like' | 'dislike') => {
    const p = proposals[index];
    if (!p || !user) return;

    // Save locally for offline first
    const evalLocal = {
      usuarioDni: (user as any).id || user?.id,
      propuestaId: p.id,
      tipo,
      timestamp: Date.now(),
      tipoCandidatura: p.tipo_candidatura,
      sector: p.sector,
    };
    storage.addEvaluacion(evalLocal as any);
    toast.success(tipo === 'like' ? '👍 Guardado localmente' : '👎 Guardado localmente');

    // Try inserting to backend
    try {
      await insertEvaluation({ usuario_id: (user as any).id, propuesta_id: p.id, tipo });
    } catch (err) {
      console.warn('No se pudo insertar evaluación en backend (se sincronizará):', err);
    }

    if (index < proposals.length - 1) setIndex(i => i + 1);
    else {
      toast.success('¡Evaluación completada!');
      setTimeout(() => navigate('/results'), 800);
    }
  };

  const handleUndo = () => {
    const last = storage.removeLastEvaluacion();
    if (last) {
      toast('Acción deshecha');
      if (index > 0) setIndex(i => i - 1);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Cargando...</div>;
  if (!proposals.length) return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center">
        <h2 className="text-xl font-bold">No hay propuestas disponibles</h2>
        <p className="text-muted-foreground">Intenta cambiar filtros o volver más tarde</p>
      </div>
    </div>
  );

  const current = proposals[index];

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 py-8">
        <ProposalCard
          propuesta={current}
          partido={{ id: current.partido_id || '', nombre: '' }} as any
          candidato={{ id: current.candidato_id || '', nombre: '' }} as any
          onLike={() => handleEval('like')}
          onDislike={() => handleEval('dislike')}
          onUndo={handleUndo}
          canUndo={storage.getEvaluaciones().length > 0}
          currentIndex={index}
          totalCount={proposals.length}
        />
      </main>
    </div>
  );
};

export default Evaluation;
