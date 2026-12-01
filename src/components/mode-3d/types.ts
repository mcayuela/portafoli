export type CameraFocus = 'overview' | 'monitor' | 'server' | 'printer';

export type MonitorWindowId =
  | 'about'
  | 'projects'
  | 'experience'
  | 'resources'
  | 'terminal'
  | 'contact';

export interface CameraPreset {
  id: CameraFocus;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

export const CAMERA_PRESETS: Record<CameraFocus, CameraPreset> = {
  overview: {
    id: 'overview',
    label: 'Vista General',
    position: [0.35, 2.05, 3.85],
    target: [0, 1.05, -0.1]
  },
  monitor: {
    id: 'monitor',
    label: 'Monitor',
    // Centered and perpendicular to the panoramic screen at [0, 1.26, -0.18]
    position: [0, 1.26, 1.22],
    target: [0, 1.26, -0.18]
  },
  server: {
    id: 'server',
    label: 'Homelab',
    position: [-0.42, 1.38, 1.32],
    target: [-1.18, 0.98, -0.08]
  },
  printer: {
    id: 'printer',
    label: 'Contacte',
    position: [0.46, 1.34, 1.36],
    target: [1.14, 0.89, 0.04]
  }
};

export interface MonitorAppMeta {
  id: MonitorWindowId;
  title: string;
  shortLabel: string;
  icon: string;
}

export const MONITOR_APPS: MonitorAppMeta[] = [
  { id: 'about', title: 'Sobre mi', shortLabel: 'Sobre mi', icon: '👤' },
  { id: 'projects', title: 'Projectes', shortLabel: 'Projectes', icon: '🧩' },
  { id: 'experience', title: 'Trajectòria', shortLabel: 'Trajectòria', icon: '💼' },
  { id: 'resources', title: 'Recursos (17)', shortLabel: 'Recursos', icon: '📚' },
  { id: 'contact', title: 'Contacte', shortLabel: 'Contacte', icon: '✉️' },
  { id: 'terminal', title: 'Terminal ./MCD.sh', shortLabel: 'Terminal', icon: '>_' }
];
