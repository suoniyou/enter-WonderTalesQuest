import { World } from '@/types/adventure';
import { Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WorldCardProps {
  world: World;
  onClick: () => void;
}

export const WorldCard = ({ world, onClick }: WorldCardProps) => {
  return (
    <button
      onClick={onClick}
      disabled={world.locked}
      className={cn(
        'relative w-80 h-60 rounded-3xl overflow-hidden border-4 transition-all duration-300',
        'hover:scale-105 hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)]',
        world.locked
          ? 'border-muted opacity-60 cursor-not-allowed hover:scale-100 hover:translate-y-0'
          : 'border-border cursor-pointer'
      )}
      style={{
        background: world.locked ? '#E0E0E0' : world.gradient,
      }}
    >
      {/* Background Illustration Layer */}
      <div className="absolute inset-0 flex items-center justify-center text-[120px] opacity-30">
        {world.emoji}
      </div>

      {/* Title */}
      <div className="absolute bottom-6 left-6 right-6">
        <div
          className="backdrop-blur-md bg-foreground/75 rounded-2xl px-6 py-3"
          style={{ backdropFilter: 'blur(8px)' }}
        >
          <h3 className="text-2xl font-bold text-white">{world.name}</h3>
          <p className="text-sm text-white/90 mt-1">{world.description}</p>
        </div>
      </div>

      {/* Progress Badge */}
      {!world.locked && world.progress > 0 && (
        <div className="absolute top-4 right-4 w-14 h-14 bg-gradient-to-br from-primary to-primary-dark rounded-full border-4 border-white flex items-center justify-center">
          <span className="text-lg font-bold text-white">{world.progress}%</span>
        </div>
      )}

      {/* Lock Icon */}
      {world.locked && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
            <Lock className="w-10 h-10 text-muted-foreground" />
          </div>
        </div>
      )}
    </button>
  );
};
