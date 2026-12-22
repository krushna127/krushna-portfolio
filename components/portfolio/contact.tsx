'use client'

import { useActionState, useEffect, useRef } from 'react'
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Send } from 'lucide-react'
import { sendContactMessage, type ContactState } from '@/app/actions/contact'
import { PROFILE } from '@/lib/data'
import { GithubIcon, LinkedinIcon } from './brand-icons'
import { Reveal, SectionHeading } from './motion'
import { cn } from '@/lib/utils'

const initialState: ContactState = { status: 'idle', message: '' }

const CHANNELS = [
  { icon: Mail, label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}`, external: false },
  { icon: LinkedinIcon, label: 'LinkedIn', value: 'krushna-bhutare', href: PROFILE.linkedin, external: true },
  { icon: GithubIcon, label: 'GitHub', value: 'krushna127', href: PROFILE.github, external: true },
]

function Field({
  id,
  label,
  error,
  textarea,
  ...props
}: {
  id: 'name' | 'email' | 'subject' | 'message'
  label: string
  error?: string
  textarea?: boolean
} & React.InputHTMLAttributes<HTMLInputElement> &
  React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const base = cn(
    'w-full rounded-xl border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30',
    error ? 'border-destructive' : 'border-border',
  )
  const describedBy = error ? `${id}-error` : undefined
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={id}
          rows={5}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={cn(base, 'resize-y')}
          {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={id}
          name={id}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={base}
          {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function Contact() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.status === 'success') formRef.current?.reset()
  }, [state])

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgb(34_211_238/0.1),transparent_50%)]"
      />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <SectionHeading
          eyebrow="Get in touch"
          title="Let's Build Something Great Together."
          description="I'm always interested in connecting with developers, professionals and people working on innovative technology projects."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <Reveal className="flex flex-col gap-4">
            {CHANNELS.map(({ icon: Icon, label, value, href, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="glass group flex items-center gap-4 rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-primary/50"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">{label}</span>
                  <span className="truncate font-medium text-foreground">{value}</span>
                </span>
              </a>
            ))}
            <div className="glass flex items-center gap-4 rounded-2xl p-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">Location</span>
                <span className="font-medium text-foreground">{PROFILE.location}</span>
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="gradient-border">
              <form
                ref={formRef}
                action={formAction}
                noValidate
                className="flex flex-col gap-5 rounded-[calc(var(--radius)-1px)] bg-surface p-6 md:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    id="name"
                    label="Name"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    error={state.fieldErrors?.name}
                    defaultValue={state.values?.name}
                  />
                  <Field
                    id="email"
                    label="Email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    maxLength={200}
                    error={state.fieldErrors?.email}
                    defaultValue={state.values?.email}
                  />
                </div>
                <Field
                  id="subject"
                  label="Subject"
                  placeholder="What would you like to discuss?"
                  required
                  maxLength={150}
                  error={state.fieldErrors?.subject}
                    defaultValue={state.values?.subject}
                />
                <Field
                  id="message"
                  label="Message"
                  textarea
                  placeholder="Tell me a bit about your project or opportunity..."
                  required
                  maxLength={5000}
                  error={state.fieldErrors?.message}
                    defaultValue={state.values?.message}
                />
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="company">Company</label>
                  <input id="company" name="company" tabIndex={-1} autoComplete="off" />
                </div>

                <div aria-live="polite" className="min-h-0">
                  {state.status !== 'idle' && state.message && (
                    <p
                      className={cn(
                        'flex items-start gap-2 rounded-xl border px-4 py-3 text-sm',
                        state.status === 'success'
                          ? 'border-cyan/40 bg-cyan/10 text-cyan'
                          : 'border-destructive/40 bg-destructive/10 text-destructive',
                      )}
                    >
                      {state.status === 'success' ? (
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      )}
                      {state.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={pending}
                  className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[0_0_32px_-6px_rgb(139_92_246/0.8)] transition-all hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60"
                >
                  {pending ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="size-4" aria-hidden="true" />
                  )}
                  {pending ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
