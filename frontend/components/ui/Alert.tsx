import { cn } from '@/lib/utils/cn';
import { AlertCircle, CheckCircle, Info, X } from 'lucide-react';

type AlertVariant = 'success' | 'danger' | 'warning' | 'info';

interface AlertProps {
  variant?: AlertVariant;
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
}

const variantStyles: Record<AlertVariant, string> = {
  success: 'bg-emerald-50 border-emerald-200 text-emerald-700',
  danger: 'bg-red-50 border-red-200 text-red-700',
  warning: 'bg-amber-50 border-amber-200 text-amber-700',
  info: 'bg-violet-50 border-violet-200 text-violet-700',
};

const variantIcons: Record<AlertVariant, React.ElementType> = {
  success: CheckCircle,
  danger: AlertCircle,
  warning: AlertCircle,
  info: Info,
};

export default function Alert({ variant = 'info', children, onClose, className }: AlertProps) {
  const Icon = variantIcons[variant];
  return (
    <div className={cn('flex items-start gap-3 px-4 py-3 rounded-xl border text-sm font-medium animate-slide-up', variantStyles[variant], className)}>
      <Icon className="h-5 w-5 shrink-0 mt-0.5" />
      <span className="flex-1">{children}</span>
      {onClose && (
        <button onClick={onClose} className="shrink-0 opacity-60 hover:opacity-100 transition-opacity">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}