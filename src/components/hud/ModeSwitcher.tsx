import type { PortfolioMode } from '../../data/portfolioData';

interface ModeSwitcherProps {
  mode: PortfolioMode;
  onChange: (mode: PortfolioMode) => void;
}

const MODES: { id: PortfolioMode; label: string }[] = [
  { id: 'experience', label: '3D Experience' },
  { id: 'minimal', label: 'Minimal' }
];

export function ModeSwitcher({ mode, onChange }: ModeSwitcherProps) {
  const themeClass = mode === 'minimal' ? 'is-light' : 'is-dark';

  return (
    <div
      className={`mode-switcher ${themeClass}`}
      role="tablist"
      aria-label="Selector de mode de visualització"
    >
      {MODES.map((item) => {
        const isActive = mode === item.id;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`mode-switcher__btn${isActive ? ' is-active' : ''}`}
            onClick={() => onChange(item.id)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
