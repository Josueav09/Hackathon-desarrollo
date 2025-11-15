import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CandidatureType } from '@/types';
import { candidaturaInfo } from '@/lib/constants';
import { Check } from 'lucide-react';

interface CandidatureSelectorProps {
  selectedType?: CandidatureType;
  onSelect: (type: CandidatureType) => void;
}

export const CandidatureSelector = ({ selectedType, onSelect }: CandidatureSelectorProps) => {
  const types: CandidatureType[] = ['diputados', 'senadores-nacional', 'senadores-regional', 'parlamento-andino'];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Selecciona el Tipo de Candidatura</h2>
        <p className="text-muted-foreground">
          Elige qué tipo de representantes quieres evaluar
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {types.map((type) => {
          const info = candidaturaInfo[type];
          const isSelected = selectedType === type;

          return (
            <Card
              key={type}
              className={`cursor-pointer transition-all hover:shadow-card-hover ${
                isSelected ? 'ring-2 ring-primary shadow-card-hover' : ''
              }`}
              onClick={() => onSelect(type)}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex-1">
                    <h3 className="font-semibold text-lg">{info.nombre}</h3>
                    <p className="text-sm text-muted-foreground">{info.descripcion}</p>
                  </div>
                  {isSelected && (
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
