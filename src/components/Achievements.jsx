import { Trophy, Award, Calendar } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

/**
 * Achievements and Certifications section displaying only verified credentials
 * with clean empty-state handling if lists are cleared.
 */
export default function Achievements() {
  const { achievements, certifications } = portfolioData
  const hasAnyEntries = achievements.length > 0 || certifications.length > 0

  return (
    <section id="achievements" className="border-b border-zinc-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05 / Credentials"
          title="Achievements & Certifications"
          subtitle="Verified hackathon recognitions and technical course certifications."
        />

        {!hasAnyEntries ? (
          <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/30 p-8 text-center">
            <p className="text-sm text-zinc-400">
              Achievements and certifications will appear here once added to{' '}
              <code className="text-zinc-300">src/data/portfolioData.js</code>.
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Hackathon & Awards */}
            <div>
              <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-zinc-400">
                Achievements
              </h3>

              {achievements.length === 0 ? (
                <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/30 p-6 text-sm text-zinc-400">
                  No achievements added yet.
                </div>
              ) : (
                <div className="grid gap-4">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.id}
                      className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700/80 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-400/10 text-sky-400">
                          <Trophy className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h4 className="text-base font-semibold text-zinc-100">
                            {achievement.title}
                          </h4>
                          <p className="mt-1 text-sm text-zinc-300">
                            {achievement.issuer}
                          </p>
                          {achievement.details && (
                            <p className="mt-1 text-xs text-zinc-400">
                              {achievement.details}
                            </p>
                          )}
                        </div>
                      </div>

                      {achievement.type && (
                        <span className="w-fit rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1 font-mono text-xs text-zinc-300">
                          {achievement.type}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Certifications */}
            <div>
              <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-zinc-400">
                Certifications
              </h3>

              {certifications.length === 0 ? (
                <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/30 p-6 text-sm text-zinc-400">
                  No certifications added yet.
                </div>
              ) : (
                <div className="grid gap-5 md:grid-cols-3">
                  {certifications.map((cert) => (
                    <article
                      key={cert.id}
                      className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-5 transition-colors hover:border-zinc-700/80"
                    >
                      <div>
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-sky-400">
                            <Award className="h-4 w-4" aria-hidden="true" />
                          </span>
                          {cert.score && (
                            <span className="rounded-md border border-sky-400/25 bg-sky-400/10 px-2.5 py-0.5 font-mono text-xs font-medium text-sky-300">
                              {cert.score}
                            </span>
                          )}
                        </div>

                        <h4 className="text-base font-semibold leading-snug text-zinc-100">
                          {cert.title}
                        </h4>
                        <p className="mt-1.5 text-sm text-zinc-400">
                          {cert.issuer}
                        </p>
                      </div>

                      <div className="mt-5 space-y-1.5 border-t border-zinc-800/70 pt-3.5 text-xs">
                        {cert.credential && (
                          <p className="font-medium text-zinc-300">{cert.credential}</p>
                        )}
                        {cert.date && (
                          <p className="inline-flex items-center gap-1.5 font-mono text-zinc-500">
                            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{cert.date}</span>
                          </p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
