import {PROFILE} from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="border-t border-[#23262D] py-20 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium text-[#FF4D1C] tabular-nums">
              01 · Про мене
            </p>
            <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.01em] text-[#F4F4F5] sm:text-3xl [text-wrap:balance]">
              Інженерний підхід без зайвого шуму
            </h2>
            <div className="mt-8 rounded-lg border border-[#23262D] bg-[#121417] p-6">
              <p className="font-mono text-xs font-medium text-[#A1A1AA]">
                Зараз у фокусі
              </p>
              <p className="mt-2.5 text-sm leading-[1.65] text-[#F4F4F5]">
                {PROFILE.currentFocus}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-[1.75] text-[#B8BDC7]">
              {PROFILE.aboutParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 border-t border-[#23262D]">
              <h3 className="sr-only">Архітектурні принципи</h3>
              <dl className="divide-y divide-[#23262D]">
                {PROFILE.architectureNotes.map((row) => (
                  <div
                    key={row.key}
                    className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <dt className="font-mono text-xs text-[#71717A] sm:col-span-4">
                      {row.key}
                    </dt>
                    <dd className="text-sm font-medium text-[#E4E4E7] sm:col-span-8">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
