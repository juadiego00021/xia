'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className="flex items-center gap-3">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          className={cn(
            'h-4 w-4 rounded border-gray-300 text-[hsl(var(--primary))] shrink-0',
            'focus:ring-2 focus:ring-[hsl(var(--primary))]/25 focus:ring-offset-0',
            'transition-colors cursor-pointer',
            className
          )}
          {...props}
        />
        {label && (
          <label htmlFor={inputId} className="text-sm text-gray-700 cursor-pointer select-none">
            {label}
          </label>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;