import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

/**
 * Education section presented as a structured academic timeline.
 */
export default function Education() {
  const { education } = portfolioData

  return (
    <section id="education" className="border-b border-zinc-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04 / Education"
          title="Education"
          subtitle="Academic qualifications and coursework background."
        />

        <div className="relative space-y-6 border-l border-zinc-800 pl-6 sm:pl-8">
          {education.map((item) => (
            <div key={item.id} className="relative">
              {/* Timeline marker */}
              <span
                className="absolute -left-[29px] top-6 flex h-3 w-3 items-center justify-center rounded-full border border-sky-400 bg-zinc-950 sm:-left-[37px]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              </span>

              <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700/80">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-sky-400">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-100">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-zinc-300">
                        {item.institution}
                      </p>
                      {item.location && (
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-zinc-400">
                          <MapPin className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                          <span>{item.location}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1 font-mono text-xs text-zinc-300">
                      <Calendar className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                      <span>{item.period}</span>
                    </span>
                    {item.academicDetails && (
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-xs font-medium text-sky-300">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{item.academicDetails}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
