import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type SyntheticEvent
} from 'react';
import { portfolioData } from '../../data/portfolioData';
import { MONITOR_APPS, type CameraFocus, type MonitorWindowId } from './types';

interface MonitorScreenProps {
  focus: CameraFocus;
  activeWindow: MonitorWindowId;
  openWindows: MonitorWindowId[];
  onFocusMonitor: () => void;
  onOpenWindow: (windowId: MonitorWindowId) => void;
  onCloseWindow: (windowId: MonitorWindowId) => void;
  onFocusWindow: (windowId: MonitorWindowId) => void;
}

interface WindowRect {
  x: number;
  y: number;
  maximized: boolean;
}

interface TerminalEntry {
  id: number;
  command?: string;
  lines: string[];
}

const INITIAL_RECTS: Record<MonitorWindowId, WindowRect> = {
  about: { x: 132, y: 20, maximized: false },
  projects: { x: 164, y: 36, maximized: false },
  experience: { x: 148, y: 28, maximized: false },
  resources: { x: 136, y: 22, maximized: false },
  contact: { x: 176, y: 40, maximized: false },
  terminal: { x: 158, y: 32, maximized: false }
};

function stopCanvasPropagation(event: SyntheticEvent) {
  event.stopPropagation();
}

export function MonitorScreen({
  focus,
  activeWindow,
  openWindows,
  onFocusMonitor,
  onOpenWindow,
  onCloseWindow,
  onFocusWindow
}: MonitorScreenProps) {
  const [clock, setClock] = useState(() =>
    new Date().toLocaleTimeString('ca-ES', { hour12: false })
  );
  const [rects, setRects] = useState<Record<MonitorWindowId, WindowRect>>(INITIAL_RECTS);
  const [resourceQuery, setResourceQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact form state
  const [formState, setFormState] = useState({ nom: '', correu: '', missatge: '' });
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  // Terminal state
  const [terminalInput, setTerminalInput] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [terminalEntries, setTerminalEntries] = useState<TerminalEntry[]>([
    {
      id: 1,
      lines: [
        `${portfolioData.meta.brandHandle} — MCD_OS Terminal`,
        `Benvingut, ${portfolioData.hero.fullName}. Escriu "help" per veure les comandes disponibles.`
      ]
    }
  ]);
  const terminalOutputRef = useRef<HTMLDivElement>(null);

  // Window drag state
  const dragRef = useRef<{
    id: MonitorWindowId;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClock(new Date().toLocaleTimeString('ca-ES', { hour12: false }));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (terminalOutputRef.current) {
      terminalOutputRef.current.scrollTop = terminalOutputRef.current.scrollHeight;
    }
  }, [terminalEntries]);

  const filteredResources = useMemo(() => {
    const query = resourceQuery.trim().toLowerCase();
    if (!query) return portfolioData.resources.items;
    return portfolioData.resources.items.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
    );
  }, [resourceQuery]);

  const handleDesktopInteraction = (event: SyntheticEvent) => {
    event.stopPropagation();
    if (focus !== 'monitor') {
      onFocusMonitor();
    }
  };

  const handleStartDrag = (id: MonitorWindowId, event: ReactPointerEvent<HTMLDivElement>) => {
    event.stopPropagation();
    onFocusWindow(id);
    if (rects[id].maximized) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      id,
      startX: event.clientX,
      startY: event.clientY,
      originX: rects[id].x,
      originY: rects[id].y
    };
  };

  const handleDragMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    event.stopPropagation();
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    setRects((prev) => ({
      ...prev,
      [drag.id]: {
        ...prev[drag.id],
        x: Math.max(96, Math.min(340, drag.originX + dx)),
        y: Math.max(8, Math.min(130, drag.originY + dy))
      }
    }));
  };

  const handleEndDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragRef.current) {
      event.stopPropagation();
      dragRef.current = null;
    }
  };

  const toggleMaximize = (id: MonitorWindowId) => {
    onFocusWindow(id);
    setRects((prev) => ({
      ...prev,
      [id]: { ...prev[id], maximized: !prev[id].maximized }
    }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleContactSubmit = (event: FormEvent) => {
    event.preventDefault();
    event.stopPropagation();
    setFormFeedback(
      `Missatge de ${formState.nom} registrat en mode demo! També em pots escriure a ${portfolioData.contact.email}.`
    );
    setFormState({ nom: '', correu: '', missatge: '' });
  };

  const runTerminalCommand = (rawCommand: string) => {
    const cmd = rawCommand.trim().toLowerCase();
    if (!cmd) return;

    setCommandHistory((prev) => [rawCommand.trim(), ...prev]);
    setHistoryIndex(-1);

    if (cmd === 'clear') {
      setTerminalEntries([]);
      return;
    }

    let lines: string[] = [];
    switch (cmd) {
      case 'help':
        lines = [
          'Comandes disponibles:',
          '  whoami      -> Perfil i marca personal',
          '  skills      -> Tecnologies principals',
          '  projects    -> Llistat de projectes',
          '  experience  -> Experiència laboral i estudis',
          '  contact     -> Correu i xarxes',
          '  clear       -> Netejar la consola'
        ];
        break;
      case 'whoami':
        lines = [
          `${portfolioData.hero.fullName} (${portfolioData.meta.personalBrand})`,
          portfolioData.hero.headline,
          portfolioData.hero.tagline
        ];
        break;
      case 'skills':
        lines = [
          'Stack principal:',
          ...portfolioData.skills.primary.map((skill) => `  • ${skill}`)
        ];
        break;
      case 'projects':
        lines = portfolioData.projects.items.map(
          (project) =>
            `  [${project.comingSoon ? 'PROPERAMENT' : project.type}] ${project.title} — ${project.tags.join(', ')}`
        );
        break;
      case 'experience':
        lines = [
          'Experiència:',
          ...portfolioData.experience.items.map(
            (exp) => `  • ${exp.period} | ${exp.role} @ ${exp.company}`
          ),
          'Estudis:',
          ...portfolioData.education.items.map(
            (edu) => `  • ${edu.period} | ${edu.title} (${edu.institution})`
          )
        ];
        break;
      case 'contact':
        lines = [
          `Email: ${portfolioData.contact.email}`,
          `GitHub: ${portfolioData.contact.socials.github.url ?? 'N/A'}`,
          `LinkedIn: ${portfolioData.contact.socials.linkedin.unavailableMessage ?? ''}`
        ];
        break;
      default:
        lines = [`Comanda no reconeguda: "${rawCommand.trim()}". Escriu "help" per veure opcions.`];
    }

    setTerminalEntries((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), command: rawCommand.trim(), lines }
    ]);
  };

  const handleTerminalKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    event.stopPropagation();
    if (event.key === 'Enter') {
      event.preventDefault();
      runTerminalCommand(terminalInput);
      setTerminalInput('');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, commandHistory.length - 1);
      setHistoryIndex(nextIdx);
      setTerminalInput(commandHistory[nextIdx]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setTerminalInput('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setTerminalInput(commandHistory[nextIdx]);
      }
    }
  };

  const renderWindowContent = (id: MonitorWindowId) => {
    switch (id) {
      case 'about':
        return (
          <div className="mcd-window-section">
            <div className="mcd-about-header">
              <img
                src={portfolioData.hero.avatar}
                alt={portfolioData.hero.avatarAlt}
                className="mcd-avatar"
              />
              <div>
                <span className="mcd-badge">{portfolioData.meta.personalBrand}</span>
                <h3>{portfolioData.hero.fullName}</h3>
                <p className="mcd-muted">{portfolioData.hero.headline}</p>
              </div>
            </div>
            {portfolioData.about.paragraphs.map((text, index) => (
              <p key={index} className="mcd-paragraph">
                {text}
              </p>
            ))}
            <h4 className="mcd-subheading">{portfolioData.skills.sectionTitle}</h4>
            <div className="mcd-chip-list">
              {portfolioData.skills.primary.map((skill) => (
                <span key={skill} className="mcd-chip">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="mcd-window-section">
            <p className="mcd-muted">{portfolioData.projects.title} — Selecció actual</p>
            <div className="mcd-card-grid">
              {portfolioData.projects.items.map((project) => (
                <article key={project.id} className="mcd-card">
                  <div className="mcd-card-top">
                    <img src={project.image} alt={project.title} className="mcd-project-thumb" />
                    <span className={`mcd-badge${project.comingSoon ? ' is-warn' : ''}`}>
                      {project.comingSoon ? project.comingSoonLabel ?? 'Proximament' : project.type}
                    </span>
                  </div>
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <div className="mcd-chip-list">
                    {project.tags.map((tag, index) => (
                      <span key={`${project.id}-${index}`} className="mcd-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        );

      case 'experience':
        return (
          <div className="mcd-window-section">
            <h4 className="mcd-subheading">{portfolioData.experience.sectionTitle}</h4>
            <div className="mcd-timeline">
              {portfolioData.experience.items.map((item) => (
                <div key={item.id} className="mcd-timeline-item">
                  <span className="mcd-date">{item.period}</span>
                  <strong>
                    {item.role} · {item.company}
                  </strong>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>

            <h4 className="mcd-subheading">{portfolioData.education.sectionTitle}</h4>
            <div className="mcd-timeline">
              {portfolioData.education.items.map((edu) => (
                <div key={edu.id} className="mcd-timeline-item">
                  <span className="mcd-date">{edu.period}</span>
                  <strong>
                    {edu.title} · {edu.institution}
                  </strong>
                  <p>{edu.description}</p>
                  {edu.modules && (
                    <div className="mcd-chip-list">
                      {edu.modules.map((mod) => (
                        <span key={mod} className="mcd-chip">
                          {mod}
                        </span>
                      ))}
                    </div>
                  )}
                  {edu.note && <p className="mcd-note">{edu.note}</p>}
                </div>
              ))}
            </div>
          </div>
        );

      case 'resources':
        return (
          <div className="mcd-window-section">
            <div className="mcd-search-row">
              <input
                type="search"
                value={resourceQuery}
                onChange={(e) => setResourceQuery(e.target.value)}
                onPointerDown={stopCanvasPropagation}
                placeholder={`Cerca entre els ${portfolioData.resources.items.length} recursos...`}
                className="mcd-input"
              />
              <span className="mcd-muted">{filteredResources.length} resultats</span>
            </div>
            <div className="mcd-resources-grid">
              {filteredResources.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mcd-resource-card"
                  onClick={stopCanvasPropagation}
                >
                  <div className="mcd-resource-head">
                    {item.image ? (
                      <img src={item.image} alt={item.title} className="mcd-resource-logo" />
                    ) : (
                      <span className="mcd-resource-fallback">{item.title.slice(0, 2)}</span>
                    )}
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.shortDescription}</span>
                    </div>
                  </div>
                  <p>{item.description}</p>
                </a>
              ))}
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="mcd-window-section">
            <p className="mcd-paragraph">{portfolioData.contact.subtitle}</p>
            <div className="mcd-contact-box">
              <div>
                <span className="mcd-muted">Correu directe</span>
                <div className="mcd-email-value">{portfolioData.contact.email}</div>
              </div>
              <button
                type="button"
                className="mcd-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  void handleCopyEmail();
                }}
              >
                {copiedEmail ? 'Copiat!' : 'Copiar email'}
              </button>
            </div>

            <div className="mcd-social-row">
              {portfolioData.contact.socials.github.url && (
                <a
                  href={portfolioData.contact.socials.github.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mcd-btn is-secondary"
                  onClick={stopCanvasPropagation}
                >
                  GitHub ↗
                </a>
              )}
              <span className="mcd-muted">
                LinkedIn / CV: {portfolioData.contact.cv.unavailableMessage}
              </span>
            </div>

            <form className="mcd-form" onSubmit={handleContactSubmit}>
              <input
                type="text"
                required
                placeholder="Nom"
                value={formState.nom}
                onChange={(e) => setFormState((s) => ({ ...s, nom: e.target.value }))}
                className="mcd-input"
              />
              <input
                type="email"
                required
                placeholder="Correu electrònic"
                value={formState.correu}
                onChange={(e) => setFormState((s) => ({ ...s, correu: e.target.value }))}
                className="mcd-input"
              />
              <textarea
                rows={3}
                required
                placeholder="Missatge"
                value={formState.missatge}
                onChange={(e) => setFormState((s) => ({ ...s, missatge: e.target.value }))}
                className="mcd-input"
              />
              <button type="submit" className="mcd-btn">
                {portfolioData.contact.submitLabel}
              </button>
              {formFeedback && <p className="mcd-feedback">{formFeedback}</p>}
            </form>
          </div>
        );

      case 'terminal':
        return (
          <div className="mcd-terminal">
            <div ref={terminalOutputRef} className="mcd-terminal-output">
              {terminalEntries.map((entry) => (
                <div key={entry.id} className="mcd-terminal-block">
                  {entry.command && (
                    <div className="mcd-terminal-cmd">
                      <span className="mcd-prompt">marcel@mcd-os:~$</span> {entry.command}
                    </div>
                  )}
                  {entry.lines.map((line, index) => (
                    <div key={index} className="mcd-terminal-line">
                      {line}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="mcd-terminal-input-row">
              <span className="mcd-prompt">marcel@mcd-os:~$</span>
              <input
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                onKeyDown={handleTerminalKeyDown}
                onPointerDown={stopCanvasPropagation}
                placeholder="Escriu una comanda (help)..."
                className="mcd-terminal-input"
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className="mcd-os"
      onPointerDown={handleDesktopInteraction}
      onMouseDown={stopCanvasPropagation}
      onClick={handleDesktopInteraction}
      onWheel={stopCanvasPropagation}
    >
      {/* Top OS Status Bar */}
      <header className="mcd-topbar">
        <div className="mcd-topbar__left">
          <span className="mcd-os-logo">{portfolioData.meta.brandHandle}</span>
          <span className="mcd-os-version">MCD_OS v3.0</span>
        </div>
        <div className="mcd-topbar__right">
          <span className="mcd-status-dot" />
          <span>{portfolioData.meta.personalBrand}</span>
          <span className="mcd-clock">{clock}</span>
        </div>
      </header>

      {/* Desktop Area: App Icons + Open Windows */}
      <div className="mcd-desktop">
        <aside className="mcd-icon-grid" aria-label="Aplicacions d'escriptori">
          {MONITOR_APPS.map((app) => {
            const isOpen = openWindows.includes(app.id);
            return (
              <button
                key={app.id}
                type="button"
                className={`mcd-desktop-icon${activeWindow === app.id && isOpen ? ' is-selected' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onFocusMonitor();
                  onOpenWindow(app.id);
                }}
              >
                <span className="mcd-desktop-icon__glyph">{app.icon}</span>
                <span className="mcd-desktop-icon__label">{app.shortLabel}</span>
              </button>
            );
          })}
        </aside>

        {openWindows.map((windowId, stackIndex) => {
          const meta = MONITOR_APPS.find((app) => app.id === windowId)!;
          const rect = rects[windowId];
          const isFocused = activeWindow === windowId;

          return (
            <section
              key={windowId}
              className={`mcd-window${isFocused ? ' is-focused' : ''}${rect.maximized ? ' is-maximized' : ''}`}
              style={
                rect.maximized
                  ? { zIndex: 20 + stackIndex }
                  : { left: `${rect.x}px`, top: `${rect.y}px`, zIndex: 20 + stackIndex }
              }
              onPointerDown={(e) => {
                e.stopPropagation();
                onFocusWindow(windowId);
              }}
            >
              <div
                className="mcd-window__titlebar"
                onPointerDown={(e) => handleStartDrag(windowId, e)}
                onPointerMove={handleDragMove}
                onPointerUp={handleEndDrag}
              >
                <span className="mcd-window__title">
                  <span>{meta.icon}</span>
                  <span>{meta.title}</span>
                </span>
                <div className="mcd-window__controls">
                  <button
                    type="button"
                    aria-label="Maximitzar finestra"
                    onPointerDown={stopCanvasPropagation}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMaximize(windowId);
                    }}
                  >
                    □
                  </button>
                  <button
                    type="button"
                    aria-label="Tancar finestra"
                    className="is-close"
                    onPointerDown={stopCanvasPropagation}
                    onClick={(e) => {
                      e.stopPropagation();
                      onCloseWindow(windowId);
                    }}
                  >
                    ×
                  </button>
                </div>
              </div>
              <div className="mcd-window__body">{renderWindowContent(windowId)}</div>
            </section>
          );
        })}
      </div>

      {/* Bottom Dock */}
      <footer className="mcd-dock">
        {MONITOR_APPS.map((app) => {
          const isOpen = openWindows.includes(app.id);
          const isActive = activeWindow === app.id && isOpen;
          return (
            <button
              key={app.id}
              type="button"
              className={`mcd-dock__item${isActive ? ' is-active' : ''}${isOpen ? ' is-open' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                onFocusMonitor();
                onOpenWindow(app.id);
              }}
            >
              <span>{app.icon}</span>
              <span>{app.shortLabel}</span>
            </button>
          );
        })}
      </footer>
    </div>
  );
}
