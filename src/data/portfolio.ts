export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  status: 'У продакшені' | 'У розробці' | 'Готово' | 'Архів';
  summary: string;
  architectureNote: string;
  image: string;
  imageAlt: string;
  repoUrl: string;
  techIds: string[];
  techLabels: string[];
  cliCommand: string;
  cliOutput: string[];
  archived?: boolean;
}

export interface StackCategory {
  id: string;
  title: string;
  items: Array<{
    id: string;
    label: string;
    role: string;
  }>;
}

export interface ContactChannel {
  id: 'telegram' | 'github' | 'email';
  label: string;
  value: string;
  href: string;
  external: boolean;
}

export const PROFILE = {
  handle: 'tyffan1',
  name: 'Семен',
  location: 'Київ',
  photo: 'img/my-photo.png',
  headline: 'Семен — системні утиліти на Rust та швидкий веб',
  kicker: 'Системна розробка та Fullstack · Київ',
  lead: 'Проєктую локальні інструменти без телеметрії та сучасні вебінтерфейси. Поєдную низькорівневу оптимізацію з чистою архітектурою.',
  principles: [
    {index: '01', label: 'Фокус', value: 'Rust, системні утиліти, веб'},
    {index: '02', label: 'Зберігання', value: 'Local-first · SQLite · 0 телеметрії'},
    {index: '03', label: 'Роботи', value: 'Lumen, Disk Map, Kore, DevBoard, StudioFlow'},
    {index: '04', label: 'Співпраця', value: 'Київ · Відкритий до проєктів'},
  ],
  aboutParagraphs: [
    'Я Семен — розробник, який однаково цінує низькорівневу оптимізацію та виважений інтерфейс. Основний фокус — системні утиліти на Rust і fullstack-веб на базі TypeScript, React та Node.js.',
    'Вірю у софт без прихованої телеметрії, з локальним зберіганням даних і чесною швидкодією. Кожен мій інструмент на Rust створений для щоденної роботи без зайвих хмарних залежностей.',
  ],
  currentFocus:
    'Системні трекери продуктивності, швидка візуалізація файлових дерев та експериментальний браузерний рушій.',
  architectureNotes: [
    {key: 'Телеметрія', value: '0% — вимкнено за замовчуванням'},
    {key: 'Сховище', value: 'Локальний SQLite без хмарних брокерів'},
    {key: 'Підхід', value: 'Модульна асинхронна архітектура'},
    {key: 'Спеціалізація', value: 'Системний код і вебплатформи'},
  ],
} as const;

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      {id: 'react', label: 'React', role: 'Компонентні інтерфейси'},
      {id: 'vue', label: 'Vue', role: 'Реактивні SPA'},
      {id: 'typescript', label: 'TypeScript', role: 'Типізація та надійність'},
      {id: 'html', label: 'HTML/CSS', role: 'Семантика та сітки'},
      {id: 'nextjs', label: 'Next.js', role: 'SSR та роутинг'},
      {id: 'tailwind', label: 'Tailwind', role: 'Системи дизайну'},
    ],
  },
  {
    id: 'backend',
    title: 'Backend та системи',
    items: [
      {id: 'rust', label: 'Rust', role: 'Системні утиліти та рушії'},
      {id: 'node', label: 'Node.js', role: 'Серверні сервіси'},
      {id: 'python', label: 'Python', role: 'Автоматизація та бекенд'},
      {id: 'postgresql', label: 'PostgreSQL', role: 'Реляційні сховища'},
      {id: 'sqlite', label: 'SQLite', role: 'Локальні бази даних'},
      {id: 'redis', label: 'Redis', role: 'Кеш і черги'},
    ],
  },
  {
    id: 'tools',
    title: 'Інструменти',
    items: [
      {id: 'docker', label: 'Docker', role: 'Контейнеризація'},
      {id: 'git', label: 'Git', role: 'Контроль версій'},
      {id: 'wgsl', label: 'WGSL', role: 'WebGPU шейдери'},
      {id: 'shell', label: 'Shell', role: 'Системні скрипти'},
      {id: 'graphql', label: 'GraphQL', role: 'Схеми запитів'},
      {id: 'aws', label: 'AWS', role: 'Хмарна інфраструктура'},
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'lumen',
    index: '01',
    title: 'Lumen',
    status: 'У продакшені',
    summary:
      'Трекер часу в додатках — збирає статистику локально в SQLite та показує зведення у компактному попапі. Без хмари й телеметрії.',
    architectureNote:
      'Демон на Rust відстежує активні вікна ОС з мінімальним навантаженням на CPU, записуючи сесії напряму у локальний файл SQLite.',
    image: 'img/lumen.avif',
    imageAlt: 'Інтерфейс трекера часу Lumen зі списком активних додатків',
    repoUrl: 'https://github.com/tyffan1/lumen',
    techIds: ['rust', 'shell', 'sqlite'],
    techLabels: ['Rust', 'Shell', 'SQLite'],
    cliCommand: 'lumen --today',
    cliOutput: [
      'VS Code    4h 12m  (68%)',
      'Terminal   1h 08m  (18%)',
      'Firefox    0h 52m  (14%)',
      'Збережено локально — SQLite, без хмари',
    ],
  },
  {
    id: 'disk-map',
    index: '02',
    title: 'Disk Map',
    status: 'У продакшені',
    summary:
      'Інтерактивна мапа диска з фільтрацією та миттєвим аналізом структури каталогів. Написана на Rust для максимальної швидкості.',
    architectureNote:
      'Паралельний обхід файлової системи без блокувань та миттєва агрегація розмірів директорій для швидкого пошуку зайвих файлів.',
    image: 'img/disk-map.avif',
    imageAlt: 'Вікно аналізатора диска Disk Map із розподілом каталогів',
    repoUrl: 'https://github.com/tyffan1/disk-map',
    techIds: ['rust'],
    techLabels: ['Rust'],
    cliCommand: 'disk-map ~/Projects --depth 3',
    cliOutput: [
      '/Projects       42.8 GB',
      '├─ target/      18.2 GB',
      '├─ node_modules  9.4 GB',
      'Сканування завершено за 0.42s',
    ],
  },
  {
    id: 'kore',
    index: '03',
    title: 'Kore',
    status: 'У розробці',
    summary:
      'Експериментальний браузер, натхненний Firefox. Власний рушій рендерингу на Rust і WGSL-шейдерах.',
    architectureNote:
      'Дослідження сучасного GPU-рендерингу сторінок через WebGPU/WGSL, обробки вкладок і легкої навігації без важких монолітів.',
    image: 'img/kore.avif',
    imageAlt: 'Вікно експериментального браузера Kore на рушії Rust і WGSL',
    repoUrl: 'https://github.com/tyffan1/kore',
    techIds: ['rust', 'javascript', 'html', 'wgsl', 'python'],
    techLabels: ['Rust', 'JavaScript', 'WGSL', 'Python'],
    cliCommand: 'cargo run --release',
    cliOutput: [
      'Compiling kore v0.1.0',
      'WGSL shaders: OK | tabs: OK | nav: OK',
      'Вікно браузера запущено',
    ],
  },
  {
    id: 'devboard',
    index: '04',
    title: 'DevBoard',
    status: 'Готово',
    summary:
      'Платформа управління проєктами й задачами для команд: Kanban-дошки, календар дедлайнів, облік учасників, журнал активності та аналітика в інтерактивному дашборді.',
    architectureNote:
      'Інтерфейс на React 19 і TypeScript із локальним сховищем localStorage: сервісний шар аналітики, перемикання світлої й темної теми та експорт задач у CSV.',
    image: 'img/devboard.avif',
    imageAlt: 'Дашборд DevBoard з оглядом робочого простору, графіком продуктивності та дедлайнами',
    repoUrl: 'https://github.com/tyffan1/devboard',
    techIds: ['react', 'typescript', 'tailwind', 'node'],
    techLabels: ['React', 'TypeScript', 'Tailwind', 'Node.js'],
    cliCommand: 'npm run dev',
    cliOutput: [
      'VITE v8.3.0  ready in 412 ms',
      '➜  Local:   http://localhost:3000/',
      '➜  build:   dist/ (GitHub Pages)',
    ],
  },
  {
    id: 'studioflow',
    index: '05',
    title: 'StudioFlow',
    status: 'Готово',
    summary:
      'Система онлайн-запису та управління клієнтами для студій послуг: клієнтський сайт із бронюванням, розклад майстрів, каталог послуг і адмін-панель з аналітикою.',
    architectureNote:
      'Клієнтська й адмінська частини на React 19 і TypeScript з локальним сховищем даних, перевіркою доступності слотів та експортом записів у CSV.',
    image: 'img/studioflow.avif',
    imageAlt: 'Головна сторінка StudioFlow із онлайн-записом до майстрів студії',
    repoUrl: 'https://github.com/tyffan1/studioflow',
    techIds: ['react', 'typescript', 'tailwind', 'node'],
    techLabels: ['React', 'TypeScript', 'Tailwind', 'Node.js'],
    cliCommand: 'npm run dev',
    cliOutput: [
      'VITE v8.3.0  ready in 398 ms',
      '➜  Local:   http://localhost:3000/',
      '➜  client:  /  ·  admin: /?mode=admin',
    ],
  },
  {
    id: 'flowers-website',
    index: '06',
    title: 'Flowers Website',
    status: 'Архів',
    summary:
      'Навчальний вебмагазин квітів з оформленням замовлень та оплатою. Залишений як приклад раннього етапу у веброзробці.',
    architectureNote:
      'Класичний бекенд на Python із базою SQLite та клієнтською логікою на JavaScript.',
    image: 'img/flowers-website.avif',
    imageAlt: 'Інтерфейс вебмагазину Flowers Website',
    repoUrl: 'https://github.com/tyffan1/flowers_website',
    techIds: ['python', 'javascript', 'sqlite', 'html'],
    techLabels: ['Python', 'JavaScript', 'SQLite', 'HTML/CSS'],
    cliCommand: 'python app.py',
    cliOutput: [
      'SQLite database initialized',
      'Serving storefront on localhost:5000',
    ],
    archived: true,
  },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'telegram',
    label: 'Telegram',
    value: '@tyffan1',
    href: 'https://t.me/tyffan1',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/tyffan1',
    href: 'https://github.com/tyffan1',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    value: 'myworkmail2039@gmail.com',
    href: 'mailto:myworkmail2039@gmail.com',
    external: false,
  },
];
