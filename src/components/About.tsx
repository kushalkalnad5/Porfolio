import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { AboutComposition } from './SpecimenArtwork';

export function About() {
  const shouldReduceMotion = useReducedMotion();
  const { about } = PORTFOLIO_PROFILE;

  return (
    <section id="about" className="border-b border-[#DAD9D4] bg-[#F5F4F0] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left: Editorial Copy & Discipline Highlights */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#6E6D68]">
                {about.sectionLabel}
              </p>
              <h2 className="mt-3 font-editorial text-4xl leading-[1.04] tracking-tight text-[#171717] sm:text-5xl lg:text-6xl">
                {about.heading}
              </h2>

              <p className="mt-8 font-editorial text-2xl leading-[1.35] text-[#171717] sm:text-3xl">
                “{about.intro}”
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#6E6D68]">
                {about.description}
              </p>
            </div>

            {/* Clean Typographic Highlight Index (no pills) */}
            <div className="mt-12 border-t border-[#DAD9D4] pt-8">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#6E6D68]">
                CORE PRACTICE AREAS
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {about.highlights.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-center justify-between border-b border-[#DAD9D4] py-3.5 text-sm font-medium text-[#171717]"
                  >
                    <span>{item}</span>
                    <span className="text-xs tabular-nums text-[#6E6D68]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Editorial Visual Composition */}
          <div className="lg:col-span-5">
            <AboutComposition />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
