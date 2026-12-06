<div align="center">

<h1>
Персональний сайт-портфоліо у стилі системного інтерфейсу.
</h1>
<img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=000">
<img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff">
<img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=fff">
<img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=fff">

</div>

## Про проєкт

Персональне портфоліо Семена (tyffan1): системні утиліти на Rust, локальні інструменти без телеметрії та сучасний fullstack-веб. Темний інтерфейс, виразна типографіка, міні-CLI та інтерактивна фільтрація стека.

## Технології

- React 19 + TypeScript
- Vite
- Tailwind CSS 4
- `lucide-react` для іконок
- Node.js test runner + `tsx` для тестів бізнес-логіки
- Google Fonts: Unbounded, Manrope, IBM Plex Mono
- Адаптивна верстка та підтримка `prefers-reduced-motion`

## Локальний запуск

```bash
npm install
npm run dev
```

Сайт відкриється на `http://localhost:3000`.

### Збірка та перевірки

```bash
npm run lint    # перевірка типів
npm test        # тести логіки
npm run build   # production-збірка в dist/
npm run preview # перегляд збірки
```

## Структура

```
index.html                    — HTML-обгортка
src/
  App.tsx                     — кореневий компонент і стан
  components/                 — секції та UI-компоненти
  data/portfolio.ts           — профіль, стек, проєкти, контакти
  utils/portfolioLogic.ts     — фільтрація стека та логіка CLI
  utils/portfolioLogic.test.ts — тести
  index.css                   — Tailwind і глобальні стилі
public/img/                   — зображення
.github/workflows/deploy.yml  — деплой на GitHub Pages
```

## Фічі

- Міні-CLI з командами `help`, `telegram`, `github`, `email`, `projects`, `clear` та переходами до секцій `about`, `stack`, `projects`
- Фільтрація проєктів за технологіями при наведенні або виборі стека
- Модальні вікна з деталями проєктів
- Контактні канали з готовими посиланнями
- Адаптивний навбар і підтримка `prefers-reduced-motion`
- Автоматичний деплой на GitHub Pages через GitHub Actions

## Деплой

Кожен пуш у `main` запускає `.github/workflows/deploy.yml`: встановлення залежностей, перевірка типів, тести, збірка та публікація `dist/` на GitHub Pages.

Сайт: [tyffan1.github.io/about-me-website](https://tyffan1.github.io/about-me-website/)
