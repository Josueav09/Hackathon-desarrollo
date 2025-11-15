import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, X } from 'lucide-react';

interface TutorialProps {
  onComplete: () => void;
  onSkip: () => void;
}

const tutorialScreens = [
  {
    title: '¡Bienvenido a Electoral Match 2026!',
    subtitle: 'Tu app para descubrir tu compatibilidad electoral',
    content: 'Encuentra candidatos que se alinean con tus valores y propuestas políticas. Sistema 100% anónimo y seguro.',
    icon: '🎯',
    color: 'from-blue-500 to-blue-600'
  },
  {
    title: 'Cómo funciona',
    subtitle: 'Evalúa propuestas deslizando',
    content: '👍 Desliza a la derecha si estás de acuerdo\n👎 Desliza a la izquierda si no estás de acuerdo\nTambién puedes usar los botones si lo prefieres',
    icon: '✋',
    color: 'from-green-500 to-green-600'
  },
  {
    title: 'Tu Match Electoral',
    subtitle: 'Obtén resultados personalizados',
    content: 'Después de evaluar al menos 15 propuestas, verás tu compatibilidad con cada candidato. La compatibilidad se calcula proporcionalmente según tus preferencias.',
    icon: '📊',
    color: 'from-purple-500 to-purple-600'
  },
  {
    title: '¡Comienza tu evaluación!',
    subtitle: 'Haz una diferencia con voto informado',
    content: 'Selecciona el tipo de candidatura que quieres evaluar y tus temas de interés. ¡Empecemos!',
    icon: '🚀',
    color: 'from-red-500 to-red-600'
  }
];

export const Tutorial = ({ onComplete, onSkip }: TutorialProps) => {
  const [currentScreen, setCurrentScreen] = useState(0);
  const screen = tutorialScreens[currentScreen];
  const isLast = currentScreen === tutorialScreens.length - 1;

  const handleNext = () => {
    if (isLast) {
      onComplete();
    } else {
      setCurrentScreen(currentScreen + 1);
    }
  };

  const handlePrevious = () => {
    if (currentScreen > 0) {
      setCurrentScreen(currentScreen - 1);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md overflow-hidden shadow-2xl">
        {/* Background gradient */}
        <div className={`h-32 bg-gradient-to-br ${screen.color} relative overflow-hidden`}>
          <div className="absolute inset-0 flex items-center justify-center text-6xl">
            {screen.icon}
          </div>
          {/* Close button */}
          <button
            onClick={onSkip}
            className="absolute top-4 right-4 p-1 hover:bg-white/20 rounded-full transition"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="p-6"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {screen.title}
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              {screen.subtitle}
            </p>
            <p className="text-gray-700 whitespace-pre-line mb-8 leading-relaxed">
              {screen.content}
            </p>

            {/* Progress dots */}
            <div className="flex justify-center gap-2 mb-6">
              {tutorialScreens.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentScreen ? 'w-8 bg-blue-600' : 'w-2 bg-gray-300'
                  }`}
                />
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentScreen === 0}
                className="flex-1"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                onClick={handleNext}
                className="flex-1 gap-2"
              >
                {isLast ? 'Comenzar' : 'Siguiente'}
                {!isLast && <ChevronRight className="w-4 h-4" />}
              </Button>
            </div>

            {/* Skip button */}
            <button
              onClick={onSkip}
              className="w-full mt-3 text-sm text-gray-500 hover:text-gray-700 transition"
            >
              Omitir tutorial
            </button>
          </motion.div>
        </AnimatePresence>
      </Card>
    </div>
  );
};

export default Tutorial;

