import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { GALLERY_PROJECTS, PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from '../data/projects';
import { BehanceEmbed } from './BehanceEmbed';
import { SpecimenArtwork } from './SpecimenArtwork';

export function SelectedWork() {
  const [activeCategory, setActiveCategory] = useState<'ALL' | ProjectCategory>('ALL');
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const featuredBehanceProject = useMemo(
    () => PROJECTS.find((p) => p.isBehanceFeatured),
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'ALL') return GALLERY_PROJECTS;
    return GALLERY_PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="work" className="border-b border-[#DAD9D4] bg-[#F5F4F0] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-6 border-b border-[#DAD9D4] pb-10 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#6E6D68]">
              01 — SELECTED WORK
            </p>
            <h2 className="mt-3 font-editorial text-4xl leading-[1.02] tracking-tight text-[#171717] sm:text-5xl lg:text-6xl">
              A SELECTION OF MY WORK.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md text-sm leading-relaxed text-[#6E6D68] sm:text-base">
              An exploration of ideas, visual identities and creative solutions.
            </p>
          </div>
        </motion.div>

        {/* Official Featured Behance Embed Showcase (Kept outside animated wrapper to never interfere with iframe interaction) */}
        <div className="mt-12 sm:mt-16">
          <BehanceEmbed
            embedUrl={PORTFOLIO_PROFILE.featuredBehance.embedUrl}
            projectUrl={PORTFOLIO_PROFILE.featuredBehance.galleryUrl}
            title="Kushal Kalnad — Featured Behance Project"
            onViewDetail={
              featuredBehanceProject
                ? () => navigate(`/work/${featuredBehanceProject.slug}`)
                : undefined
            }
          />
        </div>

        {/* Asymmetric Project Gallery Header + Category Filter */}
        <div className="mt-20 border-t border-[#DAD9D4] pt-12 sm:mt-24">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#6E6D68]">
                DISCIPLINE ARCHIVE
              </p>
              <h3 className="mt-2 font-editorial text-3xl text-[#171717] sm:text-4xl">
                Curated Design Categories
              </h3>
            </div>

            {/* Interactive Category Filter Buttons */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                onClick={() => setActiveCategory('ALL')}
                className={`min-h-[40px] cursor-pointer border px-3.5 py-2 text-xs font-semibold tracking-[0.08em] transition-colors whitespace-nowrap ${
                  activeCategory === 'ALL'
                    ? 'border-[#171717] bg-[#171717] text-[#F5F4F0]'
                    : 'border-[#DAD9D4] bg-transparent text-[#171717] hover:border-[#171717]'
                }`}
              >
                All ({GALLERY_PROJECTS.length})
              </button>
              {PROJECT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] cursor-pointer border px-3.5 py-2 text-xs font-medium tracking-[0.04em] transition-colors whitespace-nowrap ${
                    activeCategory === category
                      ? 'border-[#171717] bg-[#C7FF45] font-semibold text-[#171717]'
                      : 'border-[#DAD9D4] bg-transparent text-[#6E6D68] hover:border-[#171717] hover:text-[#171717]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Asymmetric Grid */}
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-12">
            {filteredProjects.map((project, idx) => {
              const colSpanClass =
                filteredProjects.length === 1
                  ? 'md:col-span-12'
                  : project.layoutSpan === 'wide'
                    ? 'md:col-span-7'
                    : idx % 3 === 1
                      ? 'md:col-span-5 md:mt-12'
                      : 'md:col-span-6';

              const aspectClass =
                project.layoutSpan === 'wide'
                  ? 'aspect-[16/10]'
                  : idx % 3 === 1
                    ? 'aspect-[4/4.3]'
                    : 'aspect-[4/3]';

              return (
                <motion.article
                  key={project.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(idx * 0.06, 0.24),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group flex flex-col ${colSpanClass}`}
                >
                  <Link
                    to={`/work/${project.slug}`}
                    className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
                  >
                    <SpecimenArtwork
                      variant={project.specimenVariant}
                      title={project.title}
                      category={project.category}
                      indexNumber={project.indexNumber}
                      imageUrl={project.coverImage}
                      aspectClass={aspectClass}
                    />
                  </Link>

                  <div className="mt-5 flex flex-1 flex-col justify-between border-t border-[#DAD9D4] pt-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6E6D68]">
                        <span className="font-semibold tabular-nums text-[#171717]">
                          {project.indexNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <h4 className="mt-2.5 font-editorial text-2xl leading-snug text-[#171717] sm:text-3xl">
                        <Link
                          to={`/work/${project.slug}`}
                          className="transition-opacity hover:opacity-75"
                        >
                          {project.title}
                        </Link>
                      </h4>

                      <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#6E6D68]">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5">
                      <Link
                        to={`/work/${project.slug}`}
                        className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#171717] transition-colors group-hover:text-[#171717]"
                      >
                        <span className="editorial-link">VIEW PROJECT</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
