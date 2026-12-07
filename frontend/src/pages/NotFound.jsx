import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center px-6 text-center">
      <p className="text-indigo-400 font-mono text-sm uppercase tracking-widest">
        Error 404
      </p>
      <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-white">
        Page Not Found
      </h1>
      <p className="mt-4 text-zinc-400 max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition"
      >
        <ArrowLeft size={18} />
        Back to Portfolio
      </Link>
    </div>
  );
};

export default NotFound;
