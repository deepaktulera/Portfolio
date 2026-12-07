import { Award, BadgeCheck, Calendar, Globe } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

export default function Certifications() {
  const { portfolio, loading } = usePortfolio();
  const { certifications } = portfolio;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="bg-zinc-950 text-zinc-100 py-20 lg:py-24 border-b border-zinc-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-indigo-400 text-xs sm:text-sm font-mono uppercase tracking-widest">
            06 // Certifications &amp; Training
          </p>
          <h2
            id="certifications-heading"
            className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            Certifications &amp; Internship Training
          </h2>
          <p className="mt-3 text-zinc-400 text-base">
            Structured full-stack training programs and practical web development
            internship experience.
          </p>
        </div>

        {loading && certifications.length === 0 ? (
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-56 rounded-2xl bg-zinc-900/50 border border-zinc-800 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {certifications.map((cert) => {
              const isOngoing = (cert.status || "").toLowerCase() === "ongoing";
              return (
                <article
                  key={cert.id || cert.title}
                  className="flex flex-col justify-between rounded-2xl bg-zinc-900/50 border border-zinc-800/90 hover:border-indigo-500/45 p-6 transition"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                        {isOngoing ? <Award size={20} /> : <BadgeCheck size={20} />}
                      </div>

                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          isOngoing
                            ? "bg-amber-500/15 border border-amber-500/30 text-amber-300"
                            : "bg-emerald-500/15 border border-emerald-500/30 text-emerald-300"
                        }`}
                      >
                        {cert.status}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-white leading-snug">
                      {cert.title}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-indigo-400">
                      {cert.issuer}
                    </p>

                    <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Calendar size={13} className="text-indigo-400" />
                      {cert.period}
                    </span>
                    <span className="inline-flex items-center gap-1 text-zinc-400">
                      <Globe size={13} className="text-zinc-500" />
                      {cert.mode}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
