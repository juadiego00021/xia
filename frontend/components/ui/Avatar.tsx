import { cn } from '@/lib/utils/cn';

interface AvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeStyles = {
  sm: 'h-7 w-7 text-xs',
  md: 'h-8 w-8 text-sm',
  lg: 'h-10 w-10 text-base',
};

export default function Avatar({ name, size = 'md', className }: AvatarProps) {
  const initial = name?.charAt(0)?.toUpperCase() ?? 'U';
  return (
    <div
      className={cn(
        'rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center font-bold text-white shrink-0 shadow-sm',
        sizeStyles[size],
        className
      )}
    >
      {initial}
    </div>
  );
}