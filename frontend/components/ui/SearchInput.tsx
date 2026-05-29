'use client';

import { forwardRef } from 'react';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  icon?: React.ElementType;
}

const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ icon: Icon = Search, className, placeholder = 'Buscar...', ...props }, ref) => {
    return (
      <div className={cn('relative', className)}>
        <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
        <input
          ref={ref}
          type="text"
          placeholder={placeholder}
          className="input-modern pl-10"
          {...props}
        />
      </div>
    );
  }
);

SearchInput.displayName = 'SearchInput';

export default SearchInput;