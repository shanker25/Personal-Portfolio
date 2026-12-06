import { FolderGit2, Github, ExternalLink } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

/**
 * Projects section rendering only verified user-provided projects.
 */
export default function Projects() {
  const { projects } = portfolioData

  return (
    <section id="projects" className="border-b border-zinc-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03 / Projects"
          title="Projects"
          subtitle="Selected academic and personal software projects."
        />

        {projects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/30 p-8 text-center text-sm text-zinc-400">
            No projects added yet. Add entries in{' '}
            <code className="text-zinc-300">src/data/portfolioData.js</code>.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => {
              const hasLinks = Boolean(project.githubUrl || project.liveUrl)

              return (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700/80 hover:bg-zinc-900/80"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-sky-400">
                        <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                      </span>

                      {project.technologies?.length > 0 && (
                        <div className="flex flex-wrap justify-end gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-zinc-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <h3 className="text-lg font-semibold tracking-tight text-zinc-100">
                      {project.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {project.description}
                    </p>

                    {project.highlights?.length > 0 && (
                      <ul className="mt-4 space-y-2 border-t border-zinc-800/70 pt-4 text-sm text-zinc-300">
                        {project.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/80"
                              aria-hidden="true"
                            />
                            <span className="leading-relaxed text-zinc-400">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Repository and Live Demo Links */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-800/70 pt-4">
                    {hasLinks ? (
                      <>
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md bg-sky-400/10 px-3 py-1.5 text-xs font-medium text-sky-400 transition-colors hover:bg-sky-400/20"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </>
                    ) : (
                      <span className="font-mono text-xs text-zinc-500">
                        Repository &amp; demo links not added yet
                      </span>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
