import { topics } from '@/data/topics';
import { ArrowLeft } from 'lucide-react';

interface TopicSelectionProps {
  onTopicSelect: (topicId: string) => void;
  onBack: () => void;
}

export const TopicSelection = ({ onTopicSelect, onBack }: TopicSelectionProps) => {
  return (
    <div className="w-full h-full flex flex-col p-12 bg-gradient-to-br from-background to-card overflow-y-auto animate-fade-in">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="w-6 h-6" />
        <span className="text-lg">返回</span>
      </button>

      <h1 className="text-6xl font-bold text-foreground mb-4">选择探险话题</h1>
      <p className="text-xl text-muted-foreground mb-12">
        每个话题都有独特的成长体验等待你去发现
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pb-12">
        {topics.map((topic, index) => (
          <button
            key={topic.id}
            onClick={() => onTopicSelect(topic.id)}
            className="group relative h-64 rounded-2xl overflow-hidden border-2 border-border hover:border-primary transition-all duration-300 hover:scale-105 animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div
              className="absolute inset-0 opacity-60"
              style={{ background: topic.gradient }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
            
            <div className="relative h-full flex flex-col items-center justify-center p-6 text-center">
              <div className="text-7xl mb-4 group-hover:scale-110 transition-transform">
                {topic.icon}
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-3">{topic.name}</h3>
              <p className="text-sm text-muted-foreground">{topic.description}</p>
            </div>

            <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-2xl transition-all group-hover:animate-glow-pulse" />
          </button>
        ))}
      </div>
    </div>
  );
};
