"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { featuredWorks, type FeaturedWork } from "@/data/content";
import { cn } from "@/lib/utils";

export function BentoGrid() {
  const loopedWorks = [...featuredWorks, ...featuredWorks];

  return (
    <div className="relative w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-[hsl(var(--background))] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-[hsl(var(--background))] to-transparent" />
      <motion.div
        className="selected-work-marquee flex w-max gap-5 py-2"
        aria-label="Featured selected works carousel"
      >
        {loopedWorks.map((project, idx) => (
          <BentoCard
            key={`${project.title}-${idx}`}
            project={project}
          />
        ))}
      </motion.div>
    </div>
  );
}

function BentoCard({
  project,
  className,
}: {
  project: FeaturedWork;
  className?: string;
}) {
  const isExternal = project.url.startsWith("http");

  return (
    <a
      href={project.url}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={cn(
        "group relative flex h-[420px] w-[82vw] max-w-[520px] shrink-0 flex-col overflow-hidden rounded-lg border border-tint/10 bg-[hsl(var(--surface)/0.78)] shadow-2xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-tint/20 md:w-[520px]",
        className
      )}
    >
      <div className="relative h-56 overflow-hidden border-b border-tint/10 bg-panel-deep">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            className="object-cover object-top opacity-82 transition-transform duration-700 group-hover:scale-[1.035]"
            sizes="(max-width: 768px) 82vw, 520px"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between bg-[radial-gradient(circle_at_20%_20%,hsl(var(--accent)/0.28),transparent_55%),radial-gradient(circle_at_85%_80%,hsl(var(--accent-2)/0.20),transparent_55%),linear-gradient(135deg,var(--preview-start),var(--preview-end))] p-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[hsl(var(--accent)/0.35)] bg-[hsl(var(--accent)/0.12)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[hsl(var(--accent))]">
              {project.badge ?? "Lone Star College"}
            </div>
            <div className="space-y-1.5">
              <p className="font-display text-2xl font-extrabold tracking-tight text-heading/95 leading-tight">
                {project.title}
              </p>
              <p className="truncate font-mono text-xs text-muted">
                {project.url.replace("https://", "")}
              </p>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[hsl(var(--surface)/0.92)]" />
        <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-lg border border-tint/10 bg-panel-deep/75 text-heading backdrop-blur">
          <ArrowUpRight size={16} />
        </div>
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-end p-5">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-panel-deep/80 border border-tint/10 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-muted uppercase"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-display text-xl font-bold tracking-tight text-heading mb-2 group-hover:text-heading/90 transition-colors">
          {project.title}
        </h3>
        <p className="text-xs text-muted leading-relaxed font-medium line-clamp-3">
          {project.description}
        </p>
      </div>
    </a>
  );
}
