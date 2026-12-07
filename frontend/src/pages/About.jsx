import { Briefcase, Code2, GraduationCap, Target } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

const highlights = [
  {
    icon: GraduationCap,
    title: "Academic Path",
    description:
      "BCA Graduate (2025) currently pursuing Master of Computer Applications (MCA) from Manipal University Jaipur (MJU).",
  },
  {
    icon: Code2,
    title: "Core Stack Focus",
    description:
      "Building full-stack MERN applications with React.js, Node.js, Express.js, MongoDB, JWT auth, and RESTful APIs.",
  },
  {
    icon: Target,
    title: "Career Objective",
    description:
      "Seeking entry-level Full Stack, MERN Stack, Frontend, or Backend Software Developer roles to build scalable products.",
  },
  {
    icon: Briefcase,
    title: "Engineering Approach",
    description:
      "Focused on clean code, responsive UI design, structured debugging, and honest, continuous learning.",
  },
];

export default function About() {
  const { portfolio, loading } = usePortfolio();
  const { personalInfo } = portfolio;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-zinc-950 text-zinc-100 py-20 lg:py-24 border-b border-zinc-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-indigo-400 text-xs sm:text-sm font-mono uppercase tracking-widest">
            01 // About Me
          </p>
          <h2
            id="about-heading"
            className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            Building Practical Web Applications with the{" "}
            <span className="text-indigo-400">MERN Stack</span>
          </h2>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative */}
          <div className="lg:col-span-7 space-y-5 text-zinc-300 text-base sm:text-[17px] leading-relaxed">
            {loading && personalInfo.aboutParagraphs.length === 0 ? (
              <div className="space-y-4">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-20 rounded-xl bg-zinc-900/60 animate-pulse"
                  />
                ))}
              </div>
            ) : (
              personalInfo.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))
            )}

            {/* Target Roles Pills */}
            {personalInfo.targetRoles?.length > 0 && (
              <div className="pt-4">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                  Target Entry-Level Roles
                </p>
                <div className="flex flex-wrap gap-2">
                  {personalInfo.targetRoles.map((role) => (
                    <span
                      key={role}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-900 border border-zinc-800 text-zinc-300"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Highlight Cards */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/90 hover:border-indigo-500/50 transition"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 shrink-0">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-base">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
