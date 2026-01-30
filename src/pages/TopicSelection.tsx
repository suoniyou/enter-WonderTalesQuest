import { useState } from 'react';
import { topics } from '@/data/topics';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TopicSelectionProps {
  onTopicSelect: (topicId: string) => void;
}

const TOPICS_PER_PAGE = 6;

export const TopicSelection = ({ onTopicSelect }: TopicSelectionProps) => {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = Math.ceil(topics.length / TOPICS_PER_PAGE);

  const startIndex = currentPage * TOPICS_PER_PAGE;
  const currentTopics = topics.slice(startIndex, startIndex + TOPICS_PER_PAGE);

  return (
    <div className="w-full h-full flex flex-col p-12 bg-gradient-to-br from-background to-card animate-fade-in">
      <div className="text-center mb-12">
        <h1 className="text-6xl font-bold text-foreground mb-4">选择探险话题</h1>
        <p className="text-xl text-muted-foreground">
          每个话题都有独特的成长体验等待你去发现
        </p>
      </div>

      {/* Topics Grid */}
      <div className="flex-1 grid grid-cols-3 gap-8 mb-8">
        {currentTopics.map((topic, index) => (
          <button
            key={topic.id}
            onClick={() => onTopicSelect(topic.id)}
            className="group relative rounded-3xl overflow-hidden border-2 border-border hover:border-primary transition-all duration-300 hover:scale-105 animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div
              className="absolute inset-0 opacity-60"
              style={{ background: topic.gradient }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />

            <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
              <div className="text-8xl mb-6 group-hover:scale-110 transition-transform">
                {topic.icon}
              </div>
              <h3 className="text-4xl font-bold text-foreground mb-4">{topic.name}</h3>
              <p className="text-lg text-muted-foreground">{topic.description}</p>
            </div>

            <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-3xl transition-all group-hover:animate-glow-pulse" />
          </button>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(0, prev - 1))}
            disabled={currentPage === 0}
            className={cn(
              'w-14 h-14 rounded-full border-2 border-primary flex items-center justify-center transition-all',
              currentPage === 0
                ? 'opacity-30 cursor-not-allowed'
                : 'hover:bg-primary hover:scale-110'
            )}
          >
            <ChevronLeft className="w-6 h-6 text-primary" />
          </button>

          <div className="flex gap-3">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={cn(
                  'w-3 h-3 rounded-full transition-all',
                  i === currentPage
                    ? 'bg-primary w-12'
                    : 'bg-border hover:bg-primary/50'
                )}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentPage((prev) => Math.min(totalPages - 1, prev + 1))}
            disabled={currentPage === totalPages - 1}
            className={cn(
              'w-14 h-14 rounded-full border-2 border-primary flex items-center justify-center transition-all',
              currentPage === totalPages - 1
                ? 'opacity-30 cursor-not-allowed'
                : 'hover:bg-primary hover:scale-110'
            )}
          >
            <ChevronRight className="w-6 h-6 text-primary" />
          </button>
        </div>
      )}
    </div>
  );
};
