import { Generic } from "./illustrations/generic.illustration";
import { ILLUSTRATIONS } from "./illustrations/illustration.registry";

type ProjectIllustrationProps = {
  projectId: string;
  variant?: "card" | "detail";
};

/** Decorative, synthetic artwork: it communicates each project's domain without exposing company UI or data. */
export function ProjectIllustration({
  projectId,
  variant = "card",
}: ProjectIllustrationProps) {
  const Art = ILLUSTRATIONS[projectId] ?? Generic;

  return (
    <div
      className={`project-illustration project-illustration--${projectId} project-illustration--${variant}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 520 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio={
          variant === "card" ? "xMidYMid slice" : "xMidYMid meet"
        }
      >
        <defs>
          <linearGradient
            id={`wash-${projectId}`}
            x1="48"
            y1="20"
            x2="462"
            y2="240"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="var(--illustration-wash)" />
            <stop offset="1" stopColor="var(--illustration-wash-end)" />
          </linearGradient>
          <filter
            id={`shadow-${projectId}`}
            x="0"
            y="0"
            width="520"
            height="260"
            filterUnits="userSpaceOnUse"
          >
            <feDropShadow
              dx="0"
              dy="8"
              stdDeviation="8"
              floodColor="var(--foreground)"
              floodOpacity=".08"
            />
          </filter>
        </defs>
        <rect
          x="16"
          y="14"
          width="488"
          height="232"
          rx="22"
          fill={`url(#wash-${projectId})`}
        />
        <path
          className="project-illustration__grid"
          d="M40 55H480M40 95H480M40 135H480M40 175H480M40 215H480M80 35V225M120 35V225M160 35V225M200 35V225M240 35V225M280 35V225M320 35V225M360 35V225M400 35V225M440 35V225"
        />
        <Art />
      </svg>
      <span className="project-illustration__caption">
        VISTA CONCEPTUAL <i>·</i> DATOS ILUSTRATIVOS
      </span>
    </div>
  );
}
