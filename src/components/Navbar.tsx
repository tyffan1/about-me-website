import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {PROFILE} from '../data/portfolio';

const NAV_ITEMS = [
  {href: '#about', label: 'Про мене'},
  {href: '#stack', label: 'Стек'},
  {href: '#projects', label: 'Проєкти'},
  {href: '#contact', label: 'Контакти'},
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#23262D] bg-[#0B0C0E]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-8 px-6">
        <a
          href="#hero"
          className="font-display text-base font-semibold tracking-tight text-[#F4F4F5] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D1C]"
        >
          {PROFILE.handle}
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Основна навігація">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5] hover:underline hover:underline-offset-8 decoration-[#FF4D1C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4D1C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md bg-[#FF4D1C] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#E03D10] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
          >
            Написати
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Закрити меню' : 'Відкрити меню'}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#23262D] text-[#F4F4F5] transition-colors hover:border-[#3F4451] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Мобільна навігація"
          className="md:hidden border-t border-[#23262D] bg-[#0B0C0E] px-6 py-5"
        >
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center text-base font-medium text-[#D4D4D8] hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#FF4D1C] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Написати
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
