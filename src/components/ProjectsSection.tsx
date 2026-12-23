import {useState} from 'react';
import {ArrowUpRight, ChevronDown, Code2} from 'lucide-react';
import type {ProjectItem} from '../data/portfolio';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  matchedIds: Set<string>;
  activeTech: string | null;
  onClearFilter: () => void;
  onOpenProject: (project: ProjectItem) => void;
}

function ProjectImage({project}: {project: ProjectItem}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#161920]">
      {!failed ? (
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top brightness-[0.84] contrast-[1.04] transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#71717A]">
          <Code2 className="h-8 w-8" aria-hidden="true" />
          <span className="font-mono text-xs">{project.title}</span>
        </div>
      )}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121417] via-[#121417]/35 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}

export function ProjectsSection({
  projects,
  matchedIds,
  activeTech,
  onClearFilter,
  onOpenProject,
}: ProjectsSectionProps) {
  const [archiveOpen, setArchiveOpen] = useState(false);

  const featured = projects.filter((p) => !p.archived);
  const archived = projects.filter((p) => p.archived);
  const leadProject = featured[0];
  const secondaryProjects = featured.slice(1);

  const renderTechLine = (project: ProjectItem) => (
    <p className="font-mono text-xs text-[#A1A1AA]">
      {project.techLabels.map((label, idx) => {
        const normalized = label.toLowerCase().replace('/css', '');
        const isHighlighted =
          activeTech !== null &&
          (normalized === activeTech ||
            project.techIds[idx]?.toLowerCase() === activeTech);
        return (
          <span key={label}>
            {idx > 0 && (
              <span className="mx-2 text-[#52525B]" aria-hidden="true">
                ·
              </span>
            )}
            <span className={isHighlighted ? 'font-semibold text-[#FF4D1C]' : ''}>
              {label}
            </span>
          </span>
        );
      })}
    </p>
  );

  const renderStatus = (project: ProjectItem) => (
    <p className="font-mono text-xs text-[#A1A1AA] tabular-nums">
      <span>{project.index}</span>
      <span className="mx-2 text-[#52525B]" aria-hidden="true">
        ·
      </span>
      <span
        className={
          project.status === 'У продакшені' || project.status === 'Готово'
            ? 'text-[#3DD68C]'
            : project.status === 'У розробці'
              ? 'text-[#FBBF24]'
              : 'text-[#A1A1AA]'
        }
      >
        {project.status}
      </span>
    </p>
  );

  return (
    <section id="projects" className="border-t border-[#23262D] py-20 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-[#FF4D1C] tabular-nums">
              03 · Проєкти
            </p>
            <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.01em] text-[#F4F4F5] sm:text-3xl">
              Вибрані роботи
            </h2>
            <p className="mt-3 max-w-[56ch] text-sm leading-[1.65] text-[#A1A1AA]">
              Системні інструменти та вебзастосунки, які я проєктую. Натисніть на проєкт, щоб відкрити архітектуру та приклад запуску.
            </p>
          </div>

          {activeTech && (
            <div className="flex items-center gap-3 self-start sm:self-end">
              <span className="font-mono text-xs text-[#A1A1AA]">
                Активна технологія:{' '}
                <strong className="font-semibold text-[#FF4D1C]">
                  {activeTech}
                </strong>
              </span>
              <button
                type="button"
                onClick={onClearFilter}
                className="font-mono text-xs text-[#E4E4E7] underline underline-offset-4 hover:text-[#FF4D1C]"
              >
                Скинути
              </button>
            </div>
          )}
        </div>

        <div className="mt-12 space-y-6">
          {leadProject && (
            <article
              data-testid={`project-card-${leadProject.id}`}
              className={`group grid grid-cols-1 overflow-hidden rounded-lg border bg-[#121417] transition-all duration-200 lg:grid-cols-12 ${
                activeTech && !matchedIds.has(leadProject.id)
                  ? 'border-[#1B1E24] opacity-35'
                  : activeTech && matchedIds.has(leadProject.id)
                    ? 'border-[#FF4D1C]'
                    : 'border-[#23262D] hover:border-[#3F4451]'
              }`}
            >
              <button
                type="button"
                onClick={() => onOpenProject(leadProject)}
                aria-label={`Відкрити деталі проєкту ${leadProject.title}`}
                className="aspect-[16/10] w-full overflow-hidden border-b border-[#23262D] text-left lg:col-span-7 lg:aspect-auto lg:min-h-[320px] lg:border-r lg:border-b-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF4D1C]"
              >
                <ProjectImage project={leadProject} />
              </button>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  {renderStatus(leadProject)}
                  <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.01em] text-[#F4F4F5]">
                    {leadProject.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-[#B8BDC7]">
                    {leadProject.summary}
                  </p>
                  <p className="mt-3 text-xs leading-[1.6] text-[#71717A]">
                    {leadProject.architectureNote}
                  </p>
                  <p className="mt-4 rounded border border-[#23262D] bg-[#0B0C0E] px-3 py-2 font-mono text-xs text-[#D4D4D8]">
                    <span className="text-[#FF4D1C]">$ </span>
                    {leadProject.cliCommand}
                  </p>
                </div>

                <div className="mt-8 space-y-5 border-t border-[#23262D] pt-5">
                  {renderTechLine(leadProject)}
                  <div className="flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onOpenProject(leadProject)}
                      className="inline-flex min-h-[40px] items-center rounded-md bg-[#FF4D1C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#E03D10] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
                    >
                      Детальніше
                    </button>
                    <a
                      href={leadProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-xs font-medium text-[#E4E4E7] transition-colors hover:text-[#FF4D1C] whitespace-nowrap shrink-0"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {secondaryProjects.map((project) => {
              const isDimmed = activeTech !== null && !matchedIds.has(project.id);
              const isHighlighted =
                activeTech !== null && matchedIds.has(project.id);

              return (
                <article
                  key={project.id}
                  data-testid={`project-card-${project.id}`}
                  className={`group flex flex-col overflow-hidden rounded-lg border bg-[#121417] transition-all duration-200 ${
                    isDimmed
                      ? 'border-[#1B1E24] opacity-35'
                      : isHighlighted
                        ? 'border-[#FF4D1C]'
                        : 'border-[#23262D] hover:border-[#3F4451]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    aria-label={`Відкрити деталі проєкту ${project.title}`}
                    className="aspect-[16/9] w-full overflow-hidden border-b border-[#23262D] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF4D1C]"
                  >
                    <ProjectImage project={project} />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      {renderStatus(project)}
                      <h3 className="mt-2.5 font-display text-xl font-medium tracking-[-0.01em] text-[#F4F4F5]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.65] text-[#B8BDC7]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 space-y-4 border-t border-[#23262D] pt-4">
                      {renderTechLine(project)}
                      <div className="flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => onOpenProject(project)}
                          className="inline-flex min-h-[40px] items-center font-mono text-xs font-semibold text-[#FF4D1C] transition-colors hover:text-[#FF6A3D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
                        >
                          Детальніше →
                        </button>
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-xs text-[#A1A1AA] transition-colors hover:text-white whitespace-nowrap shrink-0"
                        >
                          <span>Репозиторій</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {archived.length > 0 && (
          <div className="mt-10 border-t border-[#23262D] pt-6">
            <button
              type="button"
              onClick={() => setArchiveOpen((prev) => !prev)}
              aria-expanded={archiveOpen}
              aria-controls="archive-projects"
              className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left font-mono text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#F4F4F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
            >
              <span>Архів та ранні пет-проєкти ({archived.length})</span>
              <ChevronDown
                className={`h-4 w-4 text-[#FF4D1C] transition-transform duration-200 ${
                  archiveOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {archiveOpen && (
              <div
                id="archive-projects"
                className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2"
              >
                {archived.map((project) => (
                  <article
                    key={project.id}
                    data-testid={`project-card-${project.id}`}
                    className={`group flex flex-col overflow-hidden rounded-lg border bg-[#121417] transition-all duration-200 ${
                      activeTech && !matchedIds.has(project.id)
                        ? 'border-[#1B1E24] opacity-35'
                        : activeTech && matchedIds.has(project.id)
                          ? 'border-[#FF4D1C]'
                          : 'border-[#23262D] hover:border-[#3F4451]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      aria-label={`Відкрити деталі проєкту ${project.title}`}
                      className="aspect-[16/9] w-full overflow-hidden border-b border-[#23262D] text-left"
                    >
                      <ProjectImage project={project} />
                    </button>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        {renderStatus(project)}
                        <h3 className="mt-2 font-display text-lg font-semibold text-[#F4F4F5]">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-[1.65] text-[#A1A1AA]">
                          {project.summary}
                        </p>
                      </div>
                      <div className="mt-5 space-y-4 border-t border-[#23262D] pt-4">
                        {renderTechLine(project)}
                        <div className="flex items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => onOpenProject(project)}
                            className="inline-flex min-h-[40px] items-center font-mono text-xs font-semibold text-[#FF4D1C] transition-colors hover:text-[#FF6A3D] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
                          >
                            Детальніше →
                          </button>
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1 font-mono text-xs text-[#A1A1AA] hover:text-white whitespace-nowrap shrink-0"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
