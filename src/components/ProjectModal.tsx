import {useEffect} from 'react';
import {ArrowUpRight, X} from 'lucide-react';
import type {ProjectItem} from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({project, onClose}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-[#23262D] bg-[#121417]">
        <div className="flex items-center justify-between gap-4 border-b border-[#23262D] px-6 py-4">
          <p className="font-mono text-xs text-[#A1A1AA] tabular-nums">
            {project.index} · {project.status}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрити деталі проєкту"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#23262D] text-[#A1A1AA] transition-colors hover:border-[#3F4451] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="relative aspect-[16/9] overflow-hidden rounded-md border border-[#23262D] bg-[#0B0C0E]">
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top brightness-95"
            />
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-semibold tracking-tight text-[#F4F4F5]"
              >
                {project.title}
              </h3>
              <p className="mt-2 font-mono text-xs text-[#A1A1AA]">
                {project.techLabels.join(' · ')}
              </p>
            </div>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-md bg-[#FF4D1C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#E03D10] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
            >
              <span>Відкрити на GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#23262D] pt-6 md:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs font-medium text-[#71717A]">
                Опис та архітектура
              </h4>
              <p className="mt-2 text-sm leading-[1.7] text-[#D4D4D8]">
                {project.summary}
              </p>
              <p className="mt-3 text-sm leading-[1.7] text-[#A1A1AA]">
                {project.architectureNote}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs font-medium text-[#71717A]">
                Приклад запуску
              </h4>
              <pre className="mt-2 overflow-x-auto rounded-md border border-[#23262D] bg-[#0B0C0E] p-4 font-mono text-xs leading-[1.7] text-[#E4E4E7]">
                <code>
                  <span className="text-[#FF4D1C]">$ </span>
                  {project.cliCommand}
                  {'\n'}
                  {project.cliOutput.join('\n')}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
