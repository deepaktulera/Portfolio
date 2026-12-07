import { useEffect, useMemo, useState } from "react";
import { getProjects } from "../services/projectService";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";

const filterTabs = [
  "All",
  "Full Stack MERN",
  "Full Stack",
  "E-commerce",
  "Frontend",
];

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchProjects() {
      try {
        setError("");
        const res = await getProjects();
        const dbProjects = res?.data?.data;

        if (isMounted && Array.isArray(dbProjects)) {
          setProjects(dbProjects);
        }
      } catch (err) {
        console.error("Failed to fetch projects from MongoDB:", err);
        if (isMounted) {
          setError("Could not load projects from MongoDB. Ensure the backend server is running.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchProjects();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) =>
      (p.category || "").toLowerCase().includes(activeFilter.toLowerCase())
    );
  }, [projects, activeFilter]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-zinc-950 text-zinc-100 py-20 lg:py-24 border-b border-zinc-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-indigo-400 text-xs sm:text-sm font-mono uppercase tracking-widest">
              05 // Development Projects
            </p>
            <h2
              id="projects-heading"
              className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight"
            >
              Featured Full-Stack &amp; Frontend Projects
            </h2>
            <p className="mt-3 text-zinc-400 text-base">
              Real-world applications stored in MongoDB and built with React,
              Node.js, Express, MongoDB, Redux Toolkit, and third-party APIs—with
              clear separation between implemented features and planned
              enhancements.
            </p>
          </div>

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {filterTabs.map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition ${
                    active
                      ? "bg-indigo-600 text-white shadow-sm shadow-indigo-600/30"
                      : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white hover:border-zinc-700"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {loading ? (
          <div className="mt-12 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-80 rounded-2xl bg-zinc-900/50 border border-zinc-800 animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <div className="mt-12 p-10 rounded-2xl border border-red-500/30 bg-red-500/10 text-center text-red-300">
            {error}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="mt-12 p-10 rounded-2xl border border-dashed border-zinc-800 text-center text-zinc-400">
            No projects found in this category.
          </div>
        ) : (
          <div className="mt-12 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project._id || project.title}
                project={project}
                onOpenDetails={setSelectedProject}
              />
            ))}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
