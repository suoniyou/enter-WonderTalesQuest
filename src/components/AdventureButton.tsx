import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface AdventureButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  size?: 'large' | 'medium';
}

export const AdventureButton = forwardRef<HTMLButtonElement, AdventureButtonProps>(
  ({ className, variant = 'primary', size = 'large', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'relative font-bold rounded-[2rem] border-4 transition-all duration-200',
          'hover:scale-105 active:scale-95',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100',
          variant === 'primary' && [
            'bg-gradient-to-br from-primary to-primary-dark',
            'text-primary-foreground border-white/40',
            'shadow-[0_8px_24px_rgba(255,167,38,0.3)]',
            'hover:shadow-[0_12px_32px_rgba(255,167,38,0.4)]',
          ],
          variant === 'secondary' && [
            'bg-secondary text-secondary-foreground',
            'border-white/40',
            'shadow-[0_8px_24px_rgba(66,165,245,0.3)]',
          ],
          size === 'large' && 'min-h-[88px] px-12 text-[22px]',
          size === 'medium' && 'min-h-[64px] px-8 text-[18px]',
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

AdventureButton.displayName = 'AdventureButton';
