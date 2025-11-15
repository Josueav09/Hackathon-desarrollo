import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sector } from '@/types';
import { sectoresInfo } from '@/lib/constants';
import { Check } from 'lucide-react';

interface TopicsSelectorProps {
  selectedTopics: Sector[];
  onToggleTopic: (topic: Sector) => void;
  onContinue: () => void;
}

export const TopicsSelector = ({ selectedTopics, onToggleTopic, onContinue }: TopicsSelectorProps) => {
  const sectors: Sector[] = [
    'economia', 'salud', 'educacion', 'seguridad', 'transporte',
    'medio-ambiente', 'justicia', 'agricultura', 'vivienda', 'tecnologia'
  ];

  const isValid = selectedTopics.length >= 3 && selectedTopics.length <= 10;

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">¿Qué temas te interesan?</h2>
        <p className="text-muted-foreground">
          Selecciona entre 3 y 10 temas para personalizar tu experiencia
        </p>
        <div className={`text-sm font-medium ${isValid ? 'text-success' : 'text-muted-foreground'}`}>
          {selectedTopics.length} de 10 temas seleccionados
          {selectedTopics.length < 3 && ' (mínimo 3)'}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {sectors.map((sector) => {
          const info = sectoresInfo[sector];
          const isSelected = selectedTopics.includes(sector);

          return (
            <Card
              key={sector}
              className={`cursor-pointer transition-all hover:shadow-card-hover ${
                isSelected ? 'ring-2 ring-primary shadow-card-hover' : ''
              }`}
              onClick={() => onToggleTopic(sector)}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{info.icono}</div>
                  <div className="flex-1">
                    <h3 className="font-medium text-sm">{info.nombre}</h3>
                  </div>
                  {isSelected && (
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                      <Check className="w-3 h-3" />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex justify-center pt-4">
        <Button
          onClick={onContinue}
          disabled={!isValid}
          size="lg"
          className="bg-gradient-primary min-w-[200px]"
        >
          Continuar
        </Button>
      </div>
    </div>
  );
};
