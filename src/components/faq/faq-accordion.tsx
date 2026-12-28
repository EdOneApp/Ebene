"use client";

import { FAQ_THEMES } from "@/lib/faq";

export function FaqAccordion() {
  return (
    <div className="flex flex-col gap-12">
      {FAQ_THEMES.map((bloc) => (
        <div key={bloc.theme}>
          <h2 className="font-mono-plan text-xs uppercase tracking-widest text-laterite">{bloc.theme}</h2>
          <div className="mt-4 divide-y divide-ebene/10 border-t border-ebene/10">
            {bloc.questions.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg marker:content-['']">
                  {item.q}
                  <span className="shrink-0 font-mono-plan text-base text-beton transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 max-w-2xl text-beton">{item.r}</p>
              </details>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
