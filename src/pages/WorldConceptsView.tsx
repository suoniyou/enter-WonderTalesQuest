import { worldConcepts } from '@/data/worldConcepts';
import { ArrowLeft, Sparkles } from 'lucide-react';

interface WorldConceptsViewProps {
  topicId: string;
  onConceptSelect: (conceptId: string) => void;
  onBack: () => void;
}

export const WorldConceptsView = ({ topicId, onConceptSelect, onBack }: WorldConceptsViewProps) => {
  const concepts = worldConcepts[topicId] || [];

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-br from-background to-card animate-fade-in">
      <div className="p-8 border-b border-border">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
          <span className="text-lg">返回话题选择</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto snap-y snap-mandatory">
        {concepts.map((concept, index) => (
          <div
            key={concept.id}
            className="h-full min-h-screen snap-start relative flex items-center justify-center p-12 animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${concept.imageUrl})`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl text-center">
              <div className="mb-8 flex justify-center">
                <Sparkles className="w-16 h-16 text-primary animate-glow-pulse" />
              </div>

              <h2 className="text-8xl font-bold text-foreground mb-8 drop-shadow-2xl">
                {concept.name}
              </h2>
              
              <div className="bg-card/90 backdrop-blur-md rounded-3xl p-8 mb-6 border-2 border-primary/30">
                <p className="text-3xl text-foreground font-medium mb-4">
                  {concept.description}
                </p>
                <p className="text-xl text-muted-foreground italic">
                  "{concept.lesson}"
                </p>
              </div>

              <div className="inline-block px-8 py-4 bg-primary/20 backdrop-blur-sm rounded-full text-xl text-primary font-medium mb-12">
                场景：{concept.scenario}
              </div>

              <button
                onClick={() => onConceptSelect(concept.id)}
                className="group relative px-16 py-8 bg-gradient-to-r from-primary to-secondary text-foreground text-3xl font-bold rounded-full overflow-hidden transition-all hover:scale-110 hover:shadow-[0_0_60px_rgba(103,156,255,0.6)]"
              >
                <span className="relative z-10">进入这个世界</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </div>

            {/* Scroll Indicator */}
            {index < concepts.length - 1 && (
              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce">
                <div className="flex flex-col items-center gap-2">
                  <span className="text-lg font-medium bg-card/80 backdrop-blur-sm px-6 py-2 rounded-full">
                    向下滚动查看更多世界
                  </span>
                  <div className="w-2 h-12 bg-primary/50 rounded-full animate-glow-pulse" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
