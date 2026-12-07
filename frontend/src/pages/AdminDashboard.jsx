import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Database,
  FolderGit2,
  GraduationCap,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  User,
  Wrench,
  Award,
} from "lucide-react";
import {
  getProjects,
  addProject,
  updateProject,
  deleteProject,
} from "../services/projectService";
import {
  updatePortfolio,
  syncDefaultPortfolio,
} from "../services/portfolioService";
import { loginUser } from "../services/authService";
import api from "../services/axios";
import { usePortfolio } from "../context/PortfolioContext";

import AdminLogin from "./AdminLogin";
import ProjectForm from "../components/ProjectForm";
import ProjectList from "../components/ProjectList";

const tabs = [
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "profile", label: "Profile & About", icon: User },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "experience", label: "Experience & Edu", icon: GraduationCap },
  { id: "certifications", label: "Certifications", icon: Award },
  { id: "messages", label: "Messages", icon: Mail },
];

const AdminDashboard = () => {
  const { portfolio, refreshPortfolio } = usePortfolio();
  const [token, setToken] = useState(localStorage.getItem("adminToken") || "");
  const [activeTab, setActiveTab] = useState("projects");
  const [banner, setBanner] = useState({ type: "", text: "" });
  const [saving, setSaving] = useState(false);

  // Projects state
  const [projects, setProjects] = useState([]);
  const [editingProject, setEditingProject] = useState(null);

  // Messages state
  const [messages, setMessages] = useState([]);

  // Editable MongoDB Portfolio sections
  const [profileForm, setProfileForm] = useState({
    fullName: "",
    shortLogo: "DS",
    title: "",
    subtitle: "",
    email: "",
    github: "",
    linkedin: "",
    location: "",
    availabilityBadge: "",
    educationBadge: "",
    resumePath: "/Deepak_Singh_Resume.pdf",
    resumeFileName: "Deepak_Singh_Full_Stack_Developer_Resume.pdf",
    heroIntro: "",
    aboutParagraphsText: "",
    targetRolesText: "",
  });

  const [skillCategories, setSkillCategories] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [educationList, setEducationList] = useState([]);
  const [certifications, setCertifications] = useState([]);

  useEffect(() => {
    if (portfolio?.personalInfo) {
      const p = portfolio.personalInfo;
      setProfileForm({
        fullName: p.fullName || "",
        shortLogo: p.shortLogo || "DS",
        title: p.title || "",
        subtitle: p.subtitle || "",
        email: p.email || "",
        github: p.github || "",
        linkedin: p.linkedin || "",
        location: p.location || "",
        availabilityBadge: p.availabilityBadge || "",
        educationBadge: p.educationBadge || "",
        resumePath: p.resumePath || "/Deepak_Singh_Resume.pdf",
        resumeFileName:
          p.resumeFileName || "Deepak_Singh_Full_Stack_Developer_Resume.pdf",
        heroIntro: p.heroIntro || "",
        aboutParagraphsText: (p.aboutParagraphs || []).join("\n\n"),
        targetRolesText: (p.targetRoles || []).join(", "),
      });
    }
    setSkillCategories(portfolio?.skillCategories || []);
    setExperiences(portfolio?.experiences || []);
    setEducationList(portfolio?.educationList || []);
    setCertifications(portfolio?.certifications || []);
  }, [portfolio]);

  useEffect(() => {
    if (token) {
      fetchProjects();
      fetchMessages();
    }
  }, [token]);

  const showBanner = (type, text) => {
    setBanner({ type, text });
    setTimeout(() => setBanner({ type: "", text: "" }), 4500);
  };

  const fetchProjects = async () => {
    try {
      const res = await getProjects();
      setProjects(res.data?.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMessages = async () => {
    try {
      const res = await api.get("/contact");
      setMessages(res.data?.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogin = async (username, password) => {
    try {
      const res = await loginUser({ username, password });
      localStorage.setItem("adminToken", res.data.token);
      setToken(res.data.token);
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    setToken("");
    setProjects([]);
  };

  // Project CRUD
  const handleAddProject = async (project) => {
    try {
      await addProject(project);
      await fetchProjects();
      showBanner("success", "Project saved to MongoDB!");
    } catch (err) {
      showBanner("error", err.response?.data?.message || "Failed to add project");
    }
  };

  const handleEdit = (id) => {
    const projectToEdit = projects.find((project) => project._id === id);
    setEditingProject(projectToEdit);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdateProject = async (project) => {
    try {
      await updateProject(editingProject._id, project);
      setEditingProject(null);
      await fetchProjects();
      showBanner("success", "Project updated in MongoDB!");
    } catch (err) {
      showBanner(
        "error",
        err.response?.data?.message || "Failed to update project"
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this project from MongoDB?")) return;
    try {
      await deleteProject(id);
      await fetchProjects();
      showBanner("success", "Project deleted from MongoDB.");
    } catch (err) {
      showBanner("error", err.response?.data?.message || "Delete failed");
    }
  };

  // Save Portfolio sections to MongoDB
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        personalInfo: {
          fullName: profileForm.fullName.trim(),
          shortLogo: profileForm.shortLogo.trim() || "DS",
          title: profileForm.title.trim(),
          subtitle: profileForm.subtitle.trim(),
          email: profileForm.email.trim(),
          github: profileForm.github.trim(),
          linkedin: profileForm.linkedin.trim(),
          location: profileForm.location.trim(),
          status: `${profileForm.title.trim()} | ${profileForm.availabilityBadge.trim()}`,
          availabilityBadge: profileForm.availabilityBadge.trim(),
          educationBadge: profileForm.educationBadge.trim(),
          resumePath: profileForm.resumePath.trim(),
          resumeFileName: profileForm.resumeFileName.trim(),
          heroIntro: profileForm.heroIntro.trim(),
          aboutParagraphs: profileForm.aboutParagraphsText
            .split(/\n+/)
            .map((p) => p.trim())
            .filter(Boolean),
          targetRoles: profileForm.targetRolesText
            .split(",")
            .map((r) => r.trim())
            .filter(Boolean),
        },
      };
      await updatePortfolio(payload);
      await refreshPortfolio();
      showBanner("success", "Profile & About saved directly to MongoDB!");
    } catch (err) {
      showBanner(
        "error",
        err.response?.data?.message || "Failed to save profile to MongoDB"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSection = async (sectionPayload, label) => {
    setSaving(true);
    try {
      await updatePortfolio(sectionPayload);
      await refreshPortfolio();
      showBanner("success", `${label} saved directly to MongoDB!`);
    } catch (err) {
      showBanner(
        "error",
        err.response?.data?.message || `Failed to save ${label}`
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSyncDefaults = async () => {
    if (
      !window.confirm(
        "Sync default portfolio sections and core projects into MongoDB?"
      )
    )
      return;
    setSaving(true);
    try {
      await syncDefaultPortfolio();
      await Promise.all([refreshPortfolio(), fetchProjects()]);
      showBanner("success", "All default portfolio data synced to MongoDB!");
    } catch (err) {
      showBanner(
        "error",
        err.response?.data?.message || "Failed to sync default data"
      );
    } finally {
      setSaving(false);
    }
  };

  if (!token) return <AdminLogin onLogin={handleLogin} />;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 uppercase tracking-wider mb-1">
              <Database size={14} />
              <span>MongoDB Portfolio CMS</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              Admin Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-sm text-zinc-200 transition"
            >
              <ArrowLeft size={15} />
              View Live Site
            </Link>

            <button
              type="button"
              onClick={handleSyncDefaults}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-indigo-500/40 bg-indigo-500/10 hover:bg-indigo-500/20 text-sm text-indigo-300 transition"
            >
              <RefreshCw size={15} className={saving ? "animate-spin" : ""} />
              Sync Default Data
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-red-600/90 hover:bg-red-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition"
            >
              <LogOut size={15} />
              Logout
            </button>
          </div>
        </div>

        {/* Status Notification */}
        {banner.text && (
          <div
            className={`mt-6 p-4 rounded-xl border text-sm ${
              banner.type === "success"
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                : "bg-red-500/10 border-red-500/30 text-red-300"
            }`}
          >
            {banner.text}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 pb-6 border-b border-zinc-900">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                  active
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                    : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: PROJECTS */}
        {activeTab === "projects" && (
          <div className="mt-8 grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
            <div className="xl:col-span-1">
              <ProjectForm
                onAddProject={handleAddProject}
                editingProject={editingProject}
                onUpdateProject={handleUpdateProject}
                onCancelEdit={() => setEditingProject(null)}
              />
            </div>
            <div className="xl:col-span-2">
              <ProjectList
                projects={projects}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            </div>
          </div>
        )}

        {/* TAB 2: PROFILE & ABOUT */}
        {activeTab === "profile" && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-8 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <h2 className="text-xl font-bold text-white">
              Personal Info, Hero &amp; About (Stored in MongoDB)
            </h2>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
                  Full Name
                </label>
                <input
                  value={profileForm.fullName}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, fullName: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
                  Primary Title
                </label>
                <input
                  value={profileForm.title}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, title: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
                  Location
                </label>
                <input
                  value={profileForm.location}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, location: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
                  Email
                </label>
                <input
                  value={profileForm.email}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, email: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
                  GitHub URL
                </label>
                <input
                  value={profileForm.github}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, github: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
                  LinkedIn URL
                </label>
                <input
                  value={profileForm.linkedin}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, linkedin: e.target.value })
                  }
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
                  Availability Badge
                </label>
                <input
                  value={profileForm.availabilityBadge}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      availabilityBadge: e.target.value,
                    })
                  }
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
                  Education Badge
                </label>
                <input
                  value={profileForm.educationBadge}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      educationBadge: e.target.value,
                    })
                  }
                  className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
                Hero Introduction
              </label>
              <textarea
                rows={3}
                value={profileForm.heroIntro}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, heroIntro: e.target.value })
                }
                className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
                About Paragraphs (separate paragraphs with a blank line)
              </label>
              <textarea
                rows={6}
                value={profileForm.aboutParagraphsText}
                onChange={(e) =>
                  setProfileForm({
                    ...profileForm,
                    aboutParagraphsText: e.target.value,
                  })
                }
                className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-zinc-400 mb-1">
                Target Roles (comma separated)
              </label>
              <input
                value={profileForm.targetRolesText}
                onChange={(e) =>
                  setProfileForm({
                    ...profileForm,
                    targetRolesText: e.target.value,
                  })
                }
                className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition"
            >
              <Save size={16} />
              Save Profile to MongoDB
            </button>
          </form>
        )}

        {/* TAB 3: SKILLS */}
        {activeTab === "skills" && (
          <div className="mt-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">
                Skill Categories in MongoDB ({skillCategories.length})
              </h2>
              <button
                type="button"
                disabled={saving}
                onClick={() =>
                  handleSaveSection({ skillCategories }, "Skill Categories")
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition"
              >
                <Save size={16} />
                Save Skills to MongoDB
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {skillCategories.map((cat, catIdx) => (
                <div
                  key={cat.id || catIdx}
                  className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4"
                >
                  <input
                    value={cat.title}
                    onChange={(e) => {
                      const next = [...skillCategories];
                      next[catIdx] = { ...cat, title: e.target.value };
                      setSkillCategories(next);
                    }}
                    className="w-full p-2 rounded-lg bg-zinc-950 border border-zinc-800 font-bold text-white text-sm"
                  />
                  <input
                    value={cat.description || ""}
                    onChange={(e) => {
                      const next = [...skillCategories];
                      next[catIdx] = { ...cat, description: e.target.value };
                      setSkillCategories(next);
                    }}
                    placeholder="Category description"
                    className="w-full p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs"
                  />

                  <div className="space-y-2">
                    {cat.skills?.map((sk, skIdx) => (
                      <div key={skIdx} className="flex items-center gap-2">
                        <input
                          value={sk.name}
                          onChange={(e) => {
                            const next = [...skillCategories];
                            const updatedSkills = [...cat.skills];
                            updatedSkills[skIdx] = {
                              ...sk,
                              name: e.target.value,
                            };
                            next[catIdx] = { ...cat, skills: updatedSkills };
                            setSkillCategories(next);
                          }}
                          placeholder="Skill name"
                          className="flex-1 p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs"
                        />
                        <input
                          value={sk.tag || ""}
                          onChange={(e) => {
                            const next = [...skillCategories];
                            const updatedSkills = [...cat.skills];
                            updatedSkills[skIdx] = {
                              ...sk,
                              tag: e.target.value,
                            };
                            next[catIdx] = { ...cat, skills: updatedSkills };
                            setSkillCategories(next);
                          }}
                          placeholder="Tag"
                          className="w-36 p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-400"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...skillCategories];
                            next[catIdx] = {
                              ...cat,
                              skills: cat.skills.filter((_, i) => i !== skIdx),
                            };
                            setSkillCategories(next);
                          }}
                          className="p-2 rounded-lg text-red-400 hover:bg-red-500/10"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const next = [...skillCategories];
                      next[catIdx] = {
                        ...cat,
                        skills: [
                          ...(cat.skills || []),
                          { name: "New Skill", tag: "Tag" },
                        ],
                      };
                      setSkillCategories(next);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300"
                  >
                    <Plus size={14} />
                    Add Skill
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: EXPERIENCE & EDUCATION */}
        {activeTab === "experience" && (
          <div className="mt-8 space-y-8">
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">
                  Work Experience (MongoDB)
                </h2>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    handleSaveSection({ experiences }, "Work Experience")
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold"
                >
                  <Save size={15} />
                  Save Experience
                </button>
              </div>

              {experiences.map((exp, idx) => (
                <div
                  key={exp.id || idx}
                  className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3"
                >
                  <div className="grid sm:grid-cols-3 gap-3">
                    <input
                      value={exp.position}
                      onChange={(e) => {
                        const next = [...experiences];
                        next[idx] = { ...exp, position: e.target.value };
                        setExperiences(next);
                      }}
                      placeholder="Position"
                      className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm"
                    />
                    <input
                      value={exp.company}
                      onChange={(e) => {
                        const next = [...experiences];
                        next[idx] = { ...exp, company: e.target.value };
                        setExperiences(next);
                      }}
                      placeholder="Company"
                      className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm"
                    />
                    <input
                      value={exp.duration}
                      onChange={(e) => {
                        const next = [...experiences];
                        next[idx] = { ...exp, duration: e.target.value };
                        setExperiences(next);
                      }}
                      placeholder="Duration"
                      className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={exp.summary}
                    onChange={(e) => {
                      const next = [...experiences];
                      next[idx] = { ...exp, summary: e.target.value };
                      setExperiences(next);
                    }}
                    placeholder="Summary"
                    className="w-full p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm"
                  />
                  <textarea
                    rows={4}
                    value={(exp.responsibilities || []).join("\n")}
                    onChange={(e) => {
                      const next = [...experiences];
                      next[idx] = {
                        ...exp,
                        responsibilities: e.target.value
                          .split("\n")
                          .map((line) => line.trim())
                          .filter(Boolean),
                      };
                      setExperiences(next);
                    }}
                    placeholder="Responsibilities (one per line)"
                    className="w-full p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm"
                  />
                </div>
              ))}
            </div>

            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">
                  Education (MongoDB)
                </h2>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    handleSaveSection({ educationList }, "Education")
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold"
                >
                  <Save size={15} />
                  Save Education
                </button>
              </div>

              {educationList.map((edu, idx) => (
                <div
                  key={edu.id || idx}
                  className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3"
                >
                  <div className="grid sm:grid-cols-3 gap-3">
                    <input
                      value={edu.degree}
                      onChange={(e) => {
                        const next = [...educationList];
                        next[idx] = { ...edu, degree: e.target.value };
                        setEducationList(next);
                      }}
                      placeholder="Degree"
                      className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm"
                    />
                    <input
                      value={edu.institution}
                      onChange={(e) => {
                        const next = [...educationList];
                        next[idx] = { ...edu, institution: e.target.value };
                        setEducationList(next);
                      }}
                      placeholder="Institution"
                      className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm"
                    />
                    <input
                      value={edu.status}
                      onChange={(e) => {
                        const next = [...educationList];
                        next[idx] = { ...edu, status: e.target.value };
                        setEducationList(next);
                      }}
                      placeholder="Status"
                      className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={edu.details}
                    onChange={(e) => {
                      const next = [...educationList];
                      next[idx] = { ...edu, details: e.target.value };
                      setEducationList(next);
                    }}
                    placeholder="Details"
                    className="w-full p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: CERTIFICATIONS */}
        {activeTab === "certifications" && (
          <div className="mt-8 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">
                Certifications &amp; Training (MongoDB)
              </h2>
              <button
                type="button"
                disabled={saving}
                onClick={() =>
                  handleSaveSection({ certifications }, "Certifications")
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold"
              >
                <Save size={15} />
                Save Certifications
              </button>
            </div>

            {certifications.map((cert, idx) => (
              <div
                key={cert.id || idx}
                className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3"
              >
                <div className="grid sm:grid-cols-3 gap-3">
                  <input
                    value={cert.title}
                    onChange={(e) => {
                      const next = [...certifications];
                      next[idx] = { ...cert, title: e.target.value };
                      setCertifications(next);
                    }}
                    placeholder="Title"
                    className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm"
                  />
                  <input
                    value={cert.issuer}
                    onChange={(e) => {
                      const next = [...certifications];
                      next[idx] = { ...cert, issuer: e.target.value };
                      setCertifications(next);
                    }}
                    placeholder="Issuer"
                    className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm"
                  />
                  <input
                    value={cert.status}
                    onChange={(e) => {
                      const next = [...certifications];
                      next[idx] = { ...cert, status: e.target.value };
                      setCertifications(next);
                    }}
                    placeholder="Status"
                    className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm"
                  />
                </div>
                <textarea
                  rows={2}
                  value={cert.description}
                  onChange={(e) => {
                    const next = [...certifications];
                    next[idx] = { ...cert, description: e.target.value };
                    setCertifications(next);
                  }}
                  placeholder="Description"
                  className="w-full p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-sm"
                />
              </div>
            ))}
          </div>
        )}

        {/* TAB 6: CONTACT MESSAGES */}
        {activeTab === "messages" && (
          <div className="mt-8 space-y-4">
            <h2 className="text-xl font-bold text-white">
              Visitor Messages in MongoDB ({messages.length})
            </h2>
            {messages.length === 0 ? (
              <div className="p-8 rounded-2xl border border-dashed border-zinc-800 text-center text-zinc-400">
                No contact messages received yet.
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg._id}
                  className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-semibold text-white">
                      {msg.name}{" "}
                      <span className="text-indigo-400 text-sm font-normal">
                        ({msg.email})
                      </span>
                    </div>
                    <span className="text-xs font-mono text-zinc-500">
                      {new Date(msg.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-zinc-400">
                    Subject: {msg.subject}
                  </p>
                  <p className="text-sm text-zinc-200 whitespace-pre-wrap">
                    {msg.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
