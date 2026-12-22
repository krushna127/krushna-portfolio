import { ArrowUp, FileDown, Mail } from 'lucide-react'
import { PROFILE } from '@/lib/data'
import { GithubIcon, LinkedinIcon } from './brand-icons'

const LINKS = [
  { label: 'GitHub', href: PROFILE.github, icon: GithubIcon, external: true },
  { label: 'LinkedIn', href: PROFILE.linkedin, icon: LinkedinIcon, external: true },
  { label: 'Email', href: `mailto:${PROFILE.email}`, icon: Mail, external: false },
  { label: 'Resume', href: PROFILE.resume, icon: FileDown, external: true },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex flex-col gap-2">
            <a href="#home" className="font-heading text-2xl font-bold text-foreground">
              KB<span className="text-primary">.</span>
            </a>
            <p className="text-sm text-muted-foreground">Designed &amp; Developed by Krushna Bhutare</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-2">
            {LINKS.map(({ label, href, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
              >
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>{'\u00A9 2026 Krushna Bhutare. All Rights Reserved.'}</p>
          <a href="#home" className="flex items-center gap-2 transition-colors hover:text-foreground">
            Back to top
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
