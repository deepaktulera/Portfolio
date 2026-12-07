import { Briefcase, Calendar, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

export default function Experience() {
  const { portfolio, loading } = usePortfolio();
  const { experiences } = portfolio;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-zinc-950 text-zinc-100 py-20 lg:py-24 border-b border-zinc-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-indigo-400 text-xs sm:text-sm font-mono uppercase tracking-widest">
            03 // Professional Experience
          </p>
          <h2
            id="experience-heading"
            className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            Work Experience
          </h2>
          <p className="mt-3 text-zinc-400 text-base">
            Prior operational experience in quality compliance and safety standards
            that built strong discipline, documentation accuracy, and accountability.
          </p>
        </div>

        {loading && experiences.length === 0 ? (
          <div className="mt-12 h-64 rounded-2xl bg-zinc-900/50 border border-zinc-800 animate-pulse" />
        ) : (
          <div className="mt-12 space-y-6">
            {experiences.map((exp) => (
              <article
                key={exp.id || exp.company}
                className="rounded-2xl bg-zinc-900/50 border border-zinc-800/90 p-6 sm:p-8 hover:border-zinc-700 transition"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 pb-6 border-b border-zinc-800/80">
                  <div>
                    {exp.type && (
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-medium mb-3">
                        <ShieldCheck size={14} />
                        <span>{exp.type}</span>
                      </div>
                    )}
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {exp.position}{" "}
                      {exp.department && (
                        <span className="text-zinc-400 font-medium">
                          — {exp.department}
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-base sm:text-lg font-medium text-indigo-400 flex items-center gap-2">
                      <Briefcase size={17} />
                      <span>{exp.company}</span>
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col gap-2 text-sm text-zinc-400 lg:text-right shrink-0">
                    <span className="inline-flex items-center gap-1.5 lg:justify-end font-mono text-zinc-200">
                      <Calendar size={15} className="text-indigo-400" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 lg:justify-end">
                      <MapPin size={15} className="text-zinc-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {exp.summary && (
                  <p className="mt-5 text-zinc-300 text-sm sm:text-base leading-relaxed">
                    {exp.summary}
                  </p>
                )}

                {exp.responsibilities?.length > 0 && (
                  <div className="mt-5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                      Key Responsibilities &amp; Transferable Strengths
                    </h4>
                    <ul className="grid md:grid-cols-2 gap-3">
                      {exp.responsibilities.map((item, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2.5 text-sm text-zinc-300 bg-zinc-950/70 border border-zinc-800/70 rounded-xl p-3.5"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-indigo-400 shrink-0 mt-0.5"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
