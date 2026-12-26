import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { SPORTS_GOOGLE_FORM_URL, EVENT_DATES_SHORT } from "../config/registration";

const SportsRegistrationRedirect = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.location.replace(SPORTS_GOOGLE_FORM_URL);
  }, []);

  const handleCopy = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(SPORTS_GOOGLE_FORM_URL);
      setCopied(true);
      toast.success("Registration link copied to clipboard!");
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-lg w-full bg-zinc-900/90 border border-orange-500/30 rounded-3xl p-8 text-center shadow-2xl shadow-orange-500/10 space-y-6"
      >
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-400 text-black flex items-center justify-center text-3xl shadow-lg shadow-orange-500/30">
          🏆
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-[#ffb36a] to-[#ff8b1f] bg-clip-text text-transparent">
            Redirecting to Registration Form
          </h1>
          <p className="text-gray-300 text-sm sm:text-base">
            ZENITH 2026-27 • {EVENT_DATES_SHORT}
          </p>
          <p className="text-gray-400 text-xs sm:text-sm">
            If you are not redirected automatically, click the button below to open the official Google Form.
          </p>
        </div>

        <a
          href={SPORTS_GOOGLE_FORM_URL}
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-black bg-gradient-to-r from-[#ffb36a] via-[#ff8b1f] to-[#ea580c] hover:scale-[1.02] transition-transform shadow-lg shadow-orange-500/30"
        >
          <span>Open Google Form</span>
          <span>↗</span>
        </a>

        <div className="flex items-center justify-between gap-2 bg-black/60 border border-orange-500/25 rounded-xl px-4 py-2.5">
          <span className="text-xs sm:text-sm text-orange-300 font-mono truncate select-all">
            {SPORTS_GOOGLE_FORM_URL}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="shrink-0 px-3 py-1 bg-orange-500/20 hover:bg-orange-500/30 text-orange-300 border border-orange-500/30 rounded-lg text-xs font-semibold transition-colors"
          >
            {copied ? "✓ Copied" : "Copy"}
          </button>
        </div>

        <div className="flex justify-center gap-4 pt-2 text-sm">
          <Link to="/sports" className="text-orange-400 hover:text-orange-300 font-medium">
            ← View All Sports
          </Link>
          <span className="text-gray-600">|</span>
          <Link to="/home" className="text-gray-400 hover:text-white font-medium">
            Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default SportsRegistrationRedirect;
