import { useEffect, useRef, useState } from 'react';
import { ContactShadows, Html, RoundedBox } from '@react-three/drei';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { MonitorScreen } from './MonitorScreen';
import type { CameraFocus, MonitorWindowId } from './types';

interface DeskEnvironmentProps {
  focus: CameraFocus;
  activeWindow: MonitorWindowId;
  openWindows: MonitorWindowId[];
  onSelectFocus: (focus: CameraFocus) => void;
  onOpenWindow: (windowId: MonitorWindowId) => void;
  onCloseWindow: (windowId: MonitorWindowId) => void;
  onFocusWindow: (windowId: MonitorWindowId) => void;
}

const KEY_ROWS = [0, 1, 2, 3, 4];

export function DeskEnvironment({
  focus,
  activeWindow,
  openWindows,
  onSelectFocus,
  onOpenWindow,
  onCloseWindow,
  onFocusWindow
}: DeskEnvironmentProps) {
  const [hoveredPart, setHoveredPart] = useState<'monitor' | 'server' | 'printer' | null>(null);
  const [printPulse, setPrintPulse] = useState(0);

  const ledRefs = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const ticketRef = useRef<THREE.Mesh>(null);
  const ticketTargetY = useRef(0.16);
  const ticketAnimTimer = useRef(0);

  useEffect(() => {
    document.body.style.cursor = hoveredPart ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hoveredPart]);

  useEffect(() => {
    if (printPulse > 0) {
      ticketAnimTimer.current = 1.2;
    }
  }, [printPulse]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    ledRefs.current.forEach((mat, index) => {
      if (!mat) return;
      const blink = Math.sin(t * (2.6 + index * 0.9) + index * 1.7) * 0.5 + 0.5;
      mat.emissiveIntensity = 0.65 + blink * 1.85;
    });

    if (ticketRef.current) {
      if (ticketAnimTimer.current > 0) {
        ticketAnimTimer.current = Math.max(0, ticketAnimTimer.current - delta);
        const wave = Math.sin((1.2 - ticketAnimTimer.current) * Math.PI * 2.5);
        ticketTargetY.current = 0.19 + Math.max(0, wave) * 0.055;
      } else {
        ticketTargetY.current = hoveredPart === 'printer' ? 0.185 : 0.155;
      }
      ticketRef.current.position.y = THREE.MathUtils.lerp(
        ticketRef.current.position.y,
        ticketTargetY.current,
        1 - Math.exp(-8 * delta)
      );
    }
  });

  const handleMonitorClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelectFocus('monitor');
  };

  const handleServerClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelectFocus('server');
    onOpenWindow('experience');
  };

  const handlePrinterClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setPrintPulse((prev) => prev + 1);
    onSelectFocus('printer');
    onOpenWindow('contact');
  };

  return (
    <group name="desk-environment">
      {/* Studio Lighting: warm key + cool fill + coral ambient accent */}
      <hemisphereLight args={['#a5b4fc', '#0b1020', 0.45]} />
      <directionalLight
        position={[3.6, 5.4, 3.8]}
        intensity={1.55}
        color="#fff1e6"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={0.5}
        shadow-camera-far={16}
        shadow-camera-left={-3.5}
        shadow-camera-right={3.5}
        shadow-camera-top={3.5}
        shadow-camera-bottom={-3.5}
      />
      <pointLight position={[-2.1, 2.0, 1.3]} intensity={2.4} color="#38bdf8" distance={6.5} />
      <pointLight position={[2.0, 1.85, 1.4]} intensity={2.1} color="#ff8a65" distance={6.0} />
      <pointLight position={[0, 1.65, 0.3]} intensity={0.9} color="#64ffda" distance={3.5} />

      {/* Floor & Room Backdrop */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#060913" roughness={0.92} metalness={0.08} />
      </mesh>

      <mesh position={[0, 2.2, -1.35]} receiveShadow>
        <planeGeometry args={[12, 5.2]} />
        <meshStandardMaterial color="#0b1222" roughness={0.88} metalness={0.05} />
      </mesh>

      {/* Acoustic Slat Panel Accent behind Monitor */}
      <group position={[0, 1.5, -1.31]}>
        {Array.from({ length: 15 }).map((_, index) => (
          <mesh key={index} position={[(index - 7) * 0.19, 0, 0]} receiveShadow>
            <boxGeometry args={[0.09, 2.2, 0.04]} />
            <meshStandardMaterial color="#172033" roughness={0.72} metalness={0.12} />
          </mesh>
        ))}
        <mesh position={[0, -0.95, 0.03]}>
          <boxGeometry args={[2.8, 0.025, 0.02]} />
          <meshStandardMaterial
            color="#ff6467"
            emissive="#ff6467"
            emissiveIntensity={1.4}
            roughness={0.3}
          />
        </mesh>
      </group>

      {/* Desk Top & Structural Legs */}
      <RoundedBox args={[3.4, 0.08, 1.48]} radius={0.015} smoothness={3} position={[0, 0.72, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#1c2436" roughness={0.48} metalness={0.18} />
      </RoundedBox>

      {(
        [
          [-1.54, 0.34, -0.6],
          [1.54, 0.34, -0.6],
          [-1.54, 0.34, 0.6],
          [1.54, 0.34, 0.6]
        ] as [number, number, number][]
      ).map((pos, index) => (
        <mesh key={index} position={pos} castShadow receiveShadow>
          <boxGeometry args={[0.075, 0.68, 0.075]} />
          <meshStandardMaterial color="#0d1321" metalness={0.65} roughness={0.32} />
        </mesh>
      ))}

      {/* Desk Crossbar */}
      <mesh position={[0, 0.56, -0.58]} castShadow>
        <boxGeometry args={[3.04, 0.04, 0.04]} />
        <meshStandardMaterial color="#0d1321" metalness={0.65} roughness={0.35} />
      </mesh>

      {/* Large Desk Mat */}
      <RoundedBox args={[1.76, 0.014, 0.78]} radius={0.006} position={[0, 0.767, 0.16]} receiveShadow>
        <meshStandardMaterial color="#0b1120" roughness={0.86} metalness={0.05} />
      </RoundedBox>
      <mesh position={[0, 0.775, 0.545]}>
        <boxGeometry args={[1.74, 0.004, 0.008]} />
        <meshStandardMaterial color="#ff6467" emissive="#ff6467" emissiveIntensity={0.65} />
      </mesh>

      {/* Illuminated Mechanical Keyboard */}
      <group position={[-0.08, 0.785, 0.24]} rotation={[0.06, 0, 0]}>
        <RoundedBox args={[0.68, 0.026, 0.24]} radius={0.006} castShadow receiveShadow>
          <meshStandardMaterial color="#1e293b" metalness={0.55} roughness={0.3} />
        </RoundedBox>
        {/* RGB Underglow */}
        <mesh position={[0, -0.008, 0]}>
          <boxGeometry args={[0.66, 0.008, 0.22]} />
          <meshStandardMaterial color="#ff6467" emissive="#ff6467" emissiveIntensity={1.6} />
        </mesh>
        {/* Keycap Rows */}
        {KEY_ROWS.map((row) => (
          <mesh key={row} position={[0, 0.017, -0.078 + row * 0.039]} castShadow>
            <boxGeometry args={[0.62, 0.014, 0.029]} />
            <meshStandardMaterial
              color={row === 4 ? '#334155' : '#0f172a'}
              roughness={0.45}
              metalness={0.2}
            />
          </mesh>
        ))}
      </group>

      {/* Wireless Mouse */}
      <group position={[0.48, 0.79, 0.25]}>
        <RoundedBox args={[0.095, 0.038, 0.15]} radius={0.016} castShadow>
          <meshStandardMaterial color="#1e293b" roughness={0.35} metalness={0.25} />
        </RoundedBox>
        <mesh position={[0, 0.018, -0.035]}>
          <boxGeometry args={[0.012, 0.01, 0.032]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.2} />
        </mesh>
      </group>

      {/* Coffee Mug + Coaster */}
      <group position={[0.72, 0.77, 0.32]}>
        <mesh position={[0, 0.004, 0]} receiveShadow>
          <cylinderGeometry args={[0.075, 0.075, 0.008, 24]} />
          <meshStandardMaterial color="#1f2937" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.068, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.056, 0.05, 0.12, 24]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.28} metalness={0.05} />
        </mesh>
        {/* Coffee Liquid */}
        <mesh position={[0, 0.118, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.05, 24]} />
          <meshStandardMaterial color="#3e2723" roughness={0.18} metalness={0.05} />
        </mesh>
        {/* Mug Handle */}
        <mesh position={[0.062, 0.068, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
          <torusGeometry args={[0.032, 0.009, 10, 20, Math.PI]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.28} metalness={0.05} />
        </mesh>
      </group>

      {/* Central Panoramic Monitor */}
      <group position={[0, 1.26, -0.22]} name="panoramic-monitor">
        {/* Stand Base & Neck */}
        <RoundedBox args={[0.42, 0.028, 0.26]} radius={0.008} position={[0, -0.486, -0.02]} castShadow receiveShadow>
          <meshStandardMaterial color="#111827" metalness={0.7} roughness={0.3} />
        </RoundedBox>
        <mesh position={[0, -0.26, -0.07]} castShadow>
          <boxGeometry args={[0.085, 0.44, 0.055]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Monitor Chassis & Bezel */}
        <RoundedBox
          args={[1.72, 1.0, 0.06]}
          radius={0.018}
          smoothness={3}
          castShadow
          receiveShadow
          onClick={handleMonitorClick}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoveredPart('monitor');
          }}
          onPointerOut={() => setHoveredPart((prev) => (prev === 'monitor' ? null : prev))}
        >
          <meshStandardMaterial color="#0f172a" metalness={0.55} roughness={0.35} />
        </RoundedBox>

        {/* Bottom Bezel Power LED */}
        <mesh position={[0.72, -0.47, 0.032]}>
          <sphereGeometry args={[0.008, 12, 12]} />
          <meshStandardMaterial color="#64ffda" emissive="#64ffda" emissiveIntensity={1.6} />
        </mesh>

        {/* Screen Panel Backing */}
        <mesh position={[0, 0, 0.032]} onClick={handleMonitorClick}>
          <planeGeometry args={[1.6, 0.9]} />
          <meshStandardMaterial
            color="#06101f"
            emissive="#0b1f3a"
            emissiveIntensity={0.45}
            roughness={0.2}
          />
        </mesh>

        {/* Calibrated Interactive HTML OS (960x540 -> 1.60x0.90 at distanceFactor=2/3) */}
        <Html
          transform
          occlude
          distanceFactor={2 / 3}
          position={[0, 0, 0.038]}
          zIndexRange={[100, 0]}
        >
          <MonitorScreen
            focus={focus}
            activeWindow={activeWindow}
            openWindows={openWindows}
            onFocusMonitor={() => onSelectFocus('monitor')}
            onOpenWindow={onOpenWindow}
            onCloseWindow={onCloseWindow}
            onFocusWindow={onFocusWindow}
          />
        </Html>
      </group>

      {/* Left Mini-Rack Server (Homelab) */}
      <group
        position={[-1.18, 0.76, -0.08]}
        rotation={[0, 0.28, 0]}
        name="homelab-server"
        onClick={handleServerClick}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredPart('server');
        }}
        onPointerOut={() => setHoveredPart((prev) => (prev === 'server' ? null : prev))}
      >
        <RoundedBox args={[0.42, 0.44, 0.44]} radius={0.012} position={[0, 0.22, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#0f172a" metalness={0.68} roughness={0.34} />
        </RoundedBox>

        {/* Rack Slots & Animated LEDs */}
        {[0.1, 0.18, 0.26, 0.34].map((slotY, index) => (
          <group key={index} position={[0, slotY, 0.222]}>
            <mesh>
              <boxGeometry args={[0.35, 0.056, 0.012]} />
              <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
            </mesh>
            <mesh position={[-0.12, 0, 0.009]}>
              <boxGeometry args={[0.04, 0.012, 0.006]} />
              <meshStandardMaterial
                ref={(el) => {
                  ledRefs.current[index] = el;
                }}
                color={index === 0 ? '#64ffda' : index === 1 ? '#38bdf8' : '#ff6467'}
                emissive={index === 0 ? '#64ffda' : index === 1 ? '#38bdf8' : '#ff6467'}
                emissiveIntensity={1.4}
              />
            </mesh>
            <mesh position={[0.06, 0, 0.008]}>
              <boxGeometry args={[0.16, 0.018, 0.004]} />
              <meshStandardMaterial color="#090d16" roughness={0.8} />
            </mesh>
          </group>
        ))}

        {hoveredPart === 'server' && (
          <Html position={[0, 0.54, 0]} center distanceFactor={5}>
            <div className="scene-tooltip">Homelab Rack · Veure Trajectòria</div>
          </Html>
        )}
      </group>

      {/* Right Compact Thermal Printer */}
      <group
        position={[1.14, 0.76, 0.04]}
        rotation={[0, -0.3, 0]}
        name="thermal-printer"
        onClick={handlePrinterClick}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredPart('printer');
        }}
        onPointerOut={() => setHoveredPart((prev) => (prev === 'printer' ? null : prev))}
      >
        {/* Main Printer Body */}
        <RoundedBox args={[0.26, 0.16, 0.28]} radius={0.018} position={[0, 0.08, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#e2e8f0" roughness={0.38} metalness={0.08} />
        </RoundedBox>
        {/* Top Paper Feed Accent */}
        <RoundedBox args={[0.22, 0.03, 0.18]} radius={0.008} position={[0, 0.162, -0.02]} castShadow>
          <meshStandardMaterial color="#cbd5e1" roughness={0.42} metalness={0.08} />
        </RoundedBox>
        {/* Paper Slot */}
        <mesh position={[0, 0.178, 0.02]}>
          <boxGeometry args={[0.15, 0.008, 0.02]} />
          <meshStandardMaterial color="#0f172a" roughness={0.9} />
        </mesh>
        {/* Status LED */}
        <mesh position={[0.09, 0.145, 0.12]}>
          <sphereGeometry args={[0.009, 12, 12]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.6} />
        </mesh>
        {/* Animated Paper Receipt */}
        <mesh ref={ticketRef} position={[0, 0.155, 0.022]} rotation={[-0.18, 0, 0]} castShadow>
          <boxGeometry args={[0.125, 0.14, 0.004]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.75} metalness={0.02} />
        </mesh>

        {hoveredPart === 'printer' && (
          <Html position={[0, 0.31, 0]} center distanceFactor={5}>
            <div className="scene-tooltip">Impressora Tèrmica · Obrir Contacte</div>
          </Html>
        )}
      </group>

      <ContactShadows position={[0, 0, 0]} opacity={0.5} scale={11} blur={2.3} far={4} />
    </group>
  );
}
