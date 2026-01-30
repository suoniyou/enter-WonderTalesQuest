import { useState, useEffect } from 'react';
import { generateCompanions } from '@/data/companions';
import { Companion } from '@/types/adventure';
import { ArrowLeft, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CompanionSelectionProps {
  worldConceptId: string;
  onStartAdventure: (companionIds: string[]) => void;
  onBack: () => void;
}

export const CompanionSelection = ({ worldConceptId, onStartAdventure, onBack }: CompanionSelectionProps) => {
  const [companions, setCompanions] = useState<Companion[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    const generated = generateCompanions(worldConceptId);
    setCompanions(generated);
  }, [worldConceptId]);

  const toggleCompanion = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((cid) => cid !== id) : [...prev, id]
    );
  };

  const handleStart = () => {
    if (selectedIds.length > 0) {
      onStartAdventure(selectedIds);
    }
  };

  return (
    <div className="w-full h-full flex flex-col p-12 bg-gradient-to-br from-background to-card animate-fade-in">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="w-6 h-6" />
        <span className="text-lg">返回</span>
      </button>

      <div className="text-center mb-12">
        <h1 className="text-6xl font-bold text-foreground mb-4">选择你的探险同伴</h1>
        <p className="text-xl text-muted-foreground">
          已选择 {selectedIds.length} 位同伴 · 你可以选择多位同伴一起探险
        </p>
      </div>

      <div className="flex-1 grid grid-cols-5 gap-6 mb-8">
        {companions.map((companion, index) => (
          <button
            key={companion.id}
            onClick={() => toggleCompanion(companion.id)}
            className={cn(
              'relative h-full rounded-2xl border-2 p-6 transition-all duration-300 hover:scale-105 animate-slide-up',
              selectedIds.includes(companion.id)
                ? 'border-primary bg-primary/10 shadow-[0_0_30px_rgba(103,156,255,0.3)]'
                : 'border-border bg-card hover:border-primary/50'
            )}
            style={{ animationDelay: `${index * 80}ms` }}
          >
            {selectedIds.includes(companion.id) && (
              <div className="absolute top-4 right-4 w-10 h-10 bg-primary rounded-full flex items-center justify-center animate-scale-in">
                <Check className="w-6 h-6 text-primary-foreground" />
              </div>
            )}

            <div className="flex flex-col items-center text-center h-full">
              <div className="text-7xl mb-4">{companion.avatar}</div>
              <h3 className="text-2xl font-bold text-foreground mb-2">{companion.name}</h3>
              <p className="text-sm text-muted-foreground mb-2">{companion.personality}</p>
              <div className="mt-auto pt-4">
                <span className="inline-block px-4 py-2 bg-primary/20 rounded-full text-xs text-primary font-medium">
                  {companion.skill}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleStart}
          disabled={selectedIds.length === 0}
          className={cn(
            'relative px-16 py-6 bg-gradient-to-r from-primary to-secondary text-foreground text-2xl font-bold rounded-full transition-all',
            selectedIds.length > 0
              ? 'hover:scale-105 hover:shadow-[0_0_40px_rgba(103,156,255,0.5)] cursor-pointer'
              : 'opacity-50 cursor-not-allowed'
          )}
        >
          开始探险
        </button>
      </div>
    </div>
  );
};
