'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { ArrowUpRight, Info, X } from 'lucide-react'
import { PROJECTS } from '@/lib/data'
import { GithubIcon } from './brand-icons'
import { Reveal, SectionHeading, TiltCard } from './motion'

type Project = (typeof PROJECTS)[number]

function GithubButton({ project }: { project: Project }) {
  return (
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-cyan/60 hover:text-cyan"
    >
      <GithubIcon className="size-4" />
      GitHub
      {project.githubIsPlaceholder && (
        <span className="rounded-full bg-cyan/10 px-2 py-0.5 text-[11px] font-medium text-cyan">placeholder</span>
      )}
      <span className="sr-only">
        {project.githubIsPlaceholder
          ? ` for ${project.title} (placeholder link to GitHub profile until the repository URL is added)`
          : ` repository for ${project.title}`}
      </span>
    </a>
  )
}

export function Projects() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<Project | null>(null)

  function openDetails(project: Project) {
    setSelected(project)
    dialogRef.current?.showModal()
  }

  return (
    <section id="projects" className="relative scroll-mt-20 bg-surface/40 py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects"
          description="Hands-on projects across data analysis, machine learning and backend API development."
        />

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, i) => (
            <li key={project.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <TiltCard className="glass flex h-full flex-col overflow-hidden rounded-2xl transition-colors hover:border-primary/40">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.image || '/placeholder.svg'}
                      alt={`Illustration for ${project.title}`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                    {'tag' in project && project.tag && (
                      <span className="absolute top-4 left-4 rounded-full bg-background/80 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
                        {project.tag}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
                    <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                      {project.tech.map((t) => (
                        <li key={t} className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => openDetails(project)}
                        className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                      >
                        <Info className="size-4" aria-hidden="true" />
                        View Details
                        <span className="sr-only"> about {project.title}</span>
                      </button>
                      <GithubButton project={project} />
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close()
        }}
        className="m-auto max-h-[90dvh] w-[min(92vw,720px)] overflow-y-auto rounded-2xl border border-border bg-surface p-0 text-foreground backdrop:bg-background/80 backdrop:backdrop-blur-sm"
      >
        {selected && (
          <div className="flex flex-col">
            <div className="relative aspect-[16/8]">
              <Image
                src={selected.image || '/placeholder.svg'}
                alt={`Illustration for ${selected.title}`}
                fill
                sizes="720px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur transition-colors hover:bg-background"
              >
                <X className="size-5" aria-hidden="true" />
                <span className="sr-only">Close details</span>
              </button>
            </div>
            <div className="flex flex-col gap-5 p-6 md:p-8">
              <div className="flex flex-col gap-2">
                {'tag' in selected && selected.tag && (
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-cyan">{selected.tag}</span>
                )}
                <h3 id="project-dialog-title" className="text-2xl font-semibold text-foreground md:text-3xl">
                  {selected.title}
                </h3>
              </div>
              <p className="leading-relaxed text-muted-foreground">{selected.description}</p>
              <div className="flex flex-col gap-3">
                <span className="text-sm font-medium text-foreground">Technology stack</span>
                <ul className="flex flex-wrap gap-2">
                  {selected.tech.map((t) => (
                    <li key={t} className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
                <GithubButton project={selected} />
                {selected.githubIsPlaceholder && (
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    Links to GitHub profile until the repository URL is added.
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
