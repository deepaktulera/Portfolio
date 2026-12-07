
import { useState } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Mail,
  MapPin,
  Send,
  Loader2,
} from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";
import { sendContactMessage } from "../services/contactService";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const { portfolio } = usePortfolio();
  const { personalInfo } = portfolio;

  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({
        type: "error",
        message: "Please fill in your name, email address, and message.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await sendContactMessage(form);

      setStatus({
        type: "success",
        message:
          res.data?.message ||
          "Thank you! Your message has been sent successfully.",
      });

      setForm(initialForm);
    } catch (error) {
      const serverMsg = error.response?.data?.message;

      setStatus({
        type: "error",
        message:
          serverMsg ||
          `Could not reach the backend server right now. You can email me directly at ${personalInfo.email}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const linkedinDisplay = (personalInfo.linkedin || "")
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/$/, "");

  const githubDisplay = (personalInfo.github || "")
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/$/, "");

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-zinc-950 text-zinc-100 py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-indigo-400 text-xs sm:text-sm font-mono uppercase tracking-widest">
            07 // Contact
          </p>

          <h2
            id="contact-heading"
            className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight"
          >
            Get In Touch
          </h2>

          <p className="mt-3 text-zinc-400 text-base">
            Actively looking for entry-level Software Developer and Full Stack
            Developer opportunities. Feel free to reach out for roles,
            internships, or project discussions.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email */}
            <a
              href={`mailto:${personalInfo.email}`}
              className="block p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-indigo-500/50 transition group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                  <Mail size={20} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-zinc-400">
                    Email
                  </h3>

                  <p className="text-base font-medium text-white group-hover:text-indigo-400 transition truncate">
                    {personalInfo.email}
                  </p>
                </div>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="block p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-indigo-500/50 transition group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                  <img
                    src="/linkedin.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-5 h-5"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-zinc-400">
                    LinkedIn
                  </h3>

                  <p className="text-base font-medium text-white group-hover:text-cyan-400 transition truncate">
                    {linkedinDisplay}
                  </p>
                </div>
              </div>
            </a>

            {/* GitHub */}
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="block p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-indigo-500/50 transition group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center">
                  <img
                    src="/github.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-5 h-5 invert"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-zinc-400">
                    GitHub
                  </h3>

                  <p className="text-base font-medium text-white group-hover:text-indigo-400 transition truncate">
                    {githubDisplay}
                  </p>
                </div>
              </div>
            </a>

            {/* Location */}
            <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <MapPin size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-zinc-400">
                    Location
                  </h3>

                  <p className="text-base font-medium text-white">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 space-y-5 p-6 sm:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="block mb-2 text-xs font-mono uppercase tracking-wider text-zinc-400"
                >
                  Full Name *
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-xl bg-zinc-950 px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none border border-zinc-800 focus:border-indigo-500 transition"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="block mb-2 text-xs font-mono uppercase tracking-wider text-zinc-400"
                >
                  Email Address *
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-zinc-950 px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none border border-zinc-800 focus:border-indigo-500 transition"
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label
                htmlFor="contact-subject"
                className="block mb-2 text-xs font-mono uppercase tracking-wider text-zinc-400"
              >
                Subject
              </label>

              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Job Opportunity / Collaboration / Inquiry"
                className="w-full rounded-xl bg-zinc-950 px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none border border-zinc-800 focus:border-indigo-500 transition"
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="contact-message"
                className="block mb-2 text-xs font-mono uppercase tracking-wider text-zinc-400"
              >
                Message *
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full rounded-xl bg-zinc-950 px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none border border-zinc-800 focus:border-indigo-500 transition resize-none"
              />
            </div>

            {/* Status Message */}
            {status.message && (
              <div
                role="alert"
                className={`flex items-start gap-2.5 p-3.5 rounded-xl text-sm border ${
                  status.type === "success"
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                    : "bg-red-500/10 border-red-500/30 text-red-300"
                }`}
              >
                {status.type === "success" ? (
                  <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                )}

                <span>{status.message}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white transition px-6 py-3 rounded-xl font-semibold text-sm sm:text-base shadow-lg shadow-indigo-600/20"
            >
              {submitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}