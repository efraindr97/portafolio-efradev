import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  CheckCircle2,
  Code2,
  ExternalLink,
  Info,
  Search,
  SearchX,
  Sparkles,
  X,
} from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from '@/data/projects';
import {
  WMBadge,
  WMButton,
  WMCard,
  WMEmptyState,
  WMSkeleton,
} from '@/components/ui/WatermelonPrimitives';
import {
  BorderTrail,
  InView,
  Spotlight,
  Tilt,
} from '@/components/motion/MotionPrimitives';
import { cn } from '@/lib/utils';

type ActiveProjectCategory = 'Todos' | ProjectCategory;

interface ProjectImageProps {
  project: ProjectItem;
  priority?: boolean;
  className?: string;
}

function ProjectImage({ project, priority = false, className }: ProjectImageProps) {
  const [src, setSrc] = useState(project.image);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setSrc(project.image);
    setHasError(false);
    setIsLoaded(false);
  }, [project.image]);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [src]);

  const handleError = () => {
    if (project.fallbackImage && src !== project.fallbackImage) {
      setSrc(project.fallbackImage);
      return;
    }
    setHasError(true);
    setIsLoaded(true);
  };

  return (
    <div
      className={cn(
        'relative aspect-video w-full overflow-hidden bg-subtle',
        className
      )}
    >
      {!isLoaded && !hasError && (
        <WMSkeleton
          variant="rect"
          className="absolute inset-0 z-10 h-full w-full rounded-none"
        />
      )}

      {hasError ? (
        <div
          role="img"
          aria-label={project.imageAlt}
          className="flex h-full w-full flex-col items-center justify-center gap-2 bg-subtle px-6 text-center"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-lg)] border border-border-subtle bg-surface text-brand-electric-text">
            <Code2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="font-mono text-xs uppercase tracking-[var(--tracking-wide)] text-ink-muted">
            {project.category}
          </p>
          <p className="line-clamp-2 text-[var(--text-sm)] font-semibold text-ink">
            {project.title}
          </p>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={project.imageAlt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          onError={handleError}
          className={cn(
            'h-full w-full object-cover object-top transition-[opacity,transform] duration-500 ease-out group-hover/project:scale-[1.03]',
            isLoaded ? 'opacity-100' : 'opacity-0'
          )}
        />
      )}
    </div>
  );
}

function ProjectCardSkeleton() {
  return (
    <WMCard padding="none" className="flex h-full flex-col overflow-hidden">
      <WMSkeleton variant="rect" className="aspect-video h-auto w-full rounded-none" />
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-center justify-between gap-2">
          <WMSkeleton variant="rect" className="h-6 w-24 rounded-full" />
          <WMSkeleton variant="text" className="h-4 w-10" />
        </div>
        <div className="space-y-2">
          <WMSkeleton variant="text" className="h-5 w-3/4" />
          <WMSkeleton variant="text" lines={3} />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <WMSkeleton variant="rect" className="h-6 w-16 rounded-full" />
          <WMSkeleton variant="rect" className="h-6 w-20 rounded-full" />
          <WMSkeleton variant="rect" className="h-6 w-14 rounded-full" />
        </div>
        <div className="mt-auto flex gap-2.5 border-t border-border-subtle pt-4">
          <WMSkeleton variant="rect" className="h-10 flex-1 rounded-[var(--radius-md)]" />
          <WMSkeleton variant="rect" className="h-10 w-24 rounded-[var(--radius-md)]" />
        </div>
      </div>
    </WMCard>
  );
}

export function ProjectsShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] =
    useState<ActiveProjectCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFiltering, setIsFiltering] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filterTimerRef = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const pointerDownOutsideRef = useRef(false);

  useEffect(() => {
    return () => {
      if (filterTimerRef.current !== null) {
        window.clearTimeout(filterTimerRef.current);
      }
    };
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<ActiveProjectCategory, number> = {
      Todos: PROJECTS.length,
      'Astro & Web': 0,
      'React & TypeScript': 0,
      FullStack: 0,
    };

    for (const project of PROJECTS) {
      counts[project.category] += 1;
    }

    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === 'Todos' || project.category === activeCategory;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      return (
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.subtitle.toLowerCase().includes(normalizedQuery) ||
        project.summary.toLowerCase().includes(normalizedQuery) ||
        project.technologies.some((tech) =>
          tech.toLowerCase().includes(normalizedQuery)
        )
      );
    });
  }, [activeCategory, searchQuery]);

  const handleCategorySelect = (category: ActiveProjectCategory) => {
    if (category === activeCategory) return;

    if (filterTimerRef.current !== null) {
      window.clearTimeout(filterTimerRef.current);
    }

    setActiveCategory(category);

    if (prefersReducedMotion) {
      setIsFiltering(false);
      return;
    }

    setIsFiltering(true);
    filterTimerRef.current = window.setTimeout(() => {
      setIsFiltering(false);
      filterTimerRef.current = null;
    }, 160);
  };

  const resetFilters = () => {
    if (filterTimerRef.current !== null) {
      window.clearTimeout(filterTimerRef.current);
    }
    setActiveCategory('Todos');
    setSearchQuery('');
    setIsFiltering(false);
  };

  const openProjectModal = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
  }, []);

  const closeProjectModal = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      setSelectedProject(null);
    }
  }, []);

  // Abre el <dialog> nativo con showModal() cuando hay un proyecto seleccionado
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !selectedProject) return;

    if (!dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    }
  }, [selectedProject]);

  // Fallback de Safari para closedby="any" (cierre al clickar backdrop solo si down y up ocurren fuera)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || typeof HTMLDialogElement === 'undefined') return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const isPointOutsideDialog = (clientX: number, clientY: number) => {
      const rect = dialog.getBoundingClientRect();
      return (
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
      );
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!dialog.open) return;
      pointerDownOutsideRef.current =
        event.target === dialog &&
        isPointOutsideDialog(event.clientX, event.clientY);
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (!dialog.open) return;
      const endedOutside =
        event.target === dialog &&
        isPointOutsideDialog(event.clientX, event.clientY);

      if (pointerDownOutsideRef.current && endedOutside) {
        dialog.close();
      }
      pointerDownOutsideRef.current = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);

    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <InView className="mb-8 space-y-4 sm:mb-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <WMBadge variant="fuchsia" dot>
              Portafolio · {PROJECTS.length} proyectos
            </WMBadge>
            <WMBadge variant="electric" size="sm">
              4 lanzamientos recientes en Netlify
            </WMBadge>
          </div>

          <h2
            id="projects-heading"
            className="text-[var(--text-h2)] font-bold leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-ink"
          >
            Proyectos en{' '}
            <span className="wm-gradient-text">producción</span>
          </h2>

          <p className="max-w-2xl text-[var(--text-body)] text-ink-secondary leading-[var(--leading-normal)]">
            Explora lanzamientos reales por categoría o tecnología. Cada tarjeta abre su demo
            en vivo o una vista detallada con arquitectura y funcionalidades clave.
          </p>
        </InView>

        {/* Controles superiores responsive: filtros + buscador */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filtrar proyectos por categoría"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleCategorySelect(category)}
                  className={cn(
                    'inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[var(--radius-pill)] border px-4 py-2 text-[var(--text-sm)] font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-150 active:scale-[0.98]',
                    isActive
                      ? 'border-transparent bg-brand-fuchsia text-brand-fuchsia-fg shadow-[var(--shadow-glow-fuchsia)]'
                      : 'border-border-subtle bg-surface text-ink-secondary hover:border-border-strong hover:bg-subtle hover:text-ink'
                  )}
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      'inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 font-mono text-[11px] tabular-nums',
                      isActive
                        ? 'border border-current/25 text-current'
                        : 'bg-subtle text-ink-muted'
                    )}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="w-full lg:max-w-xs">
            <label htmlFor="projects-search" className="visually-hidden">
              Buscar proyectos por título, descripción o tecnología
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="projects-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Buscar por nombre o stack..."
                className={cn(
                  'min-h-11 w-full rounded-[var(--radius-md)] border border-border-subtle bg-surface py-2.5 pr-10 pl-10 text-[var(--text-sm)] text-ink',
                  'placeholder:text-ink-muted transition-[border-color,background-color] duration-150',
                  'hover:border-border-strong [&::-webkit-search-cancel-button]:appearance-none'
                )}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute top-1/2 right-1.5 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-ink-muted hover:bg-subtle hover:text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Contador accesible de resultados */}
        <p
          role="status"
          aria-live="polite"
          className="mb-6 font-mono text-xs text-ink-muted"
        >
          {isFiltering
            ? 'Filtrando proyectos...'
            : `Mostrando ${filteredProjects.length} de ${PROJECTS.length} proyectos`}
        </p>

        {/* Grid responsive: 1 col móvil, 2 tablet, 3 desktop */}
        {isFiltering ? (
          <div
            aria-busy="true"
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {Array.from({ length: Math.min(6, Math.max(3, filteredProjects.length)) }).map(
              (_, index) => (
                <ProjectCardSkeleton key={`project-skeleton-${index}`} />
              )
            )}
          </div>
        ) : filteredProjects.length === 0 ? (
          <WMEmptyState
            icon={<SearchX className="h-5 w-5" />}
            title="No se encontraron proyectos"
            description={
              searchQuery
                ? `No hay coincidencias para "${searchQuery}" en ${activeCategory === 'Todos' ? 'ninguna categoría' : activeCategory}.`
                : 'Prueba a seleccionar otra categoría para ver todos los lanzamientos disponibles.'
            }
            action={
              <WMButton variant="secondary" onClick={resetFilters}>
                Restablecer filtros
              </WMButton>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <Tilt
                key={project.id}
                rotationFactor={5}
                className="scroll-reveal h-full"
              >
                <WMCard
                  as="article"
                  padding="none"
                  interactive
                  className="group/project relative flex h-full flex-col overflow-hidden"
                >
                  {project.featured && (
                    <BorderTrail tone="dual" size={84} duration={7} />
                  )}
                  <Spotlight
                    tone={project.featured ? 'dual' : 'electric'}
                    size={280}
                  />

                  <div className="relative">
                    <ProjectImage project={project} priority={index < 3} />

                    {project.isNew && (
                      <div className="absolute top-3 left-3 z-20">
                        <WMBadge
                          variant="fuchsia"
                          size="sm"
                          dot
                          className="backdrop-blur-md"
                        >
                          Nuevo
                        </WMBadge>
                      </div>
                    )}
                  </div>

                  <div className="relative z-10 flex flex-1 flex-col p-5">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <WMBadge variant="electric" size="sm">
                        {project.category}
                      </WMBadge>
                      <span className="font-mono text-xs tabular-nums text-ink-muted">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold leading-snug tracking-[var(--tracking-tight)] text-ink">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-brand-fuchsia-text">
                      {project.subtitle}
                    </p>
                    <p className="mt-2.5 line-clamp-3 text-[var(--text-sm)] leading-relaxed text-ink-secondary">
                      {project.summary}
                    </p>

                    <ul
                      aria-label={`Tecnologías de ${project.title}`}
                      className="mt-4 flex flex-wrap gap-1.5"
                    >
                      {project.technologies.slice(0, 4).map((tech) => (
                        <li key={tech}>
                          <WMBadge variant="neutral" size="sm">
                            {tech}
                          </WMBadge>
                        </li>
                      ))}
                      {project.technologies.length > 4 && (
                        <li>
                          <WMBadge variant="neutral" size="sm">
                            +{project.technologies.length - 4}
                          </WMBadge>
                        </li>
                      )}
                    </ul>

                    <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">
                      <div className="flex w-full items-center gap-2.5 border-t border-border-subtle pt-4">
                        <WMButton
                          as="a"
                          variant="primary"
                          size="sm"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Abrir demo de ${project.title} (se abre en una nueva pestaña)`}
                          className="flex-1"
                        >
                          <span>Ver Demo</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </WMButton>

                        <WMButton
                          variant="secondary"
                          size="sm"
                          onClick={() => openProjectModal(project)}
                          aria-label={`Ver detalles de ${project.title}`}
                        >
                          <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Detalles</span>
                        </WMButton>
                      </div>
                    </div>
                  </div>
                </WMCard>
              </Tilt>
            ))}
          </div>
        )}
      </div>

      {/* Modal nativo <dialog> — Modern Web Guidance compliant */}
      <dialog
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        className="m-auto w-[min(92vw,48rem)] overflow-hidden text-left"
        {...({ closedby: 'any' } as Record<string, string>)}
        onClose={() => setSelectedProject(null)}
      >
        {selectedProject && (
          <div className="flex max-h-[min(88dvh,46rem)] flex-col overflow-y-auto">
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-border-subtle bg-elevated/95 px-5 py-4 backdrop-blur-md sm:px-6">
              <div className="flex flex-wrap items-center gap-2">
                {selectedProject.isNew && (
                  <WMBadge variant="fuchsia" size="sm" dot>
                    Nuevo
                  </WMBadge>
                )}
                <WMBadge variant="electric" size="sm">
                  {selectedProject.category}
                </WMBadge>
                <span className="font-mono text-xs tabular-nums text-ink-muted">
                  {selectedProject.year}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                autoFocus
                onClick={closeProjectModal}
                aria-label="Cerrar detalles del proyecto"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-md)] border border-border-subtle bg-surface text-ink transition-colors hover:border-border-strong hover:bg-subtle"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-6 p-5 sm:p-6">
              <ProjectImage
                project={selectedProject}
                priority
                className="rounded-[var(--radius-lg)] border border-border-subtle"
              />

              <div className="space-y-2">
                <h1
                  id="project-dialog-title"
                  className="text-[var(--text-h3)] font-bold leading-[var(--leading-snug)] tracking-[var(--tracking-tight)] text-ink"
                >
                  {selectedProject.title}
                </h1>
                <p className="text-[var(--text-sm)] font-semibold text-brand-fuchsia-text">
                  {selectedProject.subtitle}
                </p>
                <p className="pt-1 text-[var(--text-body)] leading-[var(--leading-normal)] text-ink-secondary">
                  {selectedProject.summary}
                </p>
              </div>

              <div className="space-y-3 border-t border-border-subtle pt-5">
                <h2 className="flex items-center gap-2 text-[var(--text-sm)] font-bold uppercase tracking-[var(--tracking-wide)] text-ink">
                  <Sparkles
                    className="h-4 w-4 text-brand-electric-text"
                    aria-hidden="true"
                  />
                  Aspectos destacados
                </h2>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-[var(--text-sm)] leading-relaxed text-ink-secondary"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-fuchsia-text"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 border-t border-border-subtle pt-5">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[var(--tracking-wide)] text-ink-muted">
                  Stack utilizado
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <li key={tech}>
                      <WMBadge variant="neutral" size="md">
                        {tech}
                      </WMBadge>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border-subtle pt-5">
                <WMButton variant="secondary" onClick={closeProjectModal}>
                  Cerrar
                </WMButton>
                <WMButton
                  as="a"
                  variant="primary"
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir demo de ${selectedProject.title} (se abre en una nueva pestaña)`}
                >
                  <span>Ver Demo en vivo</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </WMButton>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

export default ProjectsShowcase;
