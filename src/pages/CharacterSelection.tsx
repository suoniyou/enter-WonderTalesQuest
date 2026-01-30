import { useState } from 'react';
import { characters } from '@/data/characters';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CharacterSelectionProps {
  onCharacterSelect: (characterId: string) => void;
}

export const CharacterSelection = ({ onCharacterSelect }: CharacterSelectionProps) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleContinue = () => {
    if (selectedId) {
      onCharacterSelect(selectedId);
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-12 bg-gradient-to-br from-background to-card animate-fade-in">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-4 mb-4">
          <Sparkles className="w-12 h-12 text-primary animate-glow-pulse" />
          <h1 className="text-7xl font-bold text-foreground">选择你的角色</h1>
          <Sparkles className="w-12 h-12 text-primary animate-glow-pulse" />
        </div>
        <p className="text-2xl text-muted-foreground">每个角色都有独特的冒险风格</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        {characters.map((character, index) => (
          <button
            key={character.id}
            onClick={() => setSelectedId(character.id)}
            className={cn(
              'relative p-8 rounded-2xl border-2 transition-all duration-300 hover:scale-105 animate-slide-up',
              selectedId === character.id
                ? 'border-primary bg-primary/10 shadow-[0_0_40px_rgba(103,156,255,0.4)]'
                : 'border-border bg-card hover:border-primary/50'
            )}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex flex-col items-center text-center">
              <div className="text-8xl mb-4">{character.avatar}</div>
              <h3 className="text-2xl font-bold text-foreground mb-2">{character.name}</h3>
              <p className="text-sm text-muted-foreground">{character.description}</p>
            </div>

            {selectedId === character.id && (
              <div className="absolute -top-3 -right-3 w-12 h-12 bg-primary rounded-full flex items-center justify-center animate-scale-in">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
            )}
          </button>
        ))}
      </div>

      <button
        onClick={handleContinue}
        disabled={!selectedId}
        className={cn(
          'relative px-16 py-6 bg-gradient-to-r from-primary to-secondary text-foreground text-2xl font-bold rounded-full transition-all',
          selectedId
            ? 'hover:scale-105 hover:shadow-[0_0_40px_rgba(103,156,255,0.5)] cursor-pointer'
            : 'opacity-50 cursor-not-allowed'
        )}
      >
        开始冒险
      </button>
    </div>
  );
};
