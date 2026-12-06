import type {ProjectItem} from '../data/portfolio';

export interface CliLine {
  id: string;
  kind: 'command' | 'info' | 'success' | 'error' | 'link';
  text: string;
  href?: string;
}

export interface CliResult {
  action: 'append' | 'clear' | 'scroll';
  scrollTarget?: 'about' | 'stack' | 'projects';
  lines: CliLine[];
}

export function getMatchingProjectIds(
  projects: ProjectItem[],
  activeTech: string | null,
): Set<string> {
  if (!activeTech) {
    return new Set(projects.map((p) => p.id));
  }
  const normalized = activeTech.trim().toLowerCase();
  return new Set(
    projects
      .filter((p) => p.techIds.some((t) => t.toLowerCase() === normalized))
      .map((p) => p.id),
  );
}

export function getTechProjectCounts(projects: ProjectItem[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const project of projects) {
    for (const tech of project.techIds) {
      const key = tech.toLowerCase();
      counts[key] = (counts[key] ?? 0) + 1;
    }
  }
  return counts;
}

let lineSeq = 0;
function nextId(prefix: string): string {
  lineSeq += 1;
  return `${prefix}-${lineSeq}`;
}

export function executeCliCommand(rawInput: string): CliResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {action: 'append', lines: []};
  }

  const commandLine: CliLine = {
    id: nextId('cmd'),
    kind: 'command',
    text: trimmed,
  };

  const cmd = trimmed.replace(/^\//, '').toLowerCase();

  if (cmd === 'clear' || cmd === 'cls') {
    return {action: 'clear', lines: []};
  }

  if (cmd === 'help' || cmd === '?') {
    return {
      action: 'append',
      lines: [
        commandLine,
        {id: nextId('info'), kind: 'info', text: 'Доступні команди:'},
        {id: nextId('info'), kind: 'info', text: 'telegram  — посилання на Telegram (@tyffan1)'},
        {id: nextId('info'), kind: 'info', text: 'github    — профіль на GitHub'},
        {id: nextId('info'), kind: 'info', text: 'email     — поштова адреса для звʼязку'},
        {id: nextId('info'), kind: 'info', text: 'projects  — перейти до вибраних робіт'},
        {id: nextId('info'), kind: 'info', text: 'clear     — очистити консоль'},
      ],
    };
  }

  if (cmd === 'telegram' || cmd === 'tg' || cmd === 't.me') {
    return {
      action: 'append',
      lines: [
        commandLine,
        {id: nextId('ok'), kind: 'success', text: 'Telegram: @tyffan1'},
        {
          id: nextId('link'),
          kind: 'link',
          text: 'https://t.me/tyffan1',
          href: 'https://t.me/tyffan1',
        },
      ],
    };
  }

  if (cmd === 'github' || cmd === 'gh') {
    return {
      action: 'append',
      lines: [
        commandLine,
        {id: nextId('ok'), kind: 'success', text: 'GitHub: github.com/tyffan1'},
        {
          id: nextId('link'),
          kind: 'link',
          text: 'https://github.com/tyffan1',
          href: 'https://github.com/tyffan1',
        },
      ],
    };
  }

  if (cmd === 'email' || cmd === 'mail') {
    return {
      action: 'append',
      lines: [
        commandLine,
        {id: nextId('ok'), kind: 'success', text: 'Пошта для звʼязку:'},
        {
          id: nextId('link'),
          kind: 'link',
          text: 'mailto:myworkmail2039@gmail.com',
          href: 'mailto:myworkmail2039@gmail.com',
        },
      ],
    };
  }

  if (cmd.includes('@') && cmd.includes('.')) {
    const safeEmail = trimmed.replace(/^mailto:/i, '');
    const subject = encodeURIComponent('Привіт, Семене!');
    const body = encodeURIComponent('Привіт! Пишу з твого сайту.\n\n');
    return {
      action: 'append',
      lines: [
        commandLine,
        {id: nextId('ok'), kind: 'success', text: `Підготовлено лист для ${safeEmail}:`},
        {
          id: nextId('link'),
          kind: 'link',
          text: `Надіслати на ${safeEmail}`,
          href: `mailto:${encodeURIComponent(safeEmail)}?subject=${subject}&body=${body}`,
        },
      ],
    };
  }

  if (cmd === 'about' || cmd === 'stack' || cmd === 'projects') {
    return {
      action: 'scroll',
      scrollTarget: cmd,
      lines: [
        commandLine,
        {id: nextId('ok'), kind: 'success', text: `Перехід до розділу «${cmd}»`},
      ],
    };
  }

  return {
    action: 'append',
    lines: [
      commandLine,
      {
        id: nextId('err'),
        kind: 'error',
        text: `Невідома команда: «${trimmed}». Введіть help для списку команд.`,
      },
    ],
  };
}
