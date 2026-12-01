import { useEffect, useRef, type ComponentRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { CAMERA_PRESETS, type CameraFocus, type CameraPreset } from './types';

interface CameraRigProps {
  focus: CameraFocus;
  onSelectFocus: (focus: CameraFocus) => void;
}

/** Scales camera distance on narrow/portrait viewports so wide objects stay in frame. */
function getResponsivePosition(preset: CameraPreset, aspect: number): [number, number, number] {
  const referenceAspect = preset.id === 'monitor' ? 1.65 : 1.25;
  if (aspect >= referenceAspect) {
    return preset.position;
  }

  const scale = Math.min(3.2, referenceAspect / Math.max(aspect, 0.42));
  const [px, py, pz] = preset.position;
  const [tx, ty, tz] = preset.target;

  return [
    tx + (px - tx) * scale,
    ty + (py - ty) * (preset.id === 'monitor' ? 1 : Math.min(scale, 1.45)),
    tz + (pz - tz) * scale
  ];
}

export function CameraRig({ focus, onSelectFocus }: CameraRigProps) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const { camera, size } = useThree();
  const isFirstMount = useRef(true);

  const aspect = size.width / Math.max(size.height, 1);

  useEffect(() => {
    const preset = CAMERA_PRESETS[focus];
    const targetPos = getResponsivePosition(preset, aspect);
    const controls = controlsRef.current;

    if (isFirstMount.current) {
      isFirstMount.current = false;
      camera.position.set(...targetPos);
      if (controls) {
        controls.target.set(...preset.target);
        controls.update();
      }
      return;
    }

    gsap.killTweensOf(camera.position);
    gsap.to(camera.position, {
      x: targetPos[0],
      y: targetPos[1],
      z: targetPos[2],
      duration: 1.05,
      ease: 'power3.inOut'
    });

    if (controls) {
      gsap.killTweensOf(controls.target);
      gsap.to(controls.target, {
        x: preset.target[0],
        y: preset.target[1],
        z: preset.target[2],
        duration: 1.05,
        ease: 'power3.inOut',
        onUpdate: () => {
          controls.update();
        }
      });
    }
  }, [focus, aspect, camera]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && focus !== 'overview') {
        onSelectFocus('overview');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focus, onSelectFocus]);

  const isMonitorFocused = focus === 'monitor';

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enabled={!isMonitorFocused}
      enableDamping
      dampingFactor={0.06}
      enablePan={false}
      minDistance={1.0}
      maxDistance={11}
      minPolarAngle={0.28}
      maxPolarAngle={Math.PI / 2 - 0.08}
      minAzimuthAngle={-Math.PI / 2.2}
      maxAzimuthAngle={Math.PI / 2.2}
    />
  );
}
