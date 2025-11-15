import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Heart, X, Trophy } from "lucide-react";
import { toast } from "sonner";

interface ProfileData {
  dni: string;
  nombre_completo: string;
  fecha_nacimiento: string;
  lugar_votacion: string | null;
  es_miembro_mesa: boolean;
}

interface InteractionStats {
  likes: number;
  dislikes: number;
}

interface TopCandidate {
  candidato_id: string;
  nombre: string;
  partido: string;
  foto_url: string | null;
  count: number;
}

const Profile = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [stats, setStats] = useState<InteractionStats>({ likes: 0, dislikes: 0 });
  const [topCandidates, setTopCandidates] = useState<TopCandidate[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    } else if (user) {
      loadProfileData();
      loadStats();
      loadTopCandidates();
    }
  }, [user, loading, navigate]);

  const loadProfileData = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (error) throw error;
      setProfile(data);
    } catch (error) {
      console.error("Error loading profile:", error);
      toast.error("Error al cargar perfil");
    }
  };

  const loadStats = async () => {
    if (!user) return;

    try {
      const { data: interactions, error } = await supabase
        .from("interacciones")
        .select("tipo")
        .eq("usuario_id", user.id);

      if (error) throw error;

      const likes = interactions?.filter(i => i.tipo === "like").length || 0;
      const dislikes = interactions?.filter(i => i.tipo === "dislike").length || 0;

      setStats({ likes, dislikes });
    } catch (error) {
      console.error("Error loading stats:", error);
    }
  };

  const loadTopCandidates = async () => {
    if (!user) return;

    try {
      const { data: interactions, error } = await supabase
        .from("interacciones")
        .select("candidato_id")
        .eq("usuario_id", user.id)
        .eq("tipo", "like");

      if (error) throw error;

      if (interactions && interactions.length > 0) {
        const candidateIds = interactions.map(i => i.candidato_id);
        
        const { data: candidates, error: candidatesError } = await supabase
          .from("candidatos")
          .select("id, nombre, partido, foto_url")
          .in("id", candidateIds);

        if (candidatesError) throw candidatesError;

        // Count likes per candidate
        const candidateCounts = candidateIds.reduce((acc, id) => {
          acc[id] = (acc[id] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);

        const topFive = candidates
          ?.map(c => ({
            ...c,
            candidato_id: c.id,
            count: candidateCounts[c.id] || 0,
          }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 5) || [];

        setTopCandidates(topFive);
      }
    } catch (error) {
      console.error("Error loading top candidates:", error);
    }
  };

  if (loading || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Cargando...</div>
      </div>
    );
  }

  const maskedDNI = profile.dni.slice(0, 5) + "***";

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <header className="border-b bg-card shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => navigate("/")}>
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-2xl">Mi Perfil</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">DNI</p>
                  <p className="font-medium">{maskedDNI}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Nombre</p>
                  <p className="font-medium">{profile.nombre_completo}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Fecha de Nacimiento</p>
                  <p className="font-medium">
                    {new Date(profile.fecha_nacimiento).toLocaleDateString('es-PE')}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Miembro de Mesa</p>
                  <Badge variant={profile.es_miembro_mesa ? "default" : "secondary"}>
                    {profile.es_miembro_mesa ? "Sí" : "No"}
                  </Badge>
                </div>
              </div>
              {profile.lugar_votacion && (
                <div>
                  <p className="text-sm text-muted-foreground">Lugar de Votación</p>
                  <p className="font-medium">{profile.lugar_votacion}</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-xl">Estadísticas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-primary/10 rounded-lg">
                  <Heart className="w-8 h-8 text-primary" />
                  <div>
                    <p className="text-2xl font-bold">{stats.likes}</p>
                    <p className="text-sm text-muted-foreground">Me gusta</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-destructive/10 rounded-lg">
                  <X className="w-8 h-8 text-destructive" />
                  <div>
                    <p className="text-2xl font-bold">{stats.dislikes}</p>
                    <p className="text-sm text-muted-foreground">No me gusta</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {topCandidates.length > 0 && (
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Trophy className="w-6 h-6 text-primary" />
                  Top 5 Candidatos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topCandidates.map((candidate, index) => (
                    <div
                      key={candidate.candidato_id}
                      className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50"
                    >
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">
                        {index + 1}
                      </div>
                      <img
                        src={candidate.foto_url || "/placeholder.svg"}
                        alt={candidate.nombre}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium">{candidate.nombre}</p>
                        <p className="text-sm text-muted-foreground">{candidate.partido}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default Profile;
