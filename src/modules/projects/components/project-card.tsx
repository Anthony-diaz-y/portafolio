import { Badge } from "@/shared/ui/badge";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "../types/project.types";
import { ProjectIllustration } from "./project-illustration";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <li className="project-card-shell">
      <article className="project-card">
        <div
          className={`project-card__art${project.image ? " project-card__art--media" : ""}`}
        >
          <span className="project-card__art-chip" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          {project.liveUrl && <span className="project-card__flag" aria-hidden="true">En vivo</span>}
          {project.image ? (
            <Image
              className="project-card__image"
              src={project.image.src}
              alt=""
              width={1440}
              height={900}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <ProjectIllustration projectId={project.id} />
          )}
        </div>
        <div className="project-card__body">
          <div className="project-card__meta">
            {project.liveUrl ? (
              <span className="project-card__status"><i aria-hidden="true" /> En producción</span>
            ) : (
              <span>Caso seleccionado</span>
            )}
            <time>{project.year}</time>
          </div>
          <h2>
            <Link href={`/projects/${project.slug}`} className="project-card__title-link">
              {project.title}
            </Link>
          </h2>
          <p>{project.summary}</p>
          <ul className="project-card__tags" aria-label="Tecnologías y áreas">
            {project.tags.map((tag) => (
              <li key={tag}>
                <Badge variant="secondary">{tag}</Badge>
              </li>
            ))}
          </ul>
          <div className="project-card__actions">
            {project.liveUrl && (
              <a
                className="project-card__demo"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Abrir demo de ${project.title} en una pestaña nueva`}
              >
                Ver demo <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            )}
            <span className="project-card__link">
              Ver caso <ArrowUpRight aria-hidden="true" size={16} />
            </span>
          </div>
        </div>
      </article>
    </li>
  );
}
