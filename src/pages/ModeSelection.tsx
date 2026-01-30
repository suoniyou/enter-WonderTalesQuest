import { Box, Sparkles } from 'lucide-react';

interface ModeSelectionProps {
  onModeSelect: (mode: 'mystery-box' | 'exploration') => void;
}

export const ModeSelection = ({ onModeSelect }: ModeSelectionProps) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-12 bg-gradient-to-br from-background to-card animate-fade-in">
      <h1 className="text-6xl font-bold text-foreground mb-4">选择游戏模式</h1>
      <p className="text-xl text-muted-foreground mb-16">两种不同的探险方式等你体验</p>

      <div className="grid grid-cols-2 gap-12 w-full max-w-5xl">
        {/* Mystery Box Mode */}
        <button
          onClick={() => onModeSelect('mystery-box')}
          className="group relative h-96 rounded-2xl overflow-hidden border-2 border-border hover:border-primary transition-all duration-300 hover:scale-105 animate-slide-up"
        >
          <div
            className="absolute inset-0 opacity-50"
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
          
          <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
            <div className="w-32 h-32 mb-6 rounded-full bg-primary/20 flex items-center justify-center group-hover:animate-glow-pulse">
              <Box className="w-20 h-20 text-primary" />
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-4">盲盒模式</h2>
            <p className="text-lg text-muted-foreground">
              随机获得惊喜话题和场景
              <br />
              充满未知的神秘探险
            </p>
          </div>
        </button>

        {/* Exploration Mode */}
        <button
          onClick={() => onModeSelect('exploration')}
          className="group relative h-96 rounded-2xl overflow-hidden border-2 border-border hover:border-primary transition-all duration-300 hover:scale-105 animate-slide-up"
          style={{ animationDelay: '100ms' }}
        >
          <div
            className="absolute inset-0 opacity-50"
            style={{
              background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
          
          <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
            <div className="w-32 h-32 mb-6 rounded-full bg-primary/20 flex items-center justify-center group-hover:animate-glow-pulse">
              <Sparkles className="w-20 h-20 text-primary" />
            </div>
            <h2 className="text-4xl font-bold text-foreground mb-4">探索模式</h2>
            <p className="text-lg text-muted-foreground">
              自由选择感兴趣的话题
              <br />
              深度探索成长世界
            </p>
          </div>
        </button>
      </div>
    </div>
  );
};
