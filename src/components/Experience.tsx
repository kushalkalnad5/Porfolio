import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

export function Experience() {
  const shouldReduceMotion = useReducedMotion();
  const { experience } = PORTFOLIO_PROFILE;

  return (
    <section
      id="experience"
      className="border-b border-[#DAD9D4] bg-[#F5F4F0] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Left Sticky Header Column */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#6E6D68]">
              {experience.sectionLabel}
            </p>
            <h2 className="mt-3 font-editorial text-4xl leading-[1.04] tracking-tight text-[#171717] sm:text-5xl">
              {experience.heading}
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#6E6D68]">
              A focused progression from hands-on visual design and print production execution to
              team leadership and quality governance.
            </p>
          </div>

          {/* Right Vertical Timeline Column */}
          <div className="lg:col-span-8">
            <div className="relative border-l border-[#DAD9D4] pl-6 sm:pl-10">
              {experience.entries.map((entry) => (
                <div key={entry.id} className="relative pb-4">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[31px] h-3 w-3 border border-[#171717] bg-[#C7FF45] sm:-left-[47px]"
                  />

                  <div className="flex flex-col gap-2 border-b border-[#DAD9D4] pb-6 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="font-editorial text-3xl text-[#171717] sm:text-4xl">
                        {entry.company}
                      </h3>
                      <p className="mt-1 text-xs font-medium tracking-[0.12em] text-[#6E6D68]">
                        {entry.location}
                      </p>
                    </div>
                    <span className="text-xs font-semibold tracking-[0.12em] text-[#171717] tabular-nums">
                      {entry.overallPeriod}
                    </span>
                  </div>

                  {/* Career Progression Highlight: Graphic Designer -> Team Lead */}
                  <div className="mt-8 grid grid-cols-1 gap-6 border-b border-[#DAD9D4] pb-8 md:grid-cols-2">
                    {entry.progression.map((step, stepIndex) => (
                      <div
                        key={step.id}
                        className={`border p-6 ${
                          stepIndex === 1
                            ? 'border-[#171717] bg-[#ECEBE5]'
                            : 'border-[#DAD9D4] bg-[#F5F4F0]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[11px] font-semibold tracking-[0.14em] text-[#6E6D68]">
                            {step.period}
                          </span>
                          {stepIndex === 1 && (
                            <span className="bg-[#C7FF45] px-2 py-0.5 text-[10px] font-bold tracking-[0.12em] text-[#171717]">
                              PROMOTED
                            </span>
                          )}
                        </div>

                        <div className="mt-3 flex items-center gap-2">
                          <h4 className="font-editorial text-2xl text-[#171717]">{step.role}</h4>
                          {stepIndex === 0 && (
                            <ArrowRight
                              className="h-4 w-4 shrink-0 text-[#6E6D68]"
                              aria-hidden="true"
                            />
                          )}
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-[#6E6D68]">
                          {step.summary}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Responsibilities List */}
                  <div className="mt-8">
                    <p className="text-xs font-semibold tracking-[0.16em] text-[#6E6D68]">
                      KEY RESPONSIBILITIES
                    </p>
                    <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                      {entry.responsibilities.map((item, idx) => (
                        <li
                          key={item}
                          className="flex items-baseline gap-3 border-b border-[#DAD9D4]/70 py-3 text-sm leading-relaxed text-[#171717]"
                        >
                          <span className="text-xs font-semibold tabular-nums text-[#6E6D68]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
