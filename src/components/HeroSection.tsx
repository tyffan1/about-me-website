import {useState} from 'react';
import {ArrowDownRight, User} from 'lucide-react';
import {PROFILE} from '../data/portfolio';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="hero" className="pt-14 pb-16 lg:pt-20 lg:pb-20">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-[13px] font-medium text-[#A1A1AA]">
                {PROFILE.kicker}
              </p>
              <h1 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.18] tracking-[-0.01em] text-[#F4F4F5] [text-wrap:balance]">
                {PROFILE.name} — системні утиліти на{' '}
                <span className="text-[#FF4D1C]">Rust</span> та швидкий веб
              </h1>
              <p className="mt-6 max-w-[52ch] text-base leading-[1.7] text-[#B8BDC7] sm:text-[17px]">
                {PROFILE.lead}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#FF4D1C] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#E03D10] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
              >
                <span>Дивитися роботи</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#about"
                className="inline-flex min-h-[44px] items-center rounded-md border border-[#23262D] bg-[#121417] px-5 py-3 text-sm font-medium text-[#E4E4E7] transition-colors duration-150 hover:border-[#3F4451] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D1C]"
              >
                Про підхід
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="mx-auto w-full max-w-[400px] overflow-hidden rounded-lg border border-[#23262D] bg-[#121417] lg:ml-auto lg:mr-0">
              <div className="relative aspect-[4/4] w-full bg-[#151821]">
                {!imgError ? (
                  <img
                    src={PROFILE.photo}
                    alt={`${PROFILE.name} — розробник системних інструментів`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top saturate-[0.9] contrast-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-[#71717A]">
                    <User className="h-12 w-12" aria-hidden="true" />
                    <span className="font-mono text-xs">{PROFILE.name}</span>
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121417] via-transparent to-[#121417]/20 opacity-80"
                  aria-hidden="true"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-4 border-t border-[#23262D] px-5 py-3.5 text-xs text-[#A1A1AA]">
                <span className="font-medium text-[#F4F4F5]">
                  {PROFILE.name} · @{PROFILE.handle}
                </span>
                <span className="font-mono">Rust · TypeScript · SQLite</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-1 border-y border-[#23262D] sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.principles.map((item, idx) => (
            <div
              key={item.index}
              className={`py-5 sm:px-5 ${
                idx !== 0 ? 'border-t border-[#23262D] sm:border-t-0 lg:border-l' : 'lg:pl-0'
              } ${idx === 2 ? 'sm:border-t lg:border-t-0' : ''} ${
                idx === 1 || idx === 3 ? 'sm:border-l sm:border-[#23262D]' : ''
              } ${idx === 3 ? 'sm:border-t lg:border-t-0' : ''}`}
            >
              <dt className="font-mono text-xs text-[#71717A] tabular-nums">
                {item.index} · {item.label}
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-[#E4E4E7]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
