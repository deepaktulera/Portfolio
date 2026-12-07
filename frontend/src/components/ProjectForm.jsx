import { useEffect, useState } from "react";

const initialForm = {
  title: "",
  category: "Full Stack MERN Application",
  statusBadge: "Implemented",
  description: "",
  tags: "",
  features: "",
  plannedFeatures: "",
  githubLink: "https://github.com/deepaktulera",
  liveLink: "",
  featured: true,
};

const ProjectForm = ({
  onAddProject,
  editingProject,
  onUpdateProject,
  onCancelEdit,
}) => {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingProject) {
      setForm({
        title: editingProject.title || "",
        category: editingProject.category || "Full Stack MERN Application",
        statusBadge: editingProject.statusBadge || "Implemented",
        description: editingProject.description || "",
        tags: editingProject.tags?.join(", ") || "",
        features: editingProject.features?.join("\n") || "",
        plannedFeatures: editingProject.plannedFeatures?.join("\n") || "",
        githubLink: editingProject.githubLink || "",
        liveLink: editingProject.liveLink || "",
        featured:
          typeof editingProject.featured === "boolean"
            ? editingProject.featured
            : true,
      });
    } else {
      setForm(initialForm);
    }
  }, [editingProject]);

  const change = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const submit = (e) => {
    e.preventDefault();

    const projectData = {
      title: form.title.trim(),
      category: form.category.trim() || "Full Stack MERN Application",
      statusBadge: form.statusBadge.trim() || "Implemented",
      description: form.description.trim(),
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      features: form.features
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      plannedFeatures: form.plannedFeatures
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      githubLink: form.githubLink.trim(),
      liveLink: form.liveLink.trim(),
      featured: form.featured,
    };

    if (editingProject) {
      onUpdateProject(projectData);
    } else {
      onAddProject(projectData);
      setForm(initialForm);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="bg-zinc-900/70 text-zinc-100 p-6 rounded-2xl border border-zinc-800 space-y-4 shadow-xl text-left"
    >
      <h2 className="text-xl font-bold text-white">
        {editingProject ? "Edit Project (MongoDB)" : "Add Project to MongoDB"}
      </h2>

      <div>
        <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
          Title *
        </label>
        <input
          name="title"
          value={form.title}
          onChange={change}
          placeholder="e.g., CareerFlow AI"
          required
          className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-indigo-500 outline-none text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
            Category
          </label>
          <select
            name="category"
            value={form.category}
            onChange={change}
            className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-indigo-500 outline-none text-sm"
          >
            <option value="Full Stack MERN Application">
              Full Stack MERN Application
            </option>
            <option value="Full Stack Application">Full Stack Application</option>
            <option value="E-commerce Application">E-commerce Application</option>
            <option value="Frontend Web Application">
              Frontend Web Application
            </option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
            Status Badge
          </label>
          <select
            name="statusBadge"
            value={form.statusBadge}
            onChange={change}
            className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-indigo-500 outline-none text-sm"
          >
            <option value="Implemented">Implemented</option>
            <option value="Active Development">Active Development</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
          Description *
        </label>
        <textarea
          rows="3"
          name="description"
          value={form.description}
          onChange={change}
          placeholder="Project overview..."
          required
          className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-indigo-500 outline-none text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
          Tech Stack Tags (comma separated)
        </label>
        <input
          name="tags"
          value={form.tags}
          onChange={change}
          placeholder="React.js, Node.js, Express.js, MongoDB"
          className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-indigo-500 outline-none text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
          Implemented Features (one per line)
        </label>
        <textarea
          rows="4"
          name="features"
          value={form.features}
          onChange={change}
          placeholder="JWT authentication and protected routes&#10;MongoDB persistence"
          className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-indigo-500 outline-none text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
          Planned Features (optional, one per line)
        </label>
        <textarea
          rows="3"
          name="plannedFeatures"
          value={form.plannedFeatures}
          onChange={change}
          placeholder="ATS resume checker&#10;PDF export"
          className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-indigo-500 outline-none text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
            GitHub Link
          </label>
          <input
            name="githubLink"
            value={form.githubLink}
            onChange={change}
            placeholder="https://github.com/..."
            className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-indigo-500 outline-none text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
            Live Demo Link
          </label>
          <input
            name="liveLink"
            value={form.liveLink}
            onChange={change}
            placeholder="https://..."
            className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-indigo-500 outline-none text-sm"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-zinc-300 cursor-pointer">
        <input
          type="checkbox"
          name="featured"
          checked={form.featured}
          onChange={change}
          className="rounded border-zinc-700 bg-zinc-950 text-indigo-600"
        />
        <span>Mark as Featured Project</span>
      </label>

      <div className="pt-2 space-y-2">
        <button
          type="submit"
          className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold text-white transition"
        >
          {editingProject ? "Update Project in MongoDB" : "Save Project to MongoDB"}
        </button>

        {editingProject && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 font-semibold text-zinc-200 transition"
          >
            Cancel Editing
          </button>
        )}
      </div>
    </form>
  );
};

export default ProjectForm;
