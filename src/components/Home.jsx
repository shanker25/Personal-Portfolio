import { ArrowRight, Mail, MapPin, GraduationCap } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

/**
 * Hero section displaying identity, role, brief introduction,
 * primary section CTAs, and either a profile photo or monogram identity card.
 */
export default function Home() {
  const { personal, education } = portfolioData
  const currentEducation = education[0]

  return (
    <section
      id="home"
      className="relative border-b border-zinc-800/70 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.06),transparent_60%)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Primary Identity & Introduction */}
          <div className="animate-fade-up lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1 text-xs text-zinc-300">
              <MapPin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>{personal.location}</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl">
              {personal.name}
            </h1>

            <p className="mt-3 text-lg font-medium text-sky-400 sm:text-xl">
              {personal.title}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {personal.summary}
            </p>

            {/* Primary Navigation CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-zinc-950"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/70 px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-600 hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 focus:ring-offset-zinc-950"
              >
                <Mail className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          {/* Profile Photo (if provided) or Monogram Card */}
          <div className="animate-fade-up lg:col-span-5">
            {personal.profileImage ? (
              <div className="mx-auto max-w-xs overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-2 shadow-lg shadow-black/30">
                <img
                  src={personal.profileImage}
                  alt={personal.name}
                  className="aspect-square w-full rounded-xl object-cover"
                />
              </div>
            ) : (
              <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-6 shadow-lg shadow-black/25">
                <div className="flex items-center gap-4 border-b border-zinc-800/80 pb-5">
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-zinc-950 font-mono text-2xl font-bold text-sky-400"
                    aria-hidden="true"
                  >
                    {personal.initials}
                  </div>
                  <div>
                    <p className="text-base font-semibold text-zinc-100">
                      {personal.name}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      {personal.title}
                    </p>
                  </div>
                </div>

                {currentEducation && (
                  <dl className="mt-5 space-y-3 text-sm">
                    <div className="flex items-start gap-2.5">
                      <GraduationCap
                        className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-zinc-500">
                          Program
                        </dt>
                        <dd className="mt-0.5 font-medium text-zinc-200">
                          {currentEducation.degree}
                        </dd>
                        <dd className="text-xs text-zinc-400">
                          {currentEducation.institution}
                        </dd>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 border-t border-zinc-800/70 pt-3">
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-zinc-500">
                          Timeline
                        </dt>
                        <dd className="mt-0.5 font-mono text-xs text-zinc-200">
                          {currentEducation.period}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs uppercase tracking-wider text-zinc-500">
                          Academic
                        </dt>
                        <dd className="mt-0.5 font-mono text-xs text-zinc-200">
                          {currentEducation.academicDetails}
                        </dd>
                      </div>
                    </div>
                  </dl>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
