import {X} from 'lucide-react';
import {STACK_CATEGORIES} from '../data/portfolio';

interface StackSectionProps {
  selectedTech: string | null;
  hoveredTech: string | null;
  techCounts: Record<string, number>;
  onHoverTech: (techId: string | null) => void;
  onSelectTech: (techId: string | null) => void;
}

export function StackSection({
  selectedTech,
  hoveredTech,
  techCounts,
  onHoverTech,
  onSelectTech,
}: StackSectionProps) {
  const activeTech = selectedTech ?? hoveredTech;

  return (
    <section id="stack" className="border-t border-[#23262D] py-20 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-[#FF4D1C] tabular-nums">
              02 · Стек
            </p>
            <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.01em] text-[#F4F4F5] sm:text-3xl">
              Технології та інструменти
            </h2>
            <p className="mt-3 max-w-[54ch] text-sm leading-[1.65] text-[#A1A1AA]">
              Наведіть або натисніть на технологію, щоб підсвітити проєкти, у яких вона застосована.
            </p>
          </div>

          {selectedTech && (
            <button
              type="button"
              onClick={() => onSelectTech(null)}
              className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-md border border-[#3F4451] bg-[#121417] px-3.5 py-2 font-mono text-xs font-medium text-[#F4F4F5] transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
            >
              <span>Фільтр: {selectedTech}</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {STACK_CATEGORIES.map((category) => (
            <div key={category.id} className="border-t border-[#23262D] pt-5">
              <h3 className="font-mono text-xs font-medium text-[#A1A1AA]">
                {category.title}
              </h3>

              <ul className="mt-4 divide-y divide-[#1B1E24]">
                {category.items.map((tech) => {
                  const count = techCounts[tech.id] ?? 0;
                  const isActive = activeTech === tech.id;
                  const isLocked = selectedTech === tech.id;

                  return (
                    <li key={tech.id}>
                      <button
                        type="button"
                        onMouseEnter={() => onHoverTech(tech.id)}
                        onMouseLeave={() => onHoverTech(null)}
                        onFocus={() => onHoverTech(tech.id)}
                        onBlur={() => onHoverTech(null)}
                        onClick={() =>
                          onSelectTech(isLocked ? null : tech.id)
                        }
                        aria-pressed={isLocked}
                        className={`group flex min-h-[44px] w-full items-center justify-between gap-3 py-2.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C] ${
                          isActive
                            ? 'text-[#FF4D1C]'
                            : 'text-[#E4E4E7] hover:text-white'
                        }`}
                      >
                        <span className="flex items-baseline gap-2.5 min-w-0">
                          <span className="font-mono text-sm font-medium whitespace-nowrap">
                            {tech.label}
                          </span>
                          <span className="truncate text-xs text-[#71717A] group-hover:text-[#A1A1AA]">
                            {tech.role}
                          </span>
                        </span>
                        <span
                          className={`font-mono text-xs tabular-nums shrink-0 ${
                            isActive
                              ? 'text-[#FF4D1C]'
                              : count > 0
                                ? 'text-[#A1A1AA]'
                                : 'text-[#52525B]'
                          }`}
                          aria-label={
                            count > 0
                              ? `${count} ${count === 1 ? 'проєкт' : count < 5 ? 'проєкти' : 'проєктів'}`
                              : 'Немає у вибраних проєктах'
                          }
                        >
                          {count > 0 ? count : '—'}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
