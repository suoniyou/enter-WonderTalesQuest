import { useState } from 'react';
import { characters } from '@/data/characters';
import { CharacterCard } from '@/components/CharacterCard';
import { AdventureButton } from '@/components/AdventureButton';
import { Sparkles } from 'lucide-react';

interface CharacterSelectionProps {
  onCharacterSelect: (characterId: string) => void;
}

export const CharacterSelection = ({ onCharacterSelect }: CharacterSelectionProps) => {
  const [selectedCharacterId, setSelectedCharacterId] = useState<string | null>(null);

  const handleContinue = () => {
    if (selectedCharacterId) {
      onCharacterSelect(selectedCharacterId);
    }
  };

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center p-12 animate-slide-in"
      style={{
        background: 'linear-gradient(180deg, #87CEEB 0%, #E0F6FF 100%)',
      }}
    >
      {/* Title */}
      <div className="text-center mb-12 animate-float">
        <div className="flex items-center justify-center gap-4 mb-4">
          <Sparkles className="w-12 h-12 text-primary" />
          <h1 className="text-6xl font-bold text-foreground">选择你的探险角色</h1>
          <Sparkles className="w-12 h-12 text-primary" />
        </div>
        <p className="text-2xl text-muted-foreground">
          选一个你最喜欢的小伙伴，开始奇妙的成长之旅！
        </p>
      </div>

      {/* Character Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        {characters.map((character) => (
          <CharacterCard
            key={character.id}
            character={character}
            selected={selectedCharacterId === character.id}
            onClick={() => setSelectedCharacterId(character.id)}
          />
        ))}
      </div>

      {/* Continue Button */}
      <AdventureButton
        size="large"
        onClick={handleContinue}
        disabled={!selectedCharacterId}
        className="animate-pulse-glow"
      >
        开始冒险！
      </AdventureButton>
    </div>
  );
};
