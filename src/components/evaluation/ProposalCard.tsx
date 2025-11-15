import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Info, ThumbsUp, ThumbsDown } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Propuesta } from '@/types';

interface ProposalCardProps {
  propuesta: Propuesta;
  onLike: () => void;
  onDislike: () => void;
  onViewSimple: () => void;
  progress: string;
}

const sectorColors: Record<string, string> = {
  economia: 'bg-green-100 text-green-800',
  salud: 'bg-red-100 text-red-800',
  educacion: 'bg-blue-100 text-blue-800',
  seguridad: 'bg-yellow-100 text-yellow-800',
  transporte: 'bg-purple-100 text-purple-800',
  'medio-ambiente': 'bg-emerald-100 text-emerald-800',
  justicia: 'bg-indigo-100 text-indigo-800',
  agricultura: 'bg-amber-100 text-amber-800',
  vivienda: 'bg-orange-100 text-orange-800',
  tecnologia: 'bg-cyan-100 text-cyan-800',
};

const sectorIcons: Record<string, string> = {
  economia: '',
  salud: '',
  educacion: '',
  seguridad: '',
  transporte: '',
  'medio-ambiente': '',
  justicia: '',
  agricultura: '',
  vivienda: '',
  tecnologia: '',
};

export const ProposalCard = ({
  propuesta,
  onLike,
  onDislike,
  onViewSimple,
  progress,
}: ProposalCardProps) => {
  const sectorKey = (propuesta.sector || 'economia') as keyof typeof sectorColors;
  const colorClass = sectorColors[sectorKey] || 'bg-gray-100 text-gray-800';
  const icon = sectorIcons[sectorKey] || '';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      <Card className="h-full flex flex-col shadow-lg">
        <CardHeader className="space-y-3">
          <div className="flex items-center justify-between">
            <Badge className={`${colorClass} border-0 py-1 px-3`}>
              <span className="mr-2">{icon}</span>
              {propuesta.sector || 'Otros'}
            </Badge>
            <span className="text-xs text-gray-500 font-medium">{progress}</span>
          </div>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col justify-between pb-6">
          <div className="space-y-4">
            <div className="space-y-3">
              <p className="text-base font-medium text-gray-900 leading-relaxed">
                {propuesta.texto}
              </p>
              {propuesta.texto_simplificado && (
                <button
                  onClick={onViewSimple}
                  className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1 transition font-medium"
                >
                  <Info className="w-4 h-4" />
                  Ver en lenguaje simple
                </button>
              )}
            </div>
          </div>

          <div className="flex gap-3 mt-6 pt-4 border-t">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onDislike}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition font-medium"
            >
              <ThumbsDown className="w-5 h-5" />
              <span className="hidden sm:inline">No</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onLike}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-50 hover:bg-green-100 text-green-600 rounded-lg transition font-medium"
            >
              <ThumbsUp className="w-5 h-5" />
              <span className="hidden sm:inline">Sí</span>
            </motion.button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ProposalCard;
