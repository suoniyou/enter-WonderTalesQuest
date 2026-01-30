import { useState, useEffect } from 'react';
import { generateStoryPages } from '@/data/storyPages';
import { topics } from '@/data/topics';
import { ArrowRight, Award } from 'lucide-react';

interface StoryExperienceProps {
  userName: string;
  topicId: string;
  onComplete: () => void;
}

export const StoryExperience = ({ userName, topicId, onComplete }: StoryExperienceProps) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [showEnding, setShowEnding] = useState(false);
  const [storyPages, setStoryPages] = useState(() => generateStoryPages(topicId, userName));

  const topic = topics.find((t) => t.id === topicId);
  const currentStory = storyPages[currentPage];

  useEffect(() => {
    setStoryPages(generateStoryPages(topicId, userName));
    setCurrentPage(0);
    setShowEnding(false);
  }, [topicId, userName]);

  const handleNext = () => {
    if (currentPage < storyPages.length - 1) {
      setCurrentPage(currentPage + 1);
    } else {
      setShowEnding(true);
    }
  };

  // Ending screen with moral
  if (showEnding) {
    const morals: Record<string, string> = {
      interpersonal: '真正的友谊建立在倾听、理解和相互支持之上。珍惜每一个朋友，用心去维护这份珍贵的关系。',
      financial: '金钱是工具，不是目的。学会储蓄和规划，用智慧管理财富，让金钱为梦想服务。',
      emotional: '情绪是我们的朋友，不是敌人。学会认识和表达情绪，用健康的方式调节心情。',
      innovation: '创新源于好奇心和想象力。勇于尝试新想法，不怕失败，每次尝试都是成长。',
      global: '世界因多样而美丽。尊重不同文化，保持开放心态，成为世界公民。',
      tech: '科技改变生活，但人性永恒。学会使用科技，但不要被科技控制，保持独立思考。',
    };

    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-12 animate-fade-in relative"
        style={{
          backgroundImage: `url(${storyPages[storyPages.length - 1].background})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-background/85 backdrop-blur-lg" />

        <div className="relative z-10 max-w-4xl text-center bg-card/95 backdrop-blur-sm rounded-3xl p-16 border-2 border-primary shadow-[0_0_80px_rgba(103,156,255,0.6)]">
          <div className="flex justify-center mb-8">
            <div className="w-40 h-40 bg-gradient-to-br from-primary via-secondary to-primary rounded-full flex items-center justify-center animate-glow-pulse">
              <Award className="w-24 h-24 text-primary-foreground" />
            </div>
          </div>

          <h1 className="text-7xl font-bold text-foreground mb-8">探险完成！</h1>

          <div className="text-8xl mb-8">{topic?.icon}</div>

          <h2 className="text-4xl font-bold text-primary mb-6">故事的寓意</h2>

          <p className="text-2xl text-foreground leading-relaxed mb-12 px-8">
            {morals[topicId] || morals.interpersonal}
          </p>

          <div className="inline-block px-8 py-4 bg-primary/20 rounded-full mb-12">
            <p className="text-xl text-primary font-medium">
              恭喜 {userName} 完成了《{topic?.name}》的探险！
            </p>
          </div>

          <button
            onClick={onComplete}
            className="px-20 py-8 bg-gradient-to-r from-primary to-secondary text-foreground text-3xl font-bold rounded-full hover:scale-105 transition-all hover:shadow-[0_0_60px_rgba(103,156,255,0.6)]"
          >
            继续探索更多世界
          </button>
        </div>
      </div>
    );
  }

  if (!currentStory) return null;

  return (
    <div
      className="w-full h-full flex flex-col p-12 animate-fade-in relative"
      style={{
        backgroundImage: `url(${currentStory.background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        transition: 'background-image 0.5s ease-in-out',
      }}
    >
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />

      <div className="relative z-10 flex-1 flex flex-col">
        {/* Progress Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2 bg-card/95 backdrop-blur-md rounded-full px-8 py-4 border-2 border-primary shadow-lg">
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === currentPage
                    ? 'bg-primary w-8'
                    : i < currentPage
                    ? 'bg-primary/60'
                    : 'bg-border'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Story Content */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-5xl animate-slide-up">
            <div className="bg-card/95 backdrop-blur-xl rounded-3xl p-12 border-2 border-primary/50 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
              <div className="flex items-start gap-10">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div
                    className={`w-36 h-36 rounded-full flex items-center justify-center text-8xl border-4 ${
                      currentStory.dialogue.isPlayer ? 'border-primary' : 'border-secondary'
                    } shadow-lg`}
                    style={{
                      backgroundColor: currentStory.dialogue.isPlayer
                        ? 'rgba(103, 156, 255, 0.2)'
                        : 'rgba(168, 85, 247, 0.2)',
                    }}
                  >
                    {currentStory.dialogue.avatar}
                  </div>
                </div>

                {/* Dialogue */}
                <div className="flex-1">
                  <h3 className="text-4xl font-bold text-foreground mb-6">
                    {currentStory.dialogue.speaker}
                  </h3>
                  <p className="text-3xl text-foreground leading-relaxed">
                    {currentStory.dialogue.text}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Next Button */}
        <div className="flex justify-center mt-8">
          <button
            onClick={handleNext}
            className="group flex items-center gap-4 px-16 py-7 bg-gradient-to-r from-primary to-secondary text-foreground text-2xl font-bold rounded-full hover:scale-105 transition-all hover:shadow-[0_0_50px_rgba(103,156,255,0.6)]"
          >
            <span>{currentPage < storyPages.length - 1 ? '继续' : '查看结局'}</span>
            <ArrowRight className="w-7 h-7 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
