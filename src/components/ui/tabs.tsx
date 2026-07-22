import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/utils';

export type TabsAccent = 'emerald' | 'sky' | 'amber' | 'violet';

const ACCENT_ACTIVE: Record<TabsAccent, string> = {
  emerald: 'bg-emerald-600 text-white shadow-sm',
  sky: 'bg-sky-600 text-white shadow-sm',
  amber: 'bg-amber-600 text-white shadow-sm',
  violet: 'bg-violet-600 text-white shadow-sm',
};

interface TabsContextValue {
  value: string;
  setValue: (value: string) => void;
  accent: TabsAccent;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('Tabs components must be used within Tabs');
  return ctx;
}

interface TabsProps {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  accent?: TabsAccent;
  children: ReactNode;
  className?: string;
}

export function Tabs({
  defaultValue = '',
  value: controlledValue,
  onValueChange,
  accent = 'emerald',
  children,
  className,
}: TabsProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internalValue;

  const setValue = (next: string) => {
    if (!isControlled) setInternalValue(next);
    onValueChange?.(next);
  };

  return (
    <TabsContext.Provider value={{ value, setValue, accent }}>
      <div className={cn('space-y-6', className)}>{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'flex flex-wrap gap-1 rounded-xl border border-subtle bg-surface p-1',
        className,
      )}
      role="tablist"
    >
      {children}
    </div>
  );
}

interface TabsTriggerProps {
  value: string;
  children: ReactNode;
  className?: string;
}

export function TabsTrigger({ value, children, className }: TabsTriggerProps) {
  const { value: active, setValue, accent } = useTabsContext();
  const isActive = active === value;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      onClick={() => setValue(value)}
      className={cn(
        'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
        isActive ? ACCENT_ACTIVE[accent] : 'text-secondary hover:text-primary',
        className,
      )}
    >
      {children}
    </button>
  );
}

interface TabsContentProps {
  value: string;
  children: ReactNode;
  className?: string;
}

export function TabsContent({ value, children, className }: TabsContentProps) {
  const { value: active } = useTabsContext();
  if (active !== value) return null;

  return (
    <div role="tabpanel" className={cn('space-y-4', className)}>
      {children}
    </div>
  );
}
