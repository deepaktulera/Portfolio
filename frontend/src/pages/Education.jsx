import { Award, BookOpen, Calendar, GraduationCap } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

export default function Education() {
  const { portfolio, loading } = usePortfolio();
  const { educationList } = portfolio;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="bg-zinc-950 text-zinc-100 py-20 lg:py-24 border-b border-zinc-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-indigo-400 text-xs sm:text-sm font-mono uppercase tracking-widest">
            04 // Education
          </p>
          <h2
            id="education-heading"
            className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            Academic Background
          </h2>
          <p className="mt-3 text-zinc-400 text-base">
            Formal computer applications education building a strong foundation in
            programming, databases, and software engineering.
          </p>
        </div>

        {loading && educationList.length === 0 ? (
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            {[1, 2].map((n) => (
              <div
                key={n}
                className="h-56 rounded-2xl bg-zinc-900/50 border border-zinc-800 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            {educationList.map((edu) => (
              <article
                key={edu.id || edu.degree}
                className={`rounded-2xl p-6 sm:p-7 border transition ${
                  edu.highlight
                    ? "bg-gradient-to-b from-indigo-950/25 to-zinc-900/60 border-indigo-500/35"
                    : "bg-zinc-900/50 border-zinc-800/90 hover:border-zinc-700"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                    <GraduationCap size={24} />
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      edu.highlight
                        ? "bg-emerald-500/15 border border-emerald-500/30 text-emerald-300"
                        : "bg-zinc-800 border border-zinc-700 text-zinc-300"
                    }`}
                  >
                    {edu.status}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-white">
                  {edu.degree}
                </h3>

                <p className="mt-1.5 text-indigo-400 font-medium flex items-center gap-2 text-sm sm:text-base">
                  <BookOpen size={16} />
                  <span>{edu.institution}</span>
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-zinc-950 border border-zinc-800 font-mono">
                    <Calendar size={14} className="text-indigo-400" />
                    {edu.period}
                  </span>

                  {edu.score && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-200 font-medium">
                      <Award size={14} className="text-cyan-400" />
                      Percentage: {edu.score}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                  {edu.details}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
