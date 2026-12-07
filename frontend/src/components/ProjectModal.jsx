
import { useEffect } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderGit2,
  X,
} from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasFeatures =
    Array.isArray(project.features) && project.features.length > 0;

  const hasPlanned =
    Array.isArray(project.plannedFeatures) &&
    project.plannedFeatures.length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-zinc-900 border border-zinc-800 shadow-2xl p-6 sm:p-8 text-zinc-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-zinc-800">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-mono">
                <FolderGit2 size={13} />
                {project.category || "Full Stack Application"}
              </span>

              {project.statusBadge && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-800 text-zinc-300 border border-zinc-700">
                  {project.statusBadge}
                </span>
              )}
            </div>

            <h3
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-bold text-white"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-2 rounded-xl bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="mt-5 space-y-6">
          {/* Overview */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
              Overview
            </h4>

            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Technology Stack */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2.5">
              Technology Stack
            </h4>

            <div className="flex flex-wrap gap-2">
              {project.tags?.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-indigo-300 text-xs font-mono"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Implemented Features */}
          {hasFeatures && (
            <div className="p-4 sm:p-5 rounded-xl bg-zinc-950/80 border border-emerald-500/20">
              <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-2">
                <CheckCircle2 size={15} />
                Implemented Features &amp; Development Work
              </h4>

              <ul className="space-y-2">
                {project.features.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-sm text-zinc-200"
                  >
                    <CheckCircle2
                      size={15}
                      className="text-emerald-400 shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Planned / Improving Functionality */}
          {hasPlanned && (
            <div className="p-4 sm:p-5 rounded-xl bg-zinc-950/80 border border-amber-500/25">
              <h4 className="text-xs font-mono uppercase tracking-wider text-amber-300 mb-3 flex items-center gap-2">
                <Clock size={15} />
                Planned / Ongoing Improvements (In Progress)
              </h4>

              <ul className="space-y-2">
                {project.plannedFeatures.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <Clock
                      size={15}
                      className="text-amber-400 shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="mt-7 pt-5 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} on GitHub`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition"
              >
                <img
                  src="/github.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-[17px] h-[17px] invert"
                />
                View on GitHub
              </a>
            )}

            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition"
              >
                <ExternalLink size={17} />
                Live Demo
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-zinc-700 hover:bg-zinc-800 text-sm text-zinc-300 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}