import { Code2, Layers, Wrench, Cpu } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const CATEGORY_ICONS = {
  'Programming Languages': Code2,
  'Frameworks & Libraries': Layers,
  'Tools & Technologies': Wrench,
  'Other Technical Skills': Cpu,
}

/**
 * Technical Skills section organized into clean category cards without invented ratings.
 */
export default function Skills() {
  const { skillCategories } = portfolioData

  return (
    <section id="skills" className="border-b border-zinc-800/70 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02 / Skills"
          title="Technical Skills"
          subtitle="Languages, frameworks, development tools, and core computer science foundations."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {skillCategories.map((group) => {
            const Icon = CATEGORY_ICONS[group.category] || Code2
            return (
              <div
                key={group.category}
                className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700/80 hover:bg-zinc-900/80"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-sky-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-zinc-100">
                    {group.category}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-zinc-800 bg-zinc-950/90 px-3 py-1.5 text-sm text-zinc-200 transition-colors hover:border-sky-400/40"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
