import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MatchElectoral } from '@/types';
import { sectoresInfo } from '@/lib/constants';
import { Trophy, Heart, User } from 'lucide-react';

interface MatchResultsProps {
  matches: MatchElectoral[];
  onViewDetails?: (candidatoId: string) => void;
}

export const MatchResults = ({ matches, onViewDetails }: MatchResultsProps) => {
  if (matches.length === 0) {
    return (
      <div className="text-center py-12 space-y-4">
        <div className="text-6xl">📊</div>
        <h3 className="text-2xl font-bold">Aún no tienes matches</h3>
        <p className="text-muted-foreground">
          Evalúa propuestas para descubrir tu compatibilidad con candidatos
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold flex items-center justify-center gap-2">
          <Heart className="w-8 h-8 text-primary fill-primary" />
          Tu Match Electoral 2026
        </h2>
        <p className="text-muted-foreground">
          Candidatos ordenados por compatibilidad con tus preferencias
        </p>
      </div>

      <div className="space-y-4">
        {matches.map((match, index) => (
          <Card
            key={match.candidato.id}
            className={`shadow-card hover:shadow-card-hover transition-all ${
              index === 0 ? 'ring-2 ring-primary' : ''
            }`}
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                {/* Ranking Badge */}
                {index < 3 && (
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                    index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : 'bg-orange-600'
                  } text-white`}>
                    {index === 0 ? <Trophy className="w-5 h-5" /> : index + 1}
                  </div>
                )}

                <div className="flex-1 space-y-4">
                  {/* Candidato Info */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-4xl">{match.candidato.foto}</div>
                      <div>
                        <h3 className="text-xl font-bold">{match.candidato.nombre}</h3>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <span>{match.partido.logo}</span>
                          <span>{match.partido.nombre}</span>
                        </p>
                      </div>
                    </div>
                    
                    {/* Porcentaje */}
                    <div className="text-right">
                      <div className="text-3xl font-bold text-primary">{match.porcentaje}%</div>
                      <div className="text-xs text-muted-foreground">compatibilidad</div>
                    </div>
                  </div>

                  {/* Barra de progreso */}
                  <div className="space-y-1">
                    <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-primary transition-all duration-1000"
                        style={{ width: `${match.porcentaje}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {match.likesCount} propuestas en común
                    </p>
                  </div>

                  {/* Sectores comunes */}
                  <div className="flex flex-wrap gap-2">
                    {match.sectoresComunes.slice(0, 5).map((sector) => {
                      const info = sectoresInfo[sector];
                      return (
                        <div
                          key={sector}
                          className="px-2 py-1 rounded text-xs font-medium flex items-center gap-1"
                          style={{ backgroundColor: `${info.color}20`, color: info.color }}
                        >
                          <span>{info.icono}</span>
                          <span>{info.nombre}</span>
                        </div>
                      );
                    })}
                    {match.sectoresComunes.length > 5 && (
                      <div className="px-2 py-1 rounded text-xs font-medium bg-muted text-muted-foreground">
                        +{match.sectoresComunes.length - 5} más
                      </div>
                    )}
                  </div>

                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
