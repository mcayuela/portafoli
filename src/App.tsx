import { useEffect, useState } from 'react';
import type { PortfolioMode } from './data/portfolioData';
import { ModeSwitcher } from './components/hud/ModeSwitcher';
import { SceneCanvas } from './components/mode-3d/SceneCanvas';
import { MinimalPortfolio } from './components/mode-minimal/MinimalPortfolio';

export function App() {
  const [mode, setMode] = useState<PortfolioMode>('experience');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleModeChange = (nextMode: PortfolioMode) => {
    if (nextMode === mode) return;
    setIsTransitioning(true);
    window.setTimeout(() => {
      setMode(nextMode);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      setIsTransitioning(false);
    }, 160);
  };

  useEffect(() => {
    document.body.style.backgroundColor = mode === 'minimal' ? '#f4f4f2' : '#060913';
  }, [mode]);

  return (
    <div className="app-shell">
      <ModeSwitcher mode={mode} onChange={handleModeChange} />
      <div className={`mode-stage${isTransitioning ? ' is-transitioning' : ''}`}>
        {mode === 'experience' ? <SceneCanvas /> : <MinimalPortfolio />}
      </div>
    </div>
  );
}

export default App;
