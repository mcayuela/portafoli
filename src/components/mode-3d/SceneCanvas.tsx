import { Suspense, useCallback, useState } from 'react';
import { Environment, Lightformer } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { portfolioData } from '../../data/portfolioData';
import { CameraRig } from './CameraRig';
import { DeskEnvironment } from './DeskEnvironment';
import { CAMERA_PRESETS, type CameraFocus, type MonitorWindowId } from './types';

const QUICK_FOCUS_ORDER: CameraFocus[] = ['overview', 'monitor', 'server', 'printer'];

export function SceneCanvas() {
  const [focus, setFocus] = useState<CameraFocus>('overview');
  const [openWindows, setOpenWindows] = useState<MonitorWindowId[]>(['about']);
  const [activeWindow, setActiveWindow] = useState<MonitorWindowId>('about');
  const [sceneReady, setSceneReady] = useState(false);

  const handleOpenWindow = useCallback((windowId: MonitorWindowId) => {
    setOpenWindows((prev) =>
      prev.includes(windowId)
        ? [...prev.filter((id) => id !== windowId), windowId]
        : [...prev, windowId]
    );
    setActiveWindow(windowId);
  }, []);

  const handleCloseWindow = useCallback((windowId: MonitorWindowId) => {
    setOpenWindows((prev) => {
      const next = prev.filter((id) => id !== windowId);
      setActiveWindow((current) =>
        current === windowId ? next[next.length - 1] ?? 'about' : current
      );
      return next;
    });
  }, []);

  const handleFocusWindow = useCallback((windowId: MonitorWindowId) => {
    setOpenWindows((prev) =>
      prev.includes(windowId)
        ? [...prev.filter((id) => id !== windowId), windowId]
        : [...prev, windowId]
    );
    setActiveWindow(windowId);
  }, []);

  const handleHudFocus = (nextFocus: CameraFocus) => {
    setFocus(nextFocus);
    if (nextFocus === 'server') {
      handleOpenWindow('experience');
    } else if (nextFocus === 'printer') {
      handleOpenWindow('contact');
    }
  };

  return (
    <div className="experience-container">
      {!sceneReady && (
        <div className="scene-loader" role="status" aria-live="polite">
          <div className="scene-loader__spinner" />
          <p>Carregant estudi 3D de {portfolioData.hero.fullName}...</p>
        </div>
      )}

      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: CAMERA_PRESETS.overview.position, fov: 42 }}
        onCreated={() => setSceneReady(true)}
      >
        <color attach="background" args={['#060913']} />
        <fog attach="fog" args={['#060913', 6.5, 16]} />

        <Suspense fallback={null}>
          <Environment resolution={256}>
            <Lightformer
              form="rect"
              intensity={1.6}
              color="#e2e8f0"
              scale={[6, 2, 1]}
              position={[0, 4, 2]}
              rotation={[Math.PI / 2, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.2}
              color="#38bdf8"
              scale={[3, 2, 1]}
              position={[-4, 2, 1]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.1}
              color="#ff6467"
              scale={[3, 2, 1]}
              position={[4, 2, 1]}
              rotation={[0, -Math.PI / 2, 0]}
            />
          </Environment>
        </Suspense>

        <CameraRig focus={focus} onSelectFocus={setFocus} />
        <DeskEnvironment
          focus={focus}
          activeWindow={activeWindow}
          openWindows={openWindows}
          onSelectFocus={setFocus}
          onOpenWindow={handleOpenWindow}
          onCloseWindow={handleCloseWindow}
          onFocusWindow={handleFocusWindow}
        />
      </Canvas>

      {/* Top-Left Identity Badge (hidden while zoomed into an object to avoid overlap) */}
      <div className={`experience-brand-hud${focus !== 'overview' ? ' is-hidden' : ''}`}>
        <p className="experience-hud__brand">{portfolioData.meta.brandHandle}</p>
        <h1 className="experience-hud__title">{portfolioData.hero.fullName}</h1>
        <p className="experience-hud__hint">{portfolioData.hero.headline}</p>
      </div>

      {/* Bottom Minimal Navigation HUD */}
      <nav className="experience-nav-hud" aria-label="Navegació de càmera 3D">
        {QUICK_FOCUS_ORDER.map((presetId) => {
          const preset = CAMERA_PRESETS[presetId];
          const isActive = focus === presetId;
          return (
            <button
              key={presetId}
              type="button"
              className={`experience-nav-hud__btn${isActive ? ' is-active' : ''}`}
              onClick={() => handleHudFocus(presetId)}
            >
              {preset.label}
            </button>
          );
        })}
        {focus !== 'overview' && (
          <button
            type="button"
            className="experience-nav-hud__btn is-back"
            onClick={() => setFocus('overview')}
          >
            Tornar a l&apos;escriptori (Esc)
          </button>
        )}
      </nav>
    </div>
  );
}
