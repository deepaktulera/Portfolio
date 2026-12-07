
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Mail, ArrowUp } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

const quickLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
  { label: "Education", id: "education" },
  { label: "Projects", id: "projects" },
  { label: "Certifications", id: "certifications" },
  { label: "Contact", id: "contact" },
];

export default function Footer() {
  const { portfolio } = usePortfolio();
  const { personalInfo } = portfolio;

  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigate = (id) => {
    if (location.pathname === "/") {
      const el = document.getElementById(id);

      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    navigate(`/#${id}`);
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/80 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">

        {/* Footer Top Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-zinc-900">

          {/* Personal Information */}
          <div>
            <div className="flex items-center gap-2.5">

              <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 text-white font-bold text-xs flex items-center justify-center">
                {personalInfo.shortLogo}
              </span>

              <span className="text-lg font-bold text-white">
                {personalInfo.fullName}
              </span>

            </div>

            <p className="text-sm text-zinc-400 mt-2 max-w-md">
              {personalInfo.subtitle} — Based in {personalInfo.location}.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">

            {/* GitHub */}
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:text-white hover:border-indigo-500/60 transition"
            >
              <img
                src="/github.svg"
                alt=""
                aria-hidden="true"
                className="w-[19px] h-[19px] invert"
              />
            </a>

            {/* LinkedIn */}
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:text-white hover:border-indigo-500/60 transition"
            >
              <img
                src="/linkedin.svg"
                alt=""
                aria-hidden="true"
                className="w-[19px] h-[19px]"
              />
            </a>

            {/* Email */}
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Send Email"
              className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:text-white hover:border-indigo-500/60 transition"
            >
              <Mail size={19} />
            </a>

            {/* Back to Top */}
            <button
              type="button"
              onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })
              }
              aria-label="Back to top"
              className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:text-indigo-400 hover:border-indigo-500/60 transition"
            >
              <ArrowUp size={19} />
            </button>

          </div>
        </div>

        {/* Quick Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-sm">

          <div className="flex flex-wrap gap-x-5 gap-y-2">

            {quickLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className="text-zinc-400 hover:text-indigo-400 transition"
              >
                {item.label}
              </button>
            ))}

            <Link
              to="/admin"
              className="text-zinc-500 hover:text-zinc-300 transition"
            >
              Admin
            </Link>

          </div>

          {/* Copyright */}
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} {personalInfo.fullName}. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  );
}