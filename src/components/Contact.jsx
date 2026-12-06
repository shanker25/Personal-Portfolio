import { useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Code2,
  ExternalLink,
  Copy,
  Check,
} from 'lucide-react'
import { portfolioData } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const SOCIAL_ICONS = {
  linkedin: Linkedin,
  github: Github,
  leetcode: Code2,
}

/**
 * Contact section featuring functional email/phone links, clipboard copy,
 * and configurable professional social profile cards without fake URLs.
 */
export default function Contact() {
  const { personal, socialLinks } = portfolioData
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Fallback: mailto link remains directly clickable
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06 / Contact"
          title="Get in Touch"
          subtitle="Direct contact details and professional profiles."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Direct Contact Channels */}
          <div className="space-y-4 lg:col-span-7">
            {/* Email Card */}
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-sky-400">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-zinc-500">Email</p>
                  <a
                    href={`mailto:${personal.email}`}
                    className="block truncate text-sm font-medium text-zinc-100 transition-colors hover:text-sky-400 sm:text-base"
                  >
                    {personal.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-1.5 rounded-md bg-sky-400 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-sky-300"
                >
                  <span>Email</span>
                </a>
              </div>
            </div>

            {/* Phone Card (rendered only if provided) */}
            {personal.phone && (
              <div className="flex items-center justify-between gap-4 rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-5">
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-sky-400">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-zinc-500">Phone</p>
                    <a
                      href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-medium text-zinc-100 transition-colors hover:text-sky-400 sm:text-base"
                    >
                      {personal.phone}
                    </a>
                  </div>
                </div>

                <a
                  href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center rounded-md border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white"
                >
                  Call
                </a>
              </div>
            )}

            {/* Location Card */}
            {personal.location && (
              <div className="flex items-center gap-4 rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-sky-400">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-500">Location</p>
                  <p className="text-sm font-medium text-zinc-100 sm:text-base">
                    {personal.location}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Professional Profiles */}
          <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-6 lg:col-span-5">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-zinc-400">
              Professional Profiles
            </h3>

            <div className="space-y-3">
              {socialLinks.map((profile) => {
                const Icon = SOCIAL_ICONS[profile.id] || ExternalLink

                if (profile.url) {
                  return (
                    <a
                      key={profile.id}
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950/90 px-4 py-3 text-sm text-zinc-200 transition-colors hover:border-sky-400/50 hover:text-white"
                    >
                      <span className="flex items-center gap-3 font-medium">
                        <Icon className="h-4 w-4 text-sky-400" aria-hidden="true" />
                        <span>{profile.name}</span>
                      </span>
                      <ExternalLink className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                    </a>
                  )
                }

                return (
                  <div
                    key={profile.id}
                    className="flex items-center justify-between rounded-lg border border-dashed border-zinc-800 bg-zinc-950/50 px-4 py-3 text-sm"
                  >
                    <span className="flex items-center gap-3 font-medium text-zinc-300">
                      <Icon className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                      <span>{profile.name}</span>
                    </span>
                    <span className="font-mono text-xs text-zinc-500">
                      URL not added
                    </span>
                  </div>
                )
              })}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-zinc-500">
              Profile URLs can be configured in{' '}
              <code className="text-zinc-400">src/data/portfolioData.js</code>.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
