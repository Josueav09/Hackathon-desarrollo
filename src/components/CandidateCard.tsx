import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, X, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";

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

interface CandidateCardProps {
  candidate: Candidate;
  onLike: () => void;
  onDislike: () => void;
}

export const CandidateCard = ({ candidate, onLike, onDislike }: CandidateCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const politicalColorMap = {
    izquierda: "bg-blue-500",
    derecha: "bg-orange-500",
    centro: "bg-green-500",
  };

  return (
    <div className="perspective-1000 w-full max-w-md mx-auto">
      <motion.div
        className="relative w-full h-[600px] cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front of card */}
        <Card className={`absolute inset-0 backface-hidden shadow-card hover:shadow-card-hover transition-shadow ${!isFlipped ? 'block' : 'hidden'}`}>
          <div className="h-full flex flex-col">
            <div className="relative h-72 overflow-hidden rounded-t-xl">
              <img
                src={candidate.foto_url || "/placeholder.svg"}
                alt={candidate.nombre}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4">
                <Badge className={`${politicalColorMap[candidate.orientacion_politica]} text-white`}>
                  {candidate.orientacion_politica.charAt(0).toUpperCase() + candidate.orientacion_politica.slice(1)}
                </Badge>
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-2">{candidate.nombre}</h3>
                <p className="text-muted-foreground mb-1">{candidate.partido}</p>
                <p className="text-sm text-muted-foreground mb-4">{candidate.edad} años</p>
              </div>
              
              <div className="text-center text-sm text-muted-foreground mb-4">
                <RotateCcw className="inline w-4 h-4 mr-2" />
                Toca para ver más información
              </div>
              
              <div className="flex gap-4">
                <Button
                  variant="outline"
                  size="lg"
                  className="flex-1 border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDislike();
                  }}
                >
                  <X className="w-6 h-6" />
                </Button>
                <Button
                  size="lg"
                  className="flex-1 bg-primary hover:bg-primary/90"
                  onClick={(e) => {
                    e.stopPropagation();
                    onLike();
                  }}
                >
                  <Heart className="w-6 h-6" />
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Back of card */}
        <Card className={`absolute inset-0 backface-hidden shadow-card ${isFlipped ? 'block' : 'hidden'}`} style={{ transform: 'rotateY(180deg)' }}>
          <div className="h-full p-6 overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">{candidate.nombre}</h3>
            
            <div className="space-y-4 text-sm">
              {candidate.antecedentes_partido && (
                <div>
                  <h4 className="font-semibold mb-1">Antecedentes del Partido:</h4>
                  <p className="text-muted-foreground">{candidate.antecedentes_partido}</p>
                </div>
              )}
              
              {candidate.propuestas_2026 && (
                <div>
                  <h4 className="font-semibold mb-1">Propuestas 2026:</h4>
                  <p className="text-muted-foreground">{candidate.propuestas_2026}</p>
                </div>
              )}
              
              {candidate.antecedentes_penales && (
                <div>
                  <h4 className="font-semibold mb-1">Antecedentes Penales:</h4>
                  <p className="text-muted-foreground">{candidate.antecedentes_penales}</p>
                </div>
              )}
              
              {candidate.proyectos && (
                <div>
                  <h4 className="font-semibold mb-1">Proyectos:</h4>
                  <p className="text-muted-foreground">{candidate.proyectos}</p>
                </div>
              )}
            </div>
            
            <div className="mt-6 flex gap-4">
              <Button
                variant="outline"
                size="lg"
                className="flex-1 border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                onClick={(e) => {
                  e.stopPropagation();
                  onDislike();
                }}
              >
                <X className="w-6 h-6" />
              </Button>
              <Button
                size="lg"
                className="flex-1 bg-primary hover:bg-primary/90"
                onClick={(e) => {
                  e.stopPropagation();
                  onLike();
                }}
              >
                <Heart className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};
