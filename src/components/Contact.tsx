import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

export function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const { contact } = PORTFOLIO_PROFILE;

  return (
    <section id="contact" className="bg-[#F5F4F0] py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#6E6D68]">
              {contact.sectionLabel}
            </p>
            <h2 className="mt-4 font-editorial text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.94] tracking-tight text-[#171717]">
              <span className="block">{contact.headingLine1}</span>
              <span className="block italic">{contact.headingLine2}</span>
              <span className="block">{contact.headingLine3}</span>
            </h2>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-[#6E6D68]">
              {contact.supporting}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="border-t border-[#171717]">
              {contact.links.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.isExternal ? '_blank' : undefined}
                  rel={item.isExternal ? 'noopener noreferrer' : undefined}
                  className="group flex min-h-[64px] items-center justify-between gap-4 border-b border-[#DAD9D4] py-5 transition-colors hover:border-[#171717]"
                >
                  <div>
                    <span className="block text-[11px] font-semibold tracking-[0.16em] text-[#6E6D68]">
                      {item.label.toUpperCase()}
                    </span>
                    <span className="mt-1 block text-base font-medium text-[#171717] sm:text-lg">
                      {item.value}
                    </span>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#DAD9D4] text-[#171717] transition-colors group-hover:border-[#171717] group-hover:bg-[#C7FF45]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
