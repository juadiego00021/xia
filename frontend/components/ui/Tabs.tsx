import { cn } from '@/lib/utils/cn';

interface TabsProps {
  tabs: { key: string; label: string }[];
  activeKey: string;
  onChange: (key: string) => void;
  className?: string;
}

export default function Tabs({ tabs, activeKey, onChange, className }: TabsProps) {
  return (
    <div className={cn('flex gap-1 border-b border-gray-100', className)}>
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={cn(
            'px-4 py-2.5 text-sm font-medium border-b-2 transition-all duration-200',
            activeKey === tab.key
              ? 'border-[hsl(var(--primary))] text-[hsl(var(--primary))]'
              : 'border-transparent text-gray-400 hover:text-gray-600 hover:border-gray-200'
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}