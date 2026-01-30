import { Character } from '@/types/adventure';
import { cn } from '@/lib/utils';

interface CharacterCardProps {
  character: Character;
  selected: boolean;
  onClick: () => void;
}

export const CharacterCard = ({ character, selected, onClick }: CharacterCardProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        'relative p-8 rounded-3xl bg-card transition-all duration-300',
        'hover:scale-105 hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)]',
        'border-4 cursor-pointer',
        selected
          ? 'border-primary shadow-[0_16px_40px_rgba(255,167,38,0.4)] scale-105'
          : 'border-muted hover:border-primary/50'
      )}
      style={{
        background: selected
          ? `linear-gradient(135deg, ${character.color}15, ${character.color}05)`
          : undefined,
      }}
    >
      <div className="flex flex-col items-center gap-4">
        <div
          className={cn(
            'w-32 h-32 rounded-full flex items-center justify-center text-7xl transition-all duration-300',
            'border-4',
            selected ? 'border-primary animate-bounce-gentle' : 'border-muted'
          )}
          style={{ backgroundColor: `${character.color}20` }}
        >
          {character.emoji}
        </div>
        <div className="text-center">
          <h3 className="text-2xl font-bold text-foreground mb-2">{character.name}</h3>
          <p className="text-lg text-muted-foreground">{character.description}</p>
        </div>
      </div>
      {selected && (
        <div className="absolute top-4 right-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-2xl animate-bounce-gentle">
          ✓
        </div>
      )}
    </button>
  );
};
