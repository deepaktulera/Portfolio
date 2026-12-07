
import {
  AlertTriangle,
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { usePortfolio } from "../context/PortfolioContext";

export default function Hero() {
  const { portfolio, loading, error } = usePortfolio();
  const { personalInfo } = portfolio;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      aria-label="Hero Introduction"
      className="relative overflow-hidden bg-zinc-950 text-zinc-100 pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-zinc-900"
    >
      {/* Subtle Ambient Background Accents */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {error && (
          <div className="mb-8 flex items-center gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-sm">
            <AlertTriangle size={18} className="text-amber-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Column */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            {/* Availability Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs sm:text-sm font-medium mb-6">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{personalInfo.availabilityBadge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-300 bg-clip-text text-transparent">
                {personalInfo.fullName}
              </span>
            </h1>

            <p className="mt-4 text-xl sm:text-2xl font-semibold text-zinc-200 flex items-center justify-center lg:justify-start gap-2.5">
              <span>{personalInfo.title}</span>
              <span className="text-zinc-600">|</span>
              <span className="text-indigo-400 text-lg sm:text-xl font-medium">
                MERN Stack
              </span>
            </p>

            {loading && !personalInfo.heroIntro ? (
              <div className="mt-5 space-y-2.5 max-w-2xl mx-auto lg:mx-0">
                <div className="h-5 rounded-lg bg-zinc-900 animate-pulse w-full" />
                <div className="h-5 rounded-lg bg-zinc-900 animate-pulse w-5/6" />
              </div>
            ) : (
              <p className="mt-5 text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {personalInfo.heroIntro}
              </p>
            )}

            {/* Location & Quick Context */}
            <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={15} className="text-indigo-400" />
                {personalInfo.location}
              </span>
              <span className="hidden sm:inline text-zinc-700">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles size={15} className="text-cyan-400" />
                {personalInfo.educationBadge}
              </span>
            </div>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-indigo-600/25 transition"
              >
                View Projects
                <ArrowRight size={18} />
              </button>

              <a
                href={personalInfo.resumePath}
                download={personalInfo.resumeFileName}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-sm sm:text-base border border-zinc-700 hover:border-indigo-500/60 transition"
              >
                <Download size={18} className="text-indigo-400" />
                Download Resume
              </a>

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white font-medium text-sm sm:text-base transition"
              >
                <Mail size={17} />
                Contact Me
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-8 pt-6 border-t border-zinc-900 flex items-center justify-center lg:justify-start gap-4">
              <span className="text-xs uppercase tracking-wider text-zinc-500 font-semibold">
                Connect:
              </span>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-indigo-500/60 text-zinc-300 hover:text-white text-sm font-medium transition"
              >
                <img
                  src="/github.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-[17px] h-[17px] invert"
                />
                GitHub
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-indigo-500/60 text-zinc-300 hover:text-white text-sm font-medium transition"
              >
                <img
                  src="/linkedin.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-[17px] h-[17px]"
                />
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right Column: Portrait */}
          <motion.div
            className="flex-shrink-0 flex justify-center"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <div className="relative group">
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-indigo-500/40 via-cyan-500/20 to-transparent blur-xl opacity-75 group-hover:opacity-100 transition duration-500" />

              <div className="relative rounded-3xl p-2 bg-zinc-900/90 border border-zinc-800 shadow-2xl">
                <img
                  src="/profile.jpg"
                  alt={`${personalInfo.fullName} — Full Stack MERN Developer`}
                  width="380"
                  height="380"
                  className="w-60 h-60 sm:w-72 sm:h-72 lg:w-[360px] lg:h-[360px] rounded-2xl object-cover object-top"
                />

                <div className="mt-2.5 px-3 py-2 rounded-xl bg-zinc-950/90 border border-zinc-800/80 flex items-center justify-between text-xs">
                  <span className="font-mono text-zinc-300">MERN Stack</span>
                  <span className="text-emerald-400 font-medium">
                    ● Ready for Opportunities
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}