import { ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  glow = false,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        'font-semibold rounded-full transition-all duration-300',
        'hover:scale-105 active:scale-95',
        'focus:outline-none focus:ring-2 focus:ring-accent-metallic focus:ring-offset-2 focus:ring-offset-primary-black',
        // Variants
        variant === 'primary' && 'bg-accent-metallic text-white hover:bg-accent-crimson',
        variant === 'secondary' && 'bg-primary-graphite text-white hover:bg-primary-charcoal',
        variant === 'outline' && 'border-2 border-accent-metallic text-accent-metallic hover:bg-accent-metallic hover:text-white',
        // Sizes
        size === 'sm' && 'px-4 py-2 text-sm',
        size === 'md' && 'px-6 py-2.5 text-base',
        size === 'lg' && 'px-8 py-4 text-lg',
        // Glow effect
        glow && 'glow-red hover:glow-red-hover',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}