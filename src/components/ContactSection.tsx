import {useRef, useState, type FormEvent, type KeyboardEvent} from 'react';
import {ArrowUpRight, Check, Copy} from 'lucide-react';
import {CONTACT_CHANNELS} from '../data/portfolio';
import {executeCliCommand, type CliLine} from '../utils/portfolioLogic';

const INITIAL_LINES: CliLine[] = [
  {id: 'init-1', kind: 'command', text: 'help'},
  {id: 'init-2', kind: 'info', text: 'Команди: telegram, github, email, projects, clear'},
];

const QUICK_COMMANDS = ['telegram', 'github', 'email', 'help', 'clear'] as const;

export function ContactSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lines, setLines] = useState<CliLine[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIndex, setHistIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    }
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const nextHistory = [...history.slice(-49), trimmed];
    setHistory(nextHistory);
    setHistIndex(nextHistory.length);

    const result = executeCliCommand(trimmed);
    if (result.action === 'clear') {
      setLines([]);
      return;
    }

    setLines((prev) => [...prev, ...result.lines]);

    if (result.action === 'scroll' && result.scrollTarget) {
      const target = document.getElementById(result.scrollTarget);
      target?.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const current = input;
    setInput('');
    runCommand(current);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = histIndex <= 0 ? 0 : histIndex - 1;
      setHistIndex(nextIdx);
      setInput(history[nextIdx] ?? '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIndex >= history.length - 1) {
        setHistIndex(history.length);
        setInput('');
      } else {
        const nextIdx = histIndex + 1;
        setHistIndex(nextIdx);
        setInput(history[nextIdx] ?? '');
      }
    }
  };

  return (
    <section id="contact" className="border-t border-[#23262D] py-20 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium text-[#FF4D1C] tabular-nums">
              04 · Контакти
            </p>
            <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.01em] text-[#F4F4F5] sm:text-3xl [text-wrap:balance]">
              Звʼязатися напряму
            </h2>
            <p className="mt-3 text-sm leading-[1.7] text-[#A1A1AA]">
              Відкритий до пропозицій щодо системної розробки на Rust та fullstack вебпроєктів.
            </p>

            <div className="mt-8 border-t border-[#23262D]">
              <ul className="divide-y divide-[#23262D]">
                {CONTACT_CHANNELS.map((channel) => {
                  const isCopied = copiedId === channel.id;
                  return (
                    <li
                      key={channel.id}
                      className="flex items-center justify-between gap-4 py-4"
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-xs text-[#71717A]">
                          {channel.label}
                        </p>
                        <a
                          href={channel.href}
                          target={channel.external ? '_blank' : undefined}
                          rel={
                            channel.external ? 'noopener noreferrer' : undefined
                          }
                          className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F4F5] transition-colors hover:text-[#FF4D1C]"
                        >
                          <span className="truncate">{channel.value}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0 text-[#71717A]"
                            aria-hidden="true"
                          />
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(channel.id, channel.value)}
                        aria-label={`Копіювати ${channel.label}`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#23262D] bg-[#121417] px-3 py-1.5 font-mono text-xs text-[#D4D4D8] transition-colors hover:border-[#3F4451] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
                      >
                        {isCopied ? (
                          <>
                            <Check
                              className="h-3.5 w-3.5 text-[#3DD68C]"
                              aria-hidden="true"
                            />
                            <span>Скопійовано</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Копіювати</span>
                          </>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              className="flex h-full flex-col justify-between rounded-lg border border-[#23262D] bg-[#121417]"
              onClick={() => inputRef.current?.focus()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#23262D] px-5 py-3.5">
                <span className="font-mono text-xs text-[#A1A1AA]">
                  Швидка консоль контактів
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {QUICK_COMMANDS.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        runCommand(cmd);
                      }}
                      className="font-mono text-xs text-[#A1A1AA] underline-offset-4 transition-colors hover:text-[#FF4D1C] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
                    >
                      {cmd}
                    </button>
                  ))}
                </div>
              </div>

              <div
                aria-live="polite"
                className="min-h-[190px] max-h-[260px] flex-1 space-y-1.5 overflow-y-auto px-5 py-4 font-mono text-xs leading-[1.7]"
              >
                {lines.length === 0 ? (
                  <p className="text-[#71717A]">
                    Консоль очищено. Введіть команду або оберіть одну з підказок вище.
                  </p>
                ) : (
                  lines.map((line) => (
                    <div key={line.id}>
                      {line.kind === 'command' && (
                        <p className="text-[#F4F4F5]">
                          <span className="text-[#FF4D1C]">$ </span>
                          {line.text}
                        </p>
                      )}
                      {line.kind === 'info' && (
                        <p className="pl-3 text-[#A1A1AA]">{line.text}</p>
                      )}
                      {line.kind === 'success' && (
                        <p className="pl-3 text-[#3DD68C]">{line.text}</p>
                      )}
                      {line.kind === 'error' && (
                        <p className="pl-3 text-[#F87171]">{line.text}</p>
                      )}
                      {line.kind === 'link' && line.href && (
                        <p className="pl-3">
                          <a
                            href={line.href}
                            target={
                              line.href.startsWith('http') ? '_blank' : undefined
                            }
                            rel={
                              line.href.startsWith('http')
                                ? 'noopener noreferrer'
                                : undefined
                            }
                            onClick={(e) => e.stopPropagation()}
                            className="text-[#FF4D1C] underline underline-offset-4 hover:text-[#FF6A3D]"
                          >
                            {line.text}
                          </a>
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 border-t border-[#23262D] px-5 py-3.5"
              >
                <label htmlFor="cli-command-input" className="sr-only">
                  Введіть команду (telegram, github, email, help, clear)
                </label>
                <span className="font-mono text-xs text-[#FF4D1C]" aria-hidden="true">
                  $
                </span>
                <input
                  id="cli-command-input"
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="telegram, github, email або help..."
                  autoComplete="off"
                  spellCheck={false}
                  className="min-h-[36px] flex-1 bg-transparent font-mono text-xs text-[#F4F4F5] placeholder:text-[#52525B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded border border-[#23262D] px-3 py-1.5 font-mono text-xs font-medium text-[#D4D4D8] transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
                >
                  Виконати
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
