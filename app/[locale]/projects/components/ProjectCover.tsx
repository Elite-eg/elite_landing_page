import { ProjectCoverPhoto } from "@/app/components/shared/ProjectCoverPhoto";
import { ProjectWordmark } from "@/app/components/shared/ProjectWordmark";
import { cn } from "@/lib/utils";
import type { ProjectKey, ProjectTone } from "@/lib/projects";

export interface ProjectCoverProps {
  tone: ProjectTone;
  photo?: string;
  projectKey: ProjectKey;
  priority?: boolean;
  className?: string;
}

const TONE_CLASSES: Record<ProjectTone, string> = {
  imdad: "from-imdad from-15% to-imdad-950 to-85%",
  aman: "from-aman from-15% to-aman-900 to-85%",
  bareeq: "from-bareeq from-15% to-bareeq-950 to-85%",
  tursa: "from-tursa from-15% to-tursa-950 to-85%",
  midnight: "from-primary-dark to-primary-deep to-70%",
  brand: "from-secondary from-15% to-secondary-dark to-85%",
};

/** The project's colour, photo and wordmark; beside the copy on large screens, stretched to the card's height. */
export function ProjectCover({ tone, photo, projectKey, priority, className }: ProjectCoverProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative isolate flex min-h-56 flex-col justify-end overflow-hidden bg-gradient-to-br p-6 sm:min-h-72 sm:p-8 lg:p-10",
        TONE_CLASSES[tone],
        className
      )}
    >
      {photo && <ProjectCoverPhoto src={photo} priority={priority} />}
      <ProjectWordmark projectKey={projectKey} tone={tone} className="text-3xl leading-none sm:text-4xl" />
    </div>
  );
}
