import React from 'react';
import { cn } from './utils';
import logoSymbol from "figma:asset/830c44373aa26d93f6f510f5079c5399a27b7439.png";

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'white' | 'dark';
  className?: string;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ 
  size = 'md', 
  variant = 'default',
  className,
  showText = true
}) => {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-12',
    lg: 'h-16'
  };

  const colors = {
    default: 'text-gray-900',
    white: 'text-white',
    dark: 'text-black'
  };

  return (
    <div className={cn("flex items-center", showText ? "space-x-3" : "", className)}>
      {/* Sareeful Logo Symbol */}
      <img
        src={logoSymbol}
        alt="Sareeful Logo"
        className={cn(
          "object-contain",
          sizeClasses[size]
        )}
        style={{ width: 'auto' }}
      />
      
      {/* Company Name */}
      {showText && (
        <span className={cn(
          "font-bold tracking-tight",
          size === 'sm' ? 'text-lg' : size === 'md' ? 'text-2xl' : 'text-3xl',
          colors[variant]
        )}>
          Sareeful
        </span>
      )}
    </div>
  );
};

export const LogoIcon: React.FC<{ size?: 'sm' | 'md' | 'lg'; className?: string }> = ({ 
  size = 'md',
  className 
}) => {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-12 w-12',
    lg: 'h-16 w-16'
  };

  return (
    <div className={cn(
      "rounded-xl flex items-center justify-center",
      sizeClasses[size],
      "bg-gradient-to-br from-pink-400 to-blue-400",
      className
    )}>
      <span className={cn(
        "font-bold text-white",
        size === 'sm' ? 'text-sm' : size === 'md' ? 'text-lg' : 'text-xl'
      )}>
        S
      </span>
    </div>
  );
};