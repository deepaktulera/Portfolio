
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  FolderGit2,
} from "lucide-react";

export default function ProjectCard({ project, onOpenDetails }) {
  const hasPlanned =
    Array.isArray(project.plannedFeatures) &&
    project.plannedFeatures.length > 0;

  const previewFeatures = Array.isArray(project.features)
    ? project.features.slice(0, 3)
    : [];

  return (
    <article className="group flex flex-col justify-between rounded-2xl bg-zinc-900/55 border border-zinc-800/90 hover:border-indigo-500/60 hover:-translate-y-1 transition-all duration-300 overflow-hidden shadow-lg shadow-black/20">
      <div className="p-6 sm:p-7">
        {/* Top Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono">
            <FolderGit2 size={13} />
            {project.category || "Full Stack Application"}
          </span>

          {project.statusBadge && (
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                hasPlanned ||
                project.statusBadge.toLowerCase().includes("active")
                  ? "bg-amber-500/15 border border-amber-500/30 text-amber-300"
                  : "bg-emerald-500/15 border border-emerald-500/30 text-emerald-300"
              }`}
            >
              {project.statusBadge}
            </span>
          )}
        </div>

        {/* Title & Description */}
        <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-indigo-400 transition">
          {project.title}
        </h3>

        <p className="mt-3 text-sm sm:text-[15px] text-zinc-400 leading-relaxed">
          {project.description}
        </p>

        {/* Key Implemented Highlights */}
        {previewFeatures.length > 0 && (
          <div className="mt-5 pt-4 border-t border-zinc-800/70">
            <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-2.5">
              Implemented Highlights
            </p>

            <ul className="space-y-1.5">
              {previewFeatures.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-[13px] text-zinc-300"
                >
                  <CheckCircle2
                    size={14}
                    className="text-emerald-400 shrink-0 mt-0.5"
                  />
                  <span className="line-clamp-2">{feat}</span>
                </li>
              ))}
            </ul>

            {hasPlanned && (
              <p className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] text-amber-300/90 font-medium">
                <Clock size={12} />
                Includes {project.plannedFeatures.length} planned
                enhancements (view details)
              </p>
            )}
          </div>
        )}

        {/* Tech Stack Badges */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags?.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-6 sm:px-7 py-4 bg-zinc-950/70 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition"
            >
              <img
                src="/github.svg"
                alt=""
                aria-hidden="true"
                className="w-4 h-4 invert"
              />
              GitHub
            </a>
          )}

          {project.liveLink ? (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition"
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
          ) : (
            <span className="text-xs text-zinc-500 font-mono">
              Source on GitHub
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onOpenDetails(project)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-indigo-600/20 border border-zinc-800 hover:border-indigo-500/40 text-xs font-medium text-zinc-200 hover:text-indigo-300 transition"
        >
          <Eye size={14} />
          Details
        </button>
      </div>
    </article>
  );
}
