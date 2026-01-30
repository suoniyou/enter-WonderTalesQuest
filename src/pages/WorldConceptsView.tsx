import { worldConcepts } from '@/data/worldConcepts';
import { ArrowLeft } from 'lucide-react';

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
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl text-center">
              <h2 className="text-7xl font-bold text-foreground mb-6 drop-shadow-lg">
                {concept.name}
              </h2>
              <p className="text-2xl text-foreground/90 mb-4 drop-shadow-md">
                {concept.description}
              </p>
              <div className="inline-block px-6 py-3 bg-card/80 backdrop-blur-sm rounded-full text-lg text-muted-foreground mb-12">
                场景：{concept.scenario}
              </div>

              <button
                onClick={() => onConceptSelect(concept.id)}
                className="group relative px-12 py-6 bg-gradient-to-r from-primary to-secondary text-foreground text-2xl font-bold rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(103,156,255,0.5)]"
              >
                <span className="relative z-10">进入这个世界</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform" />
              </button>
            </div>

            {/* Scroll Indicator */}
            {index < concepts.length - 1 && (
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce">
                <div className="flex flex-col items-center gap-2">
                  <span className="text-sm">向下滚动查看更多</span>
                  <div className="w-1 h-8 bg-muted-foreground/50 rounded-full" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
