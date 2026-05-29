import { cn } from '@/lib/utils/cn';
import type { LucideIcon } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}

export function PageHeader({ title, subtitle, action, className }: PageHeaderProps) {
  return (
    <div className={cn('flex items-center justify-between mb-8', className)}>
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">{title}</h1>
        {subtitle && <p className="text-sm text-gray-400 mt-1">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  color: string;
  isLoading?: boolean;
}

export function StatCard({ title, value, subtitle, icon: Icon, color, isLoading }: StatCardProps) {
  if (isLoading) {
    return (
      <div className="stat-card animate-pulse">
        <div className="flex items-center justify-between">
          <div className="space-y-2 flex-1">
            <div className="h-3 bg-gray-100 rounded-lg w-16" />
            <div className="h-7 bg-gray-100 rounded-lg w-20" />
          </div>
          <div className="h-12 w-12 bg-gray-100 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="stat-card animate-slide-up group">
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-bold tracking-tight text-gray-900 mt-1">{value}</p>
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <div className={cn('p-3 rounded-xl transition-transform duration-300 group-hover:scale-110', color)}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}