import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { portfolioData } from '../../data/portfolioData';
import { Magnetic } from './Magnetic';
import './MinimalPortfolio.css';

const NAV_ITEMS = [
  { label: 'Sobre mi', target: 'minimal-about' },
  { label: 'Projectes', target: 'minimal-projects' },
  { label: 'Trajectòria', target: 'minimal-trajectory' },
  { label: 'Recursos', target: 'minimal-resources' },
  { label: 'Contacte', target: 'minimal-contact' }
];

export function MinimalPortfolio() {
  const { meta, hero, about, skills, experience, education, projects, resources, contact } =
    portfolioData;

  const rootRef = useRef<HTMLDivElement>(null);
  const [resourceQuery, setResourceQuery] = useState('');
  const [expandedResourceId, setExpandedResourceId] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formState, setFormState] = useState({ nom: '', correu: '', missatge: '' });
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.minimal-hero-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const filteredResources = useMemo(() => {
    const q = resourceQuery.trim().toLowerCase();
    if (!q) return resources.items;
    return resources.items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );
  }, [resourceQuery, resources.items]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleContactSubmit = (event: FormEvent) => {
    event.preventDefault();
    setFormFeedback(
      `Missatge de ${formState.nom} preparat correctament. També em pots escriure directament a ${contact.email}.`
    );
    setFormState({ nom: '', correu: '', missatge: '' });
  };

  return (
    <div ref={rootRef} className="minimal-shell">
      {/* Sticky Minimal Navbar */}
      <header className="minimal-nav">
        <div className="minimal-nav__inner">
          <a
            href="#minimal-top"
            className="minimal-nav__brand"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span>./</span>MCD<span>.sh</span>
          </a>

          <nav className="minimal-nav__links" aria-label="Navegació principal minimalista">
            {NAV_ITEMS.map((item) => (
              <Magnetic key={item.target} strength={0.22}>
                <a
                  href={`#${item.target}`}
                  className="minimal-nav__link"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.target);
                  }}
                >
                  {item.label}
                </a>
              </Magnetic>
            ))}
          </nav>
        </div>
      </header>

      <main id="minimal-top">
        {/* Hero */}
        <section className="minimal-hero">
          <div className="minimal-container">
            <div className="minimal-hero__top">
              <div>
                <div className="minimal-location minimal-hero-reveal">
                  <span className="minimal-location__dot" aria-hidden="true" />
                  <span>Lleida, Catalunya</span>
                </div>
                <h1 className="minimal-hero__headline minimal-hero-reveal">{hero.headline}</h1>
                <p className="minimal-hero__tagline minimal-hero-reveal">{hero.tagline}</p>
              </div>

              <div className="minimal-hero-reveal">
                <Magnetic strength={0.38}>
                  <button
                    type="button"
                    className="minimal-hero__cta"
                    onClick={() => scrollToSection('minimal-contact')}
                  >
                    <span>Parlem</span>
                    <span className="minimal-hero__cta-arrow" aria-hidden="true">
                      ↓
                    </span>
                  </button>
                </Magnetic>
              </div>
            </div>
          </div>

          <div className="minimal-marquee minimal-hero-reveal" aria-label={hero.fullName}>
            <div className="minimal-marquee__track">
              <span className="minimal-marquee__item">
                {hero.fullName}
                <span className="minimal-marquee__dash">—</span>
              </span>
              <span className="minimal-marquee__item" aria-hidden="true">
                {hero.fullName}
                <span className="minimal-marquee__dash">—</span>
              </span>
              <span className="minimal-marquee__item" aria-hidden="true">
                {hero.fullName}
                <span className="minimal-marquee__dash">—</span>
              </span>
              <span className="minimal-marquee__item" aria-hidden="true">
                {hero.fullName}
                <span className="minimal-marquee__dash">—</span>
              </span>
            </div>
          </div>
        </section>

        {/* Sobre mi & Stack tècnic */}
        <section id="minimal-about" className="minimal-section">
          <div className="minimal-container">
            <span className="minimal-section__label">
              {about.sectionNumber} {about.title}
            </span>
            <h2 className="minimal-section__title">{about.subtitle}</h2>

            <div className="minimal-about-grid">
              <div>
                <div className="minimal-about__paragraphs">
                  {about.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="minimal-about__profile">
                  <img
                    src={hero.avatar}
                    alt={hero.avatarAlt}
                    className="minimal-about__avatar"
                  />
                  <div>
                    <p className="minimal-about__brand-title">{hero.fullName}</p>
                    <p className="minimal-about__brand-sub">
                      {meta.personalBrand} · {hero.rolePrefix} &amp; {hero.roleSuffix}
                    </p>
                  </div>
                </div>
              </div>

              <aside className="minimal-skills-box">
                <h3>{skills.sectionTitle}</h3>
                <ul className="minimal-skill-list">
                  {skills.primary.map((skill) => (
                    <li key={skill}>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>

                <h4>Base tècnica</h4>
                <div className="minimal-pill-row">
                  {skills.foundational.map((skill) => (
                    <span key={skill} className="minimal-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Projectes */}
        <section id="minimal-projects" className="minimal-section">
          <div className="minimal-container">
            <span className="minimal-section__label">
              {projects.sectionNumber} Obra seleccionada
            </span>
            <h2 className="minimal-section__title">{projects.title}</h2>

            <div className="minimal-project-list">
              {projects.items.map((project) => (
                <article key={project.id} className="minimal-project-row">
                  <div>
                    <h3 className="minimal-project-row__title">{project.title}</h3>
                    <p className="minimal-project-row__desc">{project.description}</p>
                  </div>

                  <div className="minimal-project-row__meta">
                    <span className="minimal-project-row__type">{project.type}</span>
                    <span className="minimal-project-row__tags">{project.tags.join(' · ')}</span>
                  </div>

                  <div>
                    <span className={`minimal-status-badge${project.comingSoon ? ' is-soon' : ''}`}>
                      {project.comingSoon
                        ? project.comingSoonLabel ?? 'Proximament...'
                        : 'Disponible'}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Trajectòria: Experiència & Estudis */}
        <section id="minimal-trajectory" className="minimal-section">
          <div className="minimal-container">
            <span className="minimal-section__label">04. Trajectòria</span>
            <h2 className="minimal-section__title">Experiència i formació</h2>

            <div className="minimal-trajectory-cols">
              <div>
                <h3 className="minimal-trajectory-heading">{experience.sectionTitle}</h3>
                <div className="minimal-timeline-list">
                  {experience.items.map((item) => (
                    <article key={item.id} className="minimal-timeline-row">
                      <span className="minimal-timeline-row__period">{item.period}</span>
                      <div>
                        <h4 className="minimal-timeline-row__role">{item.role}</h4>
                        <p className="minimal-timeline-row__company">{item.company}</p>
                        <p className="minimal-timeline-row__desc">{item.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="minimal-trajectory-heading">{education.sectionTitle}</h3>
                <div className="minimal-timeline-list">
                  {education.items.map((item) => (
                    <article key={item.id} className="minimal-timeline-row">
                      <span className="minimal-timeline-row__period">{item.period}</span>
                      <div>
                        <h4 className="minimal-timeline-row__role">{item.title}</h4>
                        <p className="minimal-timeline-row__company">{item.institution}</p>
                        <p className="minimal-timeline-row__desc">{item.description}</p>
                        {item.modules && (
                          <div className="minimal-timeline-row__modules">
                            {item.modules.map((mod) => (
                              <span key={mod} className="minimal-pill">
                                {mod}
                              </span>
                            ))}
                          </div>
                        )}
                        {item.note && <p className="minimal-timeline-row__note">{item.note}</p>}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recursos seleccionats (17) */}
        <section id="minimal-resources" className="minimal-section">
          <div className="minimal-container">
            <span className="minimal-section__label">
              05. Biblioteca ({resources.items.length})
            </span>
            <h2 className="minimal-section__title">{resources.title}</h2>

            <div className="minimal-resources-toolbar">
              <p className="minimal-resources-subtitle">{resources.subtitle}</p>
              <div className="minimal-search-box">
                <input
                  type="search"
                  value={resourceQuery}
                  onChange={(e) => setResourceQuery(e.target.value)}
                  placeholder={`Cerca entre els ${resources.items.length} recursos...`}
                  className="minimal-search-input"
                  aria-label="Cercar recursos"
                />
                <span className="minimal-search-count">{filteredResources.length} resultats</span>
              </div>
            </div>

            <div className="minimal-accordion">
              {filteredResources.map((item) => {
                const isExpanded = expandedResourceId === item.id;
                return (
                  <div key={item.id} className="minimal-accordion-item">
                    <button
                      type="button"
                      className="minimal-accordion-trigger"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedResourceId((prev) => (prev === item.id ? null : item.id))
                      }
                    >
                      <span className="minimal-accordion-title">{item.title}</span>
                      <span className="minimal-accordion-short">{item.shortDescription}</span>
                      <span className="minimal-accordion-icon" aria-hidden="true">
                        {isExpanded ? '−' : '+'}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="minimal-accordion-panel">
                        <div className="minimal-accordion-body">
                          {item.image && (
                            <img
                              src={item.image}
                              alt={item.title}
                              className="minimal-accordion-logo"
                            />
                          )}
                          <p className="minimal-accordion-desc">{item.description}</p>
                        </div>
                        <Magnetic strength={0.25}>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noreferrer"
                            className="minimal-external-link"
                          >
                            Visitar recurs ↗
                          </a>
                        </Magnetic>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Dark Contrast Footer / Contact */}
      <footer id="minimal-contact" className="minimal-footer">
        <div className="minimal-container">
          <div className="minimal-footer__top">
            <div>
              <span className="minimal-footer__eyebrow">
                {contact.sectionNumber} {contact.title}
              </span>
              <h2 className="minimal-footer__headline">
                Construïm alguna cosa
                <br />
                eficient junts.
              </h2>
              <p className="minimal-footer__sub">{contact.subtitle}</p>
            </div>

            <Magnetic strength={0.35}>
              <button
                type="button"
                className="minimal-footer__btn is-primary"
                onClick={() => void handleCopyEmail()}
              >
                <span>{copiedEmail ? 'Copiat!' : contact.email}</span>
              </button>
            </Magnetic>
          </div>

          <div className="minimal-footer__actions">
            <Magnetic strength={0.28}>
              <a href={contact.mailto} className="minimal-footer__btn">
                Obrir client de correu ↗
              </a>
            </Magnetic>

            <Magnetic strength={0.28}>
              <button
                type="button"
                className="minimal-footer__btn"
                onClick={() => setIsFormOpen((prev) => !prev)}
                aria-expanded={isFormOpen}
              >
                {isFormOpen ? 'Amagar formulari' : projects.ctaLabel}
              </button>
            </Magnetic>

            {contact.socials.github.available && contact.socials.github.url && (
              <Magnetic strength={0.28}>
                <a
                  href={contact.socials.github.url}
                  target="_blank"
                  rel="noreferrer"
                  className="minimal-footer__btn"
                >
                  {contact.socials.github.label} ↗
                </a>
              </Magnetic>
            )}

            <span
              className="minimal-footer__btn is-disabled"
              title={contact.socials.linkedin.unavailableMessage}
            >
              {contact.socials.linkedin.label} (Properament)
            </span>

            <span className="minimal-footer__btn is-disabled" title={contact.cv.unavailableMessage}>
              {contact.cv.label} (En millora)
            </span>
          </div>

          {isFormOpen && (
            <form className="minimal-contact-form" onSubmit={handleContactSubmit}>
              {contact.formFields.map((field) => {
                const isTextarea = field.type === 'textarea';
                return (
                  <div
                    key={field.id}
                    className={isTextarea ? 'minimal-contact-form__full' : undefined}
                  >
                    <label htmlFor={`minimal-${field.id}`}>{field.label}</label>
                    {isTextarea ? (
                      <textarea
                        id={`minimal-${field.id}`}
                        name={field.name}
                        rows={field.rows ?? 4}
                        required={field.required}
                        value={formState.missatge}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, missatge: e.target.value }))
                        }
                      />
                    ) : (
                      <input
                        id={`minimal-${field.id}`}
                        name={field.name}
                        type={field.type}
                        required={field.required}
                        value={field.name === 'nom' ? formState.nom : formState.correu}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            [field.name]: e.target.value
                          }))
                        }
                      />
                    )}
                  </div>
                );
              })}

              <div className="minimal-contact-form__full">
                <Magnetic strength={0.25}>
                  <button type="submit" className="minimal-footer__btn is-primary">
                    {contact.submitLabel}
                  </button>
                </Magnetic>
              </div>

              {formFeedback && (
                <p className="minimal-contact-feedback minimal-contact-form__full">
                  {formFeedback}
                </p>
              )}
            </form>
          )}

          <div className="minimal-footer__bottom">
            <span>
              &copy; {meta.copyrightYear} {meta.owner} · {meta.personalBrand}
            </span>

            <div className="minimal-footer__socials">
              {contact.socials.github.available && contact.socials.github.url && (
                <a href={contact.socials.github.url} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              )}
              <span className="minimal-footer__unavailable">
                {contact.cv.unavailableMessage}
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
