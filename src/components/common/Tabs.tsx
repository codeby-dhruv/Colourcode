import { clsx } from 'clsx';

interface TabsProps {
  tabs: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
}

export function Tabs({ tabs, active, onChange }: TabsProps) {
  return (
    <div className="flex gap-1 rounded-xl bg-white/5 p-1">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={clsx(
            'flex-1 rounded-lg px-3 py-2 text-sm font-medium transition',
            active === tab.id
              ? 'bg-accent/20 text-accent-light shadow-glowSm'
              : 'text-slate-400 hover:text-white'
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

interface FilterPillsProps {
  options: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
}

export function FilterPills({ options, active, onChange }: FilterPillsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt.id}
          onClick={() => onChange(opt.id)}
          className={clsx(
            'rounded-full px-4 py-1.5 text-sm font-medium transition',
            active === opt.id
              ? 'bg-accent text-white shadow-glowSm'
              : 'glass text-slate-400 hover:text-white'
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
