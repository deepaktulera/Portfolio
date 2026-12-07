const ProjectList = ({ projects, onDelete, onEdit }) => {
  if (!projects.length)
    return (
      <div className="text-left">
        <h2 className="text-xl font-bold mb-4 text-white">
          MongoDB Projects (0)
        </h2>

        <div className="border border-dashed border-zinc-800 rounded-2xl p-8 text-center text-zinc-400">
          No projects found in MongoDB. Use the form or click &quot;Sync Default
          Data&quot; to populate your projects.
        </div>
      </div>
    );

  return (
    <div className="text-left">
      <h2 className="text-xl font-bold mb-4 text-white">
        MongoDB Projects ({projects.length})
      </h2>

      <div className="space-y-4">
        {projects.map((project) => (
          <div
            key={project._id}
            className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 hover:border-indigo-500/50 transition flex flex-col md:flex-row md:justify-between md:items-start gap-4"
          >
            {/* Project Info */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">
                  {project.category || "Full Stack"}
                </span>
                {project.statusBadge && (
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-300">
                    {project.statusBadge}
                  </span>
                )}
              </div>

              <h3 className="text-lg font-bold text-white break-words">
                {project.title}
              </h3>

              <p className="text-zinc-400 text-sm mt-1.5 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-3">
                {project.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="bg-zinc-950 border border-zinc-800 text-zinc-300 px-2.5 py-0.5 rounded-md text-xs font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex md:flex-col gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onEdit(project._id)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition rounded-xl px-4 py-2"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete(project._id)}
                className="bg-red-600/90 hover:bg-red-500 text-white text-sm font-medium transition rounded-xl px-4 py-2"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectList;
