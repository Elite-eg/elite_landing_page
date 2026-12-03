"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AnimatedHeight } from "@/app/components/shared/AnimatedHeight";
import { Reveal } from "@/app/components/shared/Reveal";
import { listSwap } from "@/lib/animations";
import type { Project } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";

export interface ProjectListProps {
  projects: Project[];
  /** A change swaps the whole list (old one fades out, new cards rise in). */
  filterKey: string;
}

/** Bottom padding (cancelled by the negative margin) keeps the last card's hover shadow inside AnimatedHeight's clip. */
export function ProjectList({ projects, filterKey }: ProjectListProps) {
  return (
    <AnimatedHeight className="-mb-12">
      <AnimatePresence mode="wait">
        <motion.ul key={filterKey} variants={listSwap} exit="exit" className="flex flex-col gap-8 pb-12">
          {projects.map((project, index) => (
            <li key={project.key}>
              <Reveal>
                <ProjectCard project={project} priority={index === 0} />
              </Reveal>
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </AnimatedHeight>
  );
}
