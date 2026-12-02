import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { BehanceEmbed } from '../components/BehanceEmbed';
import { SpecimenArtwork } from '../components/SpecimenArtwork';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto max-w-[1440px] px-5 py-28 sm:px-8 lg:px-12">
        <p className="text-xs font-semibold tracking-[0.18em] text-[#6E6D68]">PROJECT NOT FOUND</p>
        <h1 className="mt-3 font-editorial text-4xl text-[#171717] sm:text-5xl">
          This project entry could not be located.
        </h1>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 bg-[#171717] px-6 py-3 text-xs font-semibold tracking-[0.12em] text-[#F5F4F0] transition-colors hover:bg-[#C7FF45] hover:text-[#171717]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>RETURN TO PORTFOLIO</span>
        </Link>
      </main>
    );
  }

  const prevProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  const handleCopyHex = (hex: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <main className="bg-[#F5F4F0]">
      <motion.article
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-[1440px] px-5 pt-10 pb-24 sm:px-8 sm:pt-14 lg:px-12"
      >
        {/* Top Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DAD9D4] pb-6">
          <button
            type="button"
            onClick={() => navigate('/', { state: { scrollTo: 'work' } })}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#171717] transition-opacity hover:opacity-70"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>BACK TO SELECTED WORK</span>
          </button>

          <div className="flex items-center gap-3 text-xs text-[#6E6D68]">
            <span className="font-semibold tabular-nums text-[#171717]">
              PROJECT {project.indexNumber}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>
        </div>

        {/* Project Header */}
        <header className="mt-10 grid grid-cols-1 gap-8 border-b border-[#DAD9D4] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#6E6D68]">
              {project.category.toUpperCase()}
            </p>
            <h1 className="mt-3 font-editorial text-4xl leading-[1.02] tracking-tight text-[#171717] sm:text-6xl lg:text-7xl">
              {project.title}
            </h1>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#6E6D68] sm:text-base">
              {project.shortDescription}
            </p>
          </div>
        </header>

        {/* Primary Project Cover or Official Behance Embed */}
        <section className="mt-12">
          {project.isBehanceFeatured && project.behanceEmbedUrl ? (
            <BehanceEmbed
              embedUrl={project.behanceEmbedUrl}
              projectUrl={project.behanceProjectUrl}
              title={project.title}
              showHeader={true}
            />
          ) : (
            <SpecimenArtwork
              variant={project.specimenVariant}
              title={project.title}
              category={project.category}
              indexNumber={project.indexNumber}
              imageUrl={project.coverImage}
              aspectClass="aspect-[16/9]"
              caption="PRIMARY PROJECT COVER — EDITABLE IN SRC/DATA/PROJECTS.TS"
            />
          )}
        </section>

        {/* Project Introduction & Deliverables Metadata */}
        <section className="mt-16 grid grid-cols-1 gap-12 border-b border-[#DAD9D4] pb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#6E6D68]">
              01 — PROJECT INTRODUCTION
            </p>
            <p className="mt-4 font-editorial text-2xl leading-[1.35] text-[#171717] sm:text-3xl">
              {project.details.introduction}
            </p>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[#DAD9D4] lg:pl-10">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#6E6D68]">DELIVERABLES</p>
            <ul className="mt-4 divide-y divide-[#DAD9D4] border-t border-b border-[#DAD9D4]">
              {project.details.deliverables.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-center justify-between py-3 text-sm text-[#171717]"
                >
                  <span>{item}</span>
                  <span className="text-xs tabular-nums text-[#6E6D68]">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Objective, Approach, Visual Exploration */}
        <section className="mt-16 grid grid-cols-1 gap-10 border-b border-[#DAD9D4] pb-16 md:grid-cols-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#6E6D68]">
              02 — CREATIVE OBJECTIVE
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#171717] sm:text-base">
              {project.details.creativeObjective}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#6E6D68]">
              03 — DESIGN APPROACH
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#171717] sm:text-base">
              {project.details.designApproach}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#6E6D68]">
              04 — VISUAL EXPLORATION
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#171717] sm:text-base">
              {project.details.visualExploration}
            </p>
          </div>
        </section>

        {/* Typography and Color System */}
        <section className="mt-16 grid grid-cols-1 gap-12 border-b border-[#DAD9D4] pb-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#6E6D68]">
              05 — TYPOGRAPHY SPECIFICATION
            </p>
            <div className="mt-6 border border-[#DAD9D4] bg-[#ECEAE3] p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-[#6E6D68]">
                    PRIMARY DISPLAY
                  </span>
                  <p className="mt-2 font-editorial text-2xl text-[#171717]">
                    {project.details.typographySpec.primaryTypeface}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-[#6E6D68]">
                    SECONDARY BODY
                  </span>
                  <p className="mt-2 text-lg font-semibold text-[#171717]">
                    {project.details.typographySpec.secondaryTypeface}
                  </p>
                </div>
              </div>
              <p className="mt-6 border-t border-[#DAD9D4] pt-4 text-sm text-[#6E6D68]">
                {project.details.typographySpec.notes}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#6E6D68]">
              06 — COLOUR PALETTE (CLICK TO COPY)
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {project.details.colorPalette.map((swatch) => (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopyHex(swatch.hex)}
                  className="group flex cursor-pointer flex-col border border-[#DAD9D4] bg-[#F5F4F0] text-left transition-colors hover:border-[#171717]"
                >
                  <div
                    className="h-24 w-full border-b border-[#DAD9D4]"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="p-3">
                    <span className="block text-xs font-medium text-[#171717]">{swatch.name}</span>
                    <span className="mt-1 flex items-center justify-between font-mono text-[11px] text-[#6E6D68]">
                      <span>{swatch.hex}</span>
                      {copiedHex === swatch.hex ? (
                        <Check className="h-3 w-3 text-[#171717]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3 w-3 opacity-50 group-hover:opacity-100" aria-hidden="true" />
                      )}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Final Artwork / Mockups & Close-up Plates */}
        <section className="mt-16 border-b border-[#DAD9D4] pb-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#6E6D68]">
                07 — FINAL ARTWORK & CLOSE-UP DETAILS
              </p>
              <p className="mt-2 max-w-2xl text-sm text-[#6E6D68]">
                {project.details.finalArtworkNotes}
              </p>
            </div>
            {project.behanceProjectUrl && (
              <a
                href={project.behanceProjectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 bg-[#C7FF45] px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#F5F4F0] whitespace-nowrap"
              >
                <span>VIEW FULL CASE STUDY ON BEHANCE</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          {!project.isBehanceFeatured && (
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
              {project.details.galleryPlates.map((plate) => {
                const spanClass =
                  plate.aspect === 'wide' ? 'md:col-span-12' : 'md:col-span-6';
                const ratioClass =
                  plate.aspect === 'wide' ? 'aspect-[16/9]' : 'aspect-[4/3]';
                return (
                  <figure key={plate.id} className={`group ${spanClass}`}>
                    <SpecimenArtwork
                      variant={project.specimenVariant}
                      title={project.title}
                      category={project.category}
                      indexNumber={project.indexNumber}
                      imageUrl={plate.imageUrl}
                      aspectClass={ratioClass}
                      caption={plate.caption}
                    />
                    <figcaption className="mt-3 text-xs tracking-[0.06em] text-[#6E6D68]">
                      {plate.caption}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          )}
        </section>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Project pagination"
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2"
        >
          <Link
            to={`/work/${prevProject.slug}`}
            className="group flex flex-col justify-between border border-[#DAD9D4] bg-[#F5F4F0] p-6 transition-colors hover:border-[#171717] hover:bg-[#ECEAE3]"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#6E6D68]">
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>PREVIOUS PROJECT</span>
            </span>
            <span className="mt-4 font-editorial text-2xl text-[#171717] sm:text-3xl">
              {prevProject.title}
            </span>
            <span className="mt-1 text-xs text-[#6E6D68]">{prevProject.category}</span>
          </Link>

          <Link
            to={`/work/${nextProject.slug}`}
            className="group flex flex-col items-end justify-between border border-[#DAD9D4] bg-[#F5F4F0] p-6 text-right transition-colors hover:border-[#171717] hover:bg-[#ECEAE3]"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#6E6D68]">
              <span>NEXT PROJECT</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
            <span className="mt-4 font-editorial text-2xl text-[#171717] sm:text-3xl">
              {nextProject.title}
            </span>
            <span className="mt-1 text-xs text-[#6E6D68]">{nextProject.category}</span>
          </Link>
        </nav>
      </motion.article>
    </main>
  );
}
