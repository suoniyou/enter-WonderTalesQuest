import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SplashScreenProps {
  onComplete: (isFirstTime: boolean) => void;
}

export const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [showQuestion, setShowQuestion] = useState(false);

  useEffect(() => {
    // Play sound effect (simulated)
    const timer = setTimeout(() => {
      setShowQuestion(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-background relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background" />
        <div className="absolute inset-0 opacity-20">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary rounded-full animate-twinkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center">
        <div className="mb-12 animate-glow-pulse">
          <h1
            className="text-9xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent"
            style={{
              backgroundSize: '200% auto',
              animation: 'shimmer 3s linear infinite',
            }}
          >
            Infinity
          </h1>
          <div className="flex items-center justify-center gap-2 text-primary text-2xl">
            <Sparkles className="w-6 h-6 animate-spin-slow" />
            <span className="font-light tracking-widest">成长探险家</span>
            <Sparkles className="w-6 h-6 animate-spin-slow" />
          </div>
        </div>

        {/* Question Dialog */}
        {showQuestion && (
          <div className="animate-fade-in">
            <p className="text-2xl text-muted-foreground mb-8">欢迎来到无限可能的世界</p>
            <div className="flex gap-6 justify-center">
              <button
                onClick={() => onComplete(true)}
                className="px-12 py-6 bg-gradient-to-r from-primary to-secondary text-foreground text-xl font-bold rounded-full hover:scale-105 transition-all hover:shadow-[0_0_40px_rgba(103,156,255,0.5)]"
              >
                首次登录
              </button>
              <button
                onClick={() => onComplete(false)}
                className="px-12 py-6 bg-card border-2 border-primary text-foreground text-xl font-bold rounded-full hover:scale-105 transition-all hover:shadow-[0_0_40px_rgba(103,156,255,0.3)]"
              >
                已有账号
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
