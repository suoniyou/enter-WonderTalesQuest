import { useState, useEffect } from 'react';
import { stories } from '@/data/stories';
import { worlds } from '@/data/worlds';
import { characters } from '@/data/characters';
import { Character, World } from '@/types/adventure';
import { AdventureButton } from '@/components/AdventureButton';
import { ArrowLeft, Award } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StoryExperienceProps {
  characterId: string;
  worldId: string;
  onComplete: () => void;
  onBack: () => void;
}

export const StoryExperience = ({
  characterId,
  worldId,
  onComplete,
  onBack,
}: StoryExperienceProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCompletion, setShowCompletion] = useState(false);

  const character = characters.find((c) => c.id === characterId) as Character;
  const world = worlds.find((w) => w.id === worldId) as World;
  const worldStories = stories[worldId] || [];
  const currentDialogue = worldStories[currentIndex];

  useEffect(() => {
    // Reset when component mounts
    setCurrentIndex(0);
    setShowCompletion(false);
  }, [worldId]);

  const handleNext = () => {
    if (currentIndex < worldStories.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowCompletion(true);
    }
  };

  if (showCompletion) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-12 animate-slide-in"
        style={{ background: world.gradient }}
      >
        <div className="bg-card rounded-3xl p-12 max-w-3xl text-center shadow-2xl border-4 border-primary">
          <div className="flex justify-center mb-8">
            <div className="w-32 h-32 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center animate-bounce-gentle">
              <Award className="w-20 h-20 text-primary-foreground" />
            </div>
          </div>

          <h1 className="text-5xl font-bold text-foreground mb-6">
            恭喜你完成了探险！
          </h1>

          <div className="text-8xl mb-6">{world.emoji}</div>

          <p className="text-3xl text-muted-foreground mb-8">
            你学到了宝贵的一课：<span className="font-bold text-primary">{world.lesson}</span>
          </p>

          <p className="text-2xl text-muted-foreground mb-12">{world.description}</p>

          <AdventureButton size="large" onClick={onComplete}>
            返回地图继续探险
          </AdventureButton>
        </div>
      </div>
    );
  }

  if (!currentDialogue) {
    return null;
  }

  const isPlayerSpeaking = currentDialogue.isPlayer;
  const speakerEmoji = isPlayerSpeaking ? character.emoji : '🎭';

  return (
    <div
      className="w-full h-full flex flex-col p-12 animate-slide-in"
      style={{ background: world.gradient }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-3 text-2xl font-bold text-white hover:scale-105 transition-transform"
        >
          <ArrowLeft className="w-8 h-8" />
          返回地图
        </button>

        <div className="bg-white/20 backdrop-blur-md rounded-2xl px-6 py-3 border-2 border-white/40">
          <p className="text-xl text-white font-bold">
            {currentIndex + 1} / {worldStories.length}
          </p>
        </div>
      </div>

      {/* Story Content */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-4xl">
          {/* Dialogue Card */}
          <div
            className={cn(
              'bg-card rounded-3xl p-8 shadow-2xl border-4 animate-slide-in',
              isPlayerSpeaking ? 'border-primary' : 'border-secondary'
            )}
          >
            <div className="flex items-start gap-6">
              {/* Avatar */}
              <div
                className={cn(
                  'flex-shrink-0 w-28 h-28 rounded-full flex items-center justify-center text-7xl border-6',
                  isPlayerSpeaking ? 'border-primary' : 'border-secondary',
                  currentIndex === 0 || isPlayerSpeaking ? 'animate-bounce-gentle' : ''
                )}
                style={{
                  backgroundColor: isPlayerSpeaking ? `${character.color}20` : '#E3F2FD',
                }}
              >
                {speakerEmoji}
              </div>

              {/* Dialogue */}
              <div className="flex-1">
                <h3 className="text-3xl font-bold text-foreground mb-4">
                  {currentDialogue.character}
                </h3>
                <p className="text-2xl text-foreground leading-relaxed">
                  {currentDialogue.text}
                </p>
              </div>
            </div>
          </div>

          {/* Next Button */}
          <div className="flex justify-center mt-8">
            <AdventureButton
              size="large"
              onClick={handleNext}
              className="min-w-[300px]"
            >
              {currentIndex < worldStories.length - 1 ? '继续' : '完成探险'}
            </AdventureButton>
          </div>
        </div>
      </div>
    </div>
  );
};
