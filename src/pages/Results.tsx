import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { calculateMatches } from '@/lib/matchCalculator';
import { MatchResults } from '@/components/results/MatchResults';
import { storage } from '@/lib/storage';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const Results = () => {
  const { user } = useAuth();
  const [matches, setMatches] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    loadMatches();
  }, [user]);

  const loadMatches = async () => {
    try {
      const localUser = JSON.parse(localStorage.getItem('electoral_user') || 'null');
      const tipo = localUser?.tipoCandidatura || null;
      if (!tipo) {
        toast.info('Selecciona un tipo de candidatura para ver resultados');
        return;
      }

      const res = await calculateMatches((user as any).id, tipo);
      setMatches(res);
    } catch (err) {
      console.error(err);
      toast.error('Error calculando matches');
    }
  };

  return (
    <div className="min-h-screen">
      <main className="container max-w-4xl mx-auto px-4 py-8">
        <MatchResults matches={matches} />

        <div className="text-center mt-8">
          <Button variant="outline" onClick={() => navigate('/evaluation')}>Evaluar más propuestas</Button>
        </div>
      </main>
    </div>
  );
};

export default Results;
