import { worlds } from '@/data/worlds';
import { WorldCard } from '@/components/WorldCard';
import { Character } from '@/types/adventure';
import { characters } from '@/data/characters';
import { Map, Star } from 'lucide-react';

interface WorldMapProps {
  characterId: string;
  onWorldSelect: (worldId: string) => void;
}

export const WorldMap = ({ characterId, onWorldSelect }: WorldMapProps) => {
  const character = characters.find((c) => c.id === characterId) as Character;

  return (
    <div
      className="w-full h-full flex flex-col p-12 overflow-y-auto animate-slide-in"
      style={{
        background: 'linear-gradient(180deg, #FFE5B4 0%, #FFF8DC 100%)',
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-6">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center text-6xl border-4 border-primary animate-bounce-gentle"
            style={{ backgroundColor: `${character.color}20` }}
          >
            {character.emoji}
          </div>
          <div>
            <h1 className="text-5xl font-bold text-foreground flex items-center gap-3">
              <Map className="w-12 h-12 text-primary" />
              探险世界地图
            </h1>
            <p className="text-2xl text-muted-foreground mt-2">
              选择一个世界，开始你的成长探险！
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 bg-card rounded-3xl px-8 py-4 border-4 border-primary shadow-lg">
          <Star className="w-10 h-10 text-primary" />
          <div>
            <p className="text-sm text-muted-foreground">完成的冒险</p>
            <p className="text-3xl font-bold text-foreground">
              {worlds.filter((w) => w.progress === 100).length} / {worlds.length}
            </p>
          </div>
        </div>
      </div>

      {/* World Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 pb-12">
        {worlds.map((world, index) => (
          <div
            key={world.id}
            className="animate-slide-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <WorldCard world={world} onClick={() => onWorldSelect(world.id)} />
          </div>
        ))}
      </div>
    </div>
  );
};
