import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 48]);

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#DAD9D4] bg-[#F5F4F0]"
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:px-12 lg:pt-24 lg:pb-28">
        {/* Top editorial coordinate strip */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DAD9D4] pb-5"
        >
          <span className="text-xs font-semibold tracking-[0.2em] text-[#171717] tabular-nums">
            {PORTFOLIO_PROFILE.hero.label}
          </span>
          <span className="text-xs font-medium tracking-[0.16em] text-[#6E6D68]">
            {PORTFOLIO_PROFILE.hero.title}
          </span>
        </motion.div>

        {/* Main Asymmetric Hero Grid */}
        <div className="mt-10 grid grid-cols-1 items-end gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          {/* Left: Oversized Display Headline */}
          <div className="lg:col-span-8">
            <h1 className="font-editorial text-[clamp(3.75rem,11vw,9.25rem)] leading-[0.88] tracking-[-0.02em] text-[#171717]">
              <motion.span
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                {PORTFOLIO_PROFILE.hero.headlineTop}
              </motion.span>
              <motion.span
                initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="block italic"
              >
                {PORTFOLIO_PROFILE.hero.headlineBottom}
              </motion.span>
            </h1>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 max-w-2xl"
            >
              <p className="font-editorial text-2xl leading-[1.3] text-[#171717] sm:text-3xl">
                “{PORTFOLIO_PROFILE.hero.intro}”
              </p>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#6E6D68] sm:text-base">
                {PORTFOLIO_PROFILE.hero.supporting}
              </p>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <button
                type="button"
                onClick={scrollToWork}
                className="group inline-flex min-h-[48px] cursor-pointer items-center gap-3 bg-[#C7FF45] px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-[#171717] transition-colors duration-200 hover:bg-[#171717] hover:text-[#F5F4F0]"
              >
                <span>EXPLORE SELECTED WORK</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href={PORTFOLIO_PROFILE.featuredBehance.galleryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-xs font-semibold tracking-[0.14em] text-[#171717]"
              >
                BEHANCE GALLERY ↗
              </a>
            </motion.div>
          </div>

          {/* Right: Editorial Graphic Composition Plate with Subtle Parallax */}
          <motion.div style={{ y: parallaxY }} className="lg:col-span-4">
            <div className="border border-[#DAD9D4] bg-[#ECEAE3] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#DAD9D4] pb-4 text-[11px] font-semibold tracking-[0.16em] text-[#6E6D68]">
                <span>DISCIPLINE INDEX</span>
                <span className="tabular-nums text-[#171717]">01—04</span>
              </div>

              <div className="my-8 flex items-center justify-center py-4">
                <svg
                  viewBox="0 0 240 240"
                  className="h-44 w-44 sm:h-52 sm:w-52"
                  role="img"
                  aria-label="Geometric graphic design composition"
                >
                  <circle cx="120" cy="120" r="108" fill="none" stroke="#171717" strokeWidth="1.2" />
                  <line x1="12" y1="120" x2="228" y2="120" stroke="#DAD9D4" strokeWidth="1" />
                  <line x1="120" y1="12" x2="120" y2="228" stroke="#DAD9D4" strokeWidth="1" />
                  <rect x="64" y="64" width="112" height="112" fill="#171717" />
                  <circle cx="144" cy="96" r="34" fill="#C7FF45" />
                  <rect x="64" y="152" width="60" height="24" fill="#F5F4F0" />
                </svg>
              </div>

              <dl className="grid grid-cols-2 gap-4 border-t border-[#DAD9D4] pt-5 text-xs">
                <div>
                  <dt className="text-[11px] tracking-[0.14em] text-[#6E6D68]">PRIMARY FOCUS</dt>
                  <dd className="mt-1 font-medium text-[#171717]">Visual Identity</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.14em] text-[#6E6D68]">CRAFT</dt>
                  <dd className="mt-1 font-medium text-[#171717]">Print & Digital</dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
