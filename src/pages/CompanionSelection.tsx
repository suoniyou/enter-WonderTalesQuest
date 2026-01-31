import { useState, useEffect } from 'react';
import { generateCompanions } from '@/data/companions';
import { worldConcepts } from '@/data/worldConcepts';
import { Companion } from '@/types/adventure';
import { ArrowLeft, Check, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CompanionSelectionProps {
  worldConceptId: string;
  onStartAdventure: (companionIds: string[]) => void;
  onBack: () => void;
}

export const CompanionSelection = ({
  worldConceptId,
  onStartAdventure,
  onBack,
}: CompanionSelectionProps) => {
  const [companions, setCompanions] = useState<Companion[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const allConcepts = Object.values(worldConcepts).flat();
  const worldConcept = allConcepts.find((c) => c.id === worldConceptId);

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
    <div
      className="w-full h-full flex flex-col p-12 animate-fade-in relative"
      style={{
        backgroundImage: `url(${worldConcept?.imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-background/85 backdrop-blur-md" />

      <div className="relative z-10 flex flex-col h-full">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 self-start"
        >
          <ArrowLeft className="w-6 h-6" />
          <span className="text-lg">返回世界选择</span>
        </button>

        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Users className="w-16 h-16 text-primary animate-glow-pulse" />
            <h1 className="text-7xl font-bold text-foreground">选择你的探险同伴</h1>
          </div>
          <p className="text-2xl text-muted-foreground mb-4">
            在 <span className="text-primary font-bold">{worldConcept?.name}</span> 中
          </p>
          <p className="text-xl text-muted-foreground">
            已选择 <span className="text-primary font-bold text-3xl">{selectedIds.length}</span> 位同伴
            · 你可以选择多位同伴一起探险
          </p>
        </div>

        <div className="flex-1 grid grid-cols-5 gap-6 mb-8">
          {companions.map((companion, index) => (
            <button
              key={companion.id}
              onClick={() => toggleCompanion(companion.id)}
              className={cn(
                'relative h-full rounded-3xl border-2 p-6 transition-all duration-300 hover:scale-105 animate-slide-up',
                selectedIds.includes(companion.id)
                  ? 'border-primary shadow-[0_0_40px_rgba(103,156,255,0.4)]'
                  : 'border-border bg-card/90 backdrop-blur-sm hover:border-primary/50'
              )}
              style={{
                animationDelay: `${index * 80}ms`,
                backgroundColor: selectedIds.includes(companion.id)
                  ? `${companion.color}15`
                  : undefined,
              }}
            >
              {selectedIds.includes(companion.id) && (
                <div
                  className="absolute top-4 right-4 w-12 h-12 rounded-full flex items-center justify-center animate-scale-in"
                  style={{ backgroundColor: companion.color }}
                >
                  <Check className="w-7 h-7 text-white" />
                </div>
              )}

              <div className="flex flex-col items-center text-center h-full">
                <div
                  className="text-8xl mb-4 transition-transform"
                  style={{
                    transform: selectedIds.includes(companion.id) ? 'scale(1.1)' : 'scale(1)',
                  }}
                >
                  {companion.avatar}
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">{companion.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{companion.personality}</p>
                <div className="mt-auto pt-4">
                  <span
                    className="inline-block px-4 py-2 rounded-full text-sm font-medium"
                    style={{
                      backgroundColor: `${companion.color}30`,
                      color: companion.color,
                    }}
                  >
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
              'relative px-20 py-8 bg-gradient-to-r from-primary to-secondary text-foreground text-3xl font-bold rounded-full transition-all',
              selectedIds.length > 0
                ? 'hover:scale-110 hover:shadow-[0_0_60px_rgba(103,156,255,0.6)] cursor-pointer'
                : 'opacity-50 cursor-not-allowed'
            )}
          >
            开始探险之旅
          </button>
        </div>
      </div>
    </div>
  );
};
