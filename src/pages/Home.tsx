import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { CandidateCard } from "@/components/CandidateCard";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LogOut, User } from "lucide-react";
import { toast } from "sonner";

type TipoCandidatura = "presidente" | "diputados" | "senadores_nacional" | "senadores_regional" | "parlamento_andino";

interface Candidate {
  id: string;
  nombre: string;
  foto_url: string | null;
  partido: string;
  edad: number;
  orientacion_politica: "izquierda" | "derecha" | "centro";
  tipo_candidatura: string;
  antecedentes_partido: string | null;
  propuestas_2026: string | null;
  antecedentes_penales: string | null;
  proyectos: string | null;
}

const Home = () => {
  const { user, signOut, loading } = useAuth();
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<TipoCandidatura>("presidente");
  const [isLoadingCandidates, setIsLoadingCandidates] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    loadCandidates();
  }, [selectedCategory]);

  const loadCandidates = async () => {
    setIsLoadingCandidates(true);
    try {
      const { data, error } = await supabase
        .from("candidatos")
        .select("*")
        .eq("tipo_candidatura", selectedCategory);

      if (error) throw error;

      // Filter out candidates already interacted with
      if (user) {
        const { data: interactions } = await supabase
          .from("interacciones")
          .select("candidato_id")
          .eq("usuario_id", user.id);

        const interactedIds = interactions?.map(i => i.candidato_id) || [];
        const filteredCandidates = data?.filter(c => !interactedIds.includes(c.id)) || [];
        setCandidates(filteredCandidates);
      } else {
        setCandidates(data || []);
      }
      
      setCurrentIndex(0);
    } catch (error) {
      console.error("Error loading candidates:", error);
      toast.error("Error al cargar candidatos");
    } finally {
      setIsLoadingCandidates(false);
    }
  };

  const handleInteraction = async (type: "like" | "dislike") => {
    if (!user || !candidates[currentIndex]) return;

    try {
      const { error } = await supabase
        .from("interacciones")
        .insert({
          usuario_id: user.id,
          candidato_id: candidates[currentIndex].id,
          tipo: type,
        });

      if (error) throw error;

      toast.success(
        type === "like" ? "¡Candidato agregado a favoritos!" : "Candidato descartado"
      );

      // Move to next candidate
      if (currentIndex < candidates.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        toast.info("Has evaluado todos los candidatos de esta categoría");
        loadCandidates();
      }
    } catch (error) {
      console.error("Error saving interaction:", error);
      toast.error("Error al guardar tu elección");
    }
  };

  const categoryNames: Record<TipoCandidatura, string> = {
    presidente: "Presidente",
    diputados: "Cámara de Diputados",
    senadores_nacional: "Senadores - Nacional",
    senadores_regional: "Senadores - Regional",
    parlamento_andino: "Parlamento Andino",
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <header className="border-b bg-card shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-electoral-gradient bg-clip-text text-transparent">
            Electoral Perú 2026
          </h1>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/profile")}
            >
              <User className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={signOut}
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Filtrar por categoría:</label>
            <Select
              value={selectedCategory}
              onValueChange={(value) => setSelectedCategory(value as TipoCandidatura)}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(categoryNames).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {isLoadingCandidates ? (
            <div className="text-center py-20">
              <p className="text-lg text-muted-foreground">Cargando candidatos...</p>
            </div>
          ) : candidates.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-lg text-muted-foreground">
                No hay candidatos disponibles en esta categoría
              </p>
            </div>
          ) : currentIndex < candidates.length ? (
            <CandidateCard
              candidate={candidates[currentIndex]}
              onLike={() => handleInteraction("like")}
              onDislike={() => handleInteraction("dislike")}
            />
          ) : (
            <div className="text-center py-20">
              <p className="text-lg text-muted-foreground">
                Has evaluado todos los candidatos
              </p>
              <Button className="mt-4" onClick={loadCandidates}>
                Cargar más
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Home;
