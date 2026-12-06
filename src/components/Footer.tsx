import {PROFILE} from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#23262D] py-8">
      <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
        <p className="font-mono text-xs text-[#71717A] tabular-nums">
          © {year} {PROFILE.name} ({PROFILE.handle}) · Rust та Fullstack
        </p>
        <a
          href="#hero"
          className="font-mono text-xs text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
        >
          Догори ↑
        </a>
      </div>
    </footer>
  );
}
