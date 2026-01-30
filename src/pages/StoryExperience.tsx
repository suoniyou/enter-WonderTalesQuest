import { useState } from 'react';
import { characters } from '@/data/characters';
import { worldConcepts } from '@/data/worldConcepts';
import { Award, ArrowRight } from 'lucide-react';

interface StoryExperienceProps {
  characterId: string;
  conceptId: string;
  companionIds: string[];
  onComplete: () => void;
}

export const StoryExperience = ({
  characterId,
  conceptId,
  companionIds,
  onComplete,
}: StoryExperienceProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showCompletion, setShowCompletion] = useState(false);

  const character = characters.find((c) => c.id === characterId);
  const allConcepts = Object.values(worldConcepts).flat();
  const concept = allConcepts.find((c) => c.id === conceptId);

  // 示例故事对话
  const storyDialogues = [
    {
      speaker: character?.name || '你',
      avatar: character?.avatar || '👤',
      text: `我来到了${concept?.name}，这里的景色真是太美了！`,
      isPlayer: true,
    },
    {
      speaker: '神秘向导',
      avatar: '🧙',
      text: `欢迎来到${concept?.name}！在这里，你将学习到${concept?.description}`,
      isPlayer: false,
    },
    {
      speaker: '神秘向导',
      avatar: '🧙',
      text: `你选择了${companionIds.length}位同伴与你一起探险，他们将帮助你更好地理解这个世界。`,
      isPlayer: false,
    },
    {
      speaker: character?.name || '你',
      avatar: character?.avatar || '👤',
      text: '让我们一起开始这场探险吧！我准备好学习新的知识了！',
      isPlayer: true,
    },
  ];

  const currentDialogue = storyDialogues[currentStep];

  const handleNext = () => {
    if (currentStep < storyDialogues.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowCompletion(true);
    }
  };

  if (showCompletion) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-12 animate-fade-in"
        style={{
          backgroundImage: `url(${concept?.imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-background/80 backdrop-blur-md" />
        
        <div className="relative z-10 max-w-3xl text-center bg-card/90 backdrop-blur-sm rounded-3xl p-12 border-2 border-primary shadow-[0_0_60px_rgba(103,156,255,0.4)]">
          <div className="flex justify-center mb-8">
            <div className="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center animate-scale-in">
              <Award className="w-20 h-20 text-primary-foreground" />
            </div>
          </div>

          <h1 className="text-6xl font-bold text-foreground mb-6">探险完成！</h1>
          <p className="text-2xl text-muted-foreground mb-8">
            恭喜你完成了{concept?.name}的探险
          </p>
          <p className="text-xl text-muted-foreground mb-12">
            你学到了：{concept?.description}
          </p>

          <button
            onClick={onComplete}
            className="px-16 py-6 bg-gradient-to-r from-primary to-secondary text-foreground text-2xl font-bold rounded-full hover:scale-105 transition-all hover:shadow-[0_0_40px_rgba(103,156,255,0.5)]"
          >
            继续探索
          </button>
        </div>
      </div>
    );
  }

  if (!currentDialogue) return null;

  return (
    <div
      className="w-full h-full flex flex-col p-12 animate-fade-in"
      style={{
        backgroundImage: `url(${concept?.imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />

      <div className="relative z-10 flex-1 flex items-center justify-center">
        <div className="w-full max-w-4xl">
          {/* Progress */}
          <div className="flex justify-center mb-8">
            <div className="bg-card/90 backdrop-blur-sm rounded-full px-6 py-3 border border-border">
              <span className="text-lg font-bold text-foreground">
                {currentStep + 1} / {storyDialogues.length}
              </span>
            </div>
          </div>

          {/* Dialogue Card */}
          <div className="bg-card/95 backdrop-blur-md rounded-3xl p-10 border-2 border-primary/30 shadow-[0_8px_32px_rgba(0,0,0,0.3)] animate-slide-up">
            <div className="flex items-start gap-8">
              {/* Avatar */}
              <div
                className={cn(
                  'flex-shrink-0 w-28 h-28 rounded-full flex items-center justify-center text-7xl border-4',
                  currentDialogue.isPlayer ? 'border-primary' : 'border-secondary'
                )}
                style={{
                  backgroundColor: currentDialogue.isPlayer
                    ? character?.color + '20'
                    : '#667eea20',
                }}
              >
                {currentDialogue.avatar}
              </div>

              {/* Dialogue */}
              <div className="flex-1">
                <h3 className="text-3xl font-bold text-foreground mb-4">
                  {currentDialogue.speaker}
                </h3>
                <p className="text-2xl text-foreground leading-relaxed">
                  {currentDialogue.text}
                </p>
              </div>
            </div>
          </div>

          {/* Next Button */}
          <div className="flex justify-center mt-8">
            <button
              onClick={handleNext}
              className="group flex items-center gap-3 px-12 py-5 bg-gradient-to-r from-primary to-secondary text-foreground text-xl font-bold rounded-full hover:scale-105 transition-all hover:shadow-[0_0_40px_rgba(103,156,255,0.5)]"
            >
              <span>{currentStep < storyDialogues.length - 1 ? '继续' : '完成探险'}</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
