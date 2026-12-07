import {
  Code2,
  Database,
  Layout,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

const iconMap = {
  Layout,
  Server,
  Database,
  Code2,
  Wrench,
  Sparkles,
};

const accentStyles = {
  indigo: {
    iconWrap: "bg-indigo-500/10 border-indigo-500/25 text-indigo-400",
    badgeHover: "hover:border-indigo-500/50 hover:text-indigo-200",
  },
  cyan: {
    iconWrap: "bg-cyan-500/10 border-cyan-500/25 text-cyan-400",
    badgeHover: "hover:border-cyan-500/50 hover:text-cyan-200",
  },
  emerald: {
    iconWrap: "bg-emerald-500/10 border-emerald-500/25 text-emerald-400",
    badgeHover: "hover:border-emerald-500/50 hover:text-emerald-200",
  },
  violet: {
    iconWrap: "bg-violet-500/10 border-violet-500/25 text-violet-400",
    badgeHover: "hover:border-violet-500/50 hover:text-violet-200",
  },
  amber: {
    iconWrap: "bg-amber-500/10 border-amber-500/25 text-amber-400",
    badgeHover: "hover:border-amber-500/50 hover:text-amber-200",
  },
  sky: {
    iconWrap: "bg-sky-500/10 border-sky-500/25 text-sky-400",
    badgeHover: "hover:border-sky-500/50 hover:text-sky-200",
  },
};

export default function Skills() {
  const { portfolio, loading } = usePortfolio();
  const { skillCategories } = portfolio;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-zinc-950 text-zinc-100 py-20 lg:py-24 border-b border-zinc-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-indigo-400 text-xs sm:text-sm font-mono uppercase tracking-widest">
            02 // Technical Skills
          </p>
          <h2
            id="skills-heading"
            className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            Technologies &amp; Development Toolkit
          </h2>
          <p className="mt-3 text-zinc-400 text-base">
            Categorized across frontend interfaces, backend REST APIs, database
            persistence, developer tooling, and foundational explorations.
          </p>
        </div>

        {loading && skillCategories.length === 0 ? (
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-56 rounded-2xl bg-zinc-900/50 border border-zinc-800 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category) => {
              const Icon = iconMap[category.icon] || Code2;
              const style = accentStyles[category.accent] || accentStyles.indigo;

              return (
                <div
                  key={category.id || category.title}
                  className="flex flex-col justify-between p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/90 hover:border-zinc-700 transition"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2.5 rounded-xl border ${style.iconWrap}`}
                        >
                          <Icon size={20} />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white">
                            {category.title}
                          </h3>
                          <p className="text-xs text-zinc-400 mt-0.5">
                            {category.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {category.note && (
                      <div className="mt-3 inline-block px-2.5 py-0.5 rounded-md bg-sky-500/10 border border-sky-500/20 text-[11px] font-mono text-sky-300">
                        {category.note}
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2">
                      {category.skills?.map((skill) => (
                        <div
                          key={skill.name}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-zinc-200 transition ${style.badgeHover}`}
                        >
                          <span className="font-medium">{skill.name}</span>
                          {skill.tag && (
                            <span className="text-[11px] text-zinc-500 font-mono">
                              {skill.tag}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
