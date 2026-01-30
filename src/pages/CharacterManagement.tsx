import { useState } from 'react';
import { UserCharacter } from '@/types/adventure';
import { Edit, Plus, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CharacterManagementProps {
  characters: UserCharacter[];
  onSelectCharacter: (character: UserCharacter) => void;
  onCreateNew: () => void;
  onEditCharacter: (character: UserCharacter) => void;
}

export const CharacterManagement = ({
  characters,
  onSelectCharacter,
  onCreateNew,
  onEditCharacter,
}: CharacterManagementProps) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleConfirm = () => {
    const selected = characters.find((c) => c.id === selectedId);
    if (selected) {
      onSelectCharacter(selected);
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-12 bg-gradient-to-br from-background to-card animate-fade-in">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-foreground mb-4">选择角色</h1>
          <p className="text-xl text-muted-foreground">选择一个现有角色或创建新角色</p>
        </div>

        <div className="grid grid-cols-3 gap-8 mb-8">
          {/* Create New Character Card */}
          <button
            onClick={onCreateNew}
            className="h-96 rounded-3xl border-4 border-dashed border-primary hover:border-secondary transition-all hover:scale-105 bg-card/50 hover:bg-card flex flex-col items-center justify-center group"
          >
            <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Plus className="w-12 h-12 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">创建新角色</h3>
            <p className="text-sm text-muted-foreground">开始全新的冒险</p>
          </button>

          {/* Existing Characters */}
          {characters.map((character) => (
            <div
              key={character.id}
              className={cn(
                'relative h-96 rounded-3xl border-2 transition-all hover:scale-105 cursor-pointer bg-card',
                selectedId === character.id
                  ? 'border-primary shadow-[0_0_40px_rgba(103,156,255,0.4)]'
                  : 'border-border hover:border-primary/50'
              )}
              onClick={() => setSelectedId(character.id)}
            >
              {/* Edit Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEditCharacter(character);
                }}
                className="absolute top-4 right-4 w-12 h-12 bg-card border-2 border-border rounded-full flex items-center justify-center hover:border-primary transition-all z-10"
              >
                <Edit className="w-5 h-5 text-muted-foreground hover:text-primary" />
              </button>

              {/* Selected Indicator */}
              {selectedId === character.id && (
                <div className="absolute top-4 left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center animate-scale-in">
                  <Check className="w-6 h-6 text-primary-foreground" />
                </div>
              )}

              {/* Character Content */}
              <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                {character.avatar ? (
                  <img
                    src={character.avatar}
                    alt={character.name}
                    className="w-32 h-32 rounded-full object-cover border-4 border-primary mb-6"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center text-6xl border-4 border-primary mb-6">
                    {character.gender === 'male' ? '👦' : character.gender === 'female' ? '👧' : '🌟'}
                  </div>
                )}

                <h3 className="text-3xl font-bold text-foreground mb-2">{character.name}</h3>
                <p className="text-lg text-muted-foreground mb-4">{character.age} 岁</p>

                <div className="flex flex-wrap gap-2 justify-center">
                  {character.interests.slice(0, 3).map((interest) => (
                    <span
                      key={interest}
                      className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm"
                    >
                      {interest}
                    </span>
                  ))}
                  {character.interests.length > 3 && (
                    <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">
                      +{character.interests.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Confirm Button */}
        {selectedId && (
          <div className="flex justify-center animate-scale-in">
            <button
              onClick={handleConfirm}
              className="px-16 py-6 bg-gradient-to-r from-primary to-secondary text-foreground text-2xl font-bold rounded-full hover:scale-105 transition-all hover:shadow-[0_0_40px_rgba(103,156,255,0.5)]"
            >
              确认选择
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
