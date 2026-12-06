import { Globe, MapPin, GraduationCap, Compass } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

/**
 * About section presenting background, interests, career focus,
 * academic standing, and spoken languages.
 */
export default function About() {
  const { personal, education } = portfolioData
  const primaryDegree = education[0]

  return (
    <section id="about" className="border-b border-zinc-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01 / About"
          title="About Me"
          subtitle="Academic background, core interests, and focus areas."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative Introduction */}
          <div className="space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base lg:col-span-7">
            <p>{personal.summary}</p>
            {primaryDegree && (
              <p className="text-zinc-400">
                Currently pursuing <span className="text-zinc-200">{primaryDegree.degree}</span> at{' '}
                <span className="text-zinc-200">{primaryDegree.institution}</span> ({primaryDegree.period}),
                building practical applications and strengthening algorithmic problem-solving skills in Java and C.
              </p>
            )}
          </div>

          {/* Factual Quick Details */}
          <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-6 lg:col-span-5">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-zinc-400">
              Profile Details
            </h3>
            <dl className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-zinc-500">Location</dt>
                  <dd className="font-medium text-zinc-200">{personal.location}</dd>
                </div>
              </div>

              {primaryDegree && (
                <div className="flex items-start gap-3">
                  <GraduationCap
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs text-zinc-500">Education</dt>
                    <dd className="font-medium text-zinc-200">{primaryDegree.degree}</dd>
                    <dd className="text-xs text-zinc-400">{primaryDegree.academicDetails}</dd>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-zinc-500">Focus Areas</dt>
                  <dd className="font-medium text-zinc-200">
                    Java, Data Structures &amp; Algorithms, Software Development
                  </dd>
                </div>
              </div>

              {personal.languages.length > 0 && (
                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-zinc-500">Languages</dt>
                    <dd className="mt-1 flex flex-wrap gap-2">
                      {personal.languages.map((lang) => (
                        <span
                          key={lang.name}
                          className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 text-xs text-zinc-300"
                        >
                          {lang.name} ({lang.level})
                        </span>
                      ))}
                    </dd>
                  </div>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
