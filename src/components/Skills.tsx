import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

export function Skills() {
  const shouldReduceMotion = useReducedMotion();
  const { capabilities } = PORTFOLIO_PROFILE;

  return (
    <section
      id="capabilities"
      className="border-b border-[#DAD9D4] bg-[#F5F4F0] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="border-b border-[#DAD9D4] pb-10">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#6E6D68]">
              {capabilities.sectionLabel}
            </p>
            <h2 className="mt-3 font-editorial text-4xl leading-[1.04] tracking-tight text-[#171717] sm:text-5xl lg:text-6xl">
              {capabilities.heading}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Software Column */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#6E6D68]">
                PRIMARY SOFTWARE
              </p>
              <div className="mt-6 divide-y divide-[#DAD9D4] border-t border-b border-[#DAD9D4]">
                {capabilities.software.map((tool, index) => (
                  <div
                    key={tool.name}
                    className="flex items-baseline justify-between gap-4 py-6"
                  >
                    <div>
                      <h3 className="font-editorial text-2xl text-[#171717] sm:text-3xl">
                        {tool.name}
                      </h3>
                      <p className="mt-1.5 text-xs tracking-[0.06em] text-[#6E6D68]">
                        {tool.discipline}
                      </p>
                    </div>
                    <span className="text-xs font-semibold tabular-nums text-[#6E6D68]">
                      0{index + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Creative Capabilities Column */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#6E6D68]">
                CREATIVE CAPABILITIES
              </p>
              <div className="mt-6 grid grid-cols-1 border-t border-[#DAD9D4] sm:grid-cols-2">
                {capabilities.skills.map((skill, index) => (
                  <div
                    key={skill}
                    className="flex items-baseline justify-between border-b border-[#DAD9D4] py-5 sm:pr-8"
                  >
                    <span className="font-editorial text-2xl text-[#171717] sm:text-[1.75rem]">
                      {skill}
                    </span>
                    <span className="text-xs tabular-nums text-[#6E6D68]">
                      /{String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
