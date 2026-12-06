/**
 * Reusable section heading with numeric index label and consistent spacing.
 */
export default function SectionHeading({ index, title, subtitle }) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-sky-400">
        <span>{index}</span>
        <span className="h-px w-6 bg-sky-400/40" aria-hidden="true" />
      </div>
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  )
}
