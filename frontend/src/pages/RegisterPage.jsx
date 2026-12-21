import {useState} from "react";
import {Link} from "react-router-dom";
import {motion} from "framer-motion";
import {toast} from "react-toastify";
import {SPORTS_GOOGLE_FORM_URL, EVENT_DATES_SHORT} from "../config/registration";
import {SPORT_COORDINATORS_DIRECTORY} from "../config/coordinators";

const RegisterPage = () => {
  const [copiedLink, setCopiedLink] = useState(false);

  const copyToClipboard = (text) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
      setCopiedLink(true);
      toast.success("Google Form link copied to clipboard!");
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-pink-500/10 to-transparent rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/5 to-transparent rounded-full blur-3xl animate-bounce"></div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className="relative z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/home" className="flex items-center gap-3">
            <img
              src="/zenith-logo.svg"
              alt="Zenith"
              className="h-10 w-10 md:h-12 md:w-12"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
            <span className="text-white font-bold text-xl md:text-2xl">
              ZENITH <span className="text-purple-400">'26</span>
            </span>
          </Link>
          <Link
            to="/home"
            className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white text-sm transition-all"
          >
            ← Back to Home
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-100px)] px-6 py-12">
        <motion.div
          initial={{opacity: 0, y: 30}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8}}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Registration Open Badge */}
          <motion.div
            initial={{scale: 0}}
            animate={{scale: 1}}
            transition={{delay: 0.2, type: "spring"}}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full border border-green-500/30 mb-8"
          >
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span className="text-green-300 text-sm font-medium">
              Registration Now Open! 🎉
            </span>
          </motion.div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              ZENITH 2026-27
            </span>
            <br />
            <span className="text-white/90">Registrations Are Live!</span>
          </h1>

          {/* Subtitle */}
          <p className="text-gray-400 text-lg md:text-xl mb-6 max-w-2xl mx-auto leading-relaxed">
            Join the biggest sports fest of SGGSIE&T! Register now for your favorite sports.
          </p>

          {/* Event Date Badge */}
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full border border-purple-500/30 mb-8">
            <svg
              className="w-5 h-5 text-purple-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="text-purple-300 font-semibold">
              {EVENT_DATES_SHORT}
            </span>
          </div>

          {/* Sports Registration CTA */}
          <motion.div
            initial={{opacity: 0, scale: 0.9}}
            animate={{opacity: 1, scale: 1}}
            transition={{delay: 0.3, duration: 0.5}}
            className="mb-12 px-8 py-8 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl border border-purple-500/20 space-y-6"
          >
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                🏆 Sports Registration Open!
              </h2>
              <p className="text-gray-300 text-lg">
                Choose from 14 exciting sports including Cricket, Football, Basketball (5x5 &amp; 3x3), Volleyball, and more!
              </p>
            </div>
            
            {/* Register Button - Google Form */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href={SPORTS_GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg rounded-xl hover:scale-105 transition-transform shadow-lg shadow-purple-500/50"
              >
                <span>Register Now (Google Form)</span>
                <span>↗</span>
              </a>
              <Link
                to="/sports"
                className="inline-flex items-center gap-2 px-6 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-base rounded-xl transition-all"
              >
                View All Sports &amp; Fees →
              </Link>
            </div>

            {/* Copyable Google Form URL */}
            <div className="max-w-lg mx-auto">
              <div className="flex items-center justify-between gap-2 bg-black/50 border border-purple-500/30 rounded-xl px-4 py-2.5">
                <span className="text-xs sm:text-sm text-purple-300 font-mono truncate select-all">
                  {SPORTS_GOOGLE_FORM_URL}
                </span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(SPORTS_GOOGLE_FORM_URL)}
                  className="shrink-0 px-3 py-1 bg-purple-500/20 hover:bg-purple-500/30 text-purple-200 border border-purple-500/30 rounded-lg text-xs font-semibold transition-colors"
                >
                  {copiedLink ? "✓ Copied" : "Copy"}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Marathon Registration - CLOSED */}
          <motion.div
            initial={{opacity: 0, y: 30}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.4, duration: 0.8}}
            className="mb-12 bg-gradient-to-br from-gray-800/20 via-gray-900/30 to-black/40 border border-gray-600/30 rounded-3xl p-8 md:p-12 max-w-3xl mx-auto backdrop-blur-sm relative overflow-hidden"
          >
            {/* CLOSED Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 rounded-full border border-red-500/40 mb-6 relative">
              <span className="w-2 h-2 bg-red-400 rounded-full"></span>
              <span className="text-red-300 text-sm font-bold uppercase tracking-wider">
                Registration Closed
              </span>
            </div>

            {/* Marathon Icon */}
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-4xl">🏃</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-gray-300 to-gray-400 bg-clip-text text-transparent">
                Zenith Marathon 2026-27
              </span>
            </h2>

            <p className="text-gray-400 text-lg mb-6 max-w-xl mx-auto leading-relaxed">
              Registrations for the 5K Marathon (01 Nov 2026) are now closed. Explore all 14 Zenith sports events open for December 26-28, 2026!
            </p>

            {/* Marathon Details Grid */}
            <div className="grid sm:grid-cols-3 gap-4 mb-8 max-w-2xl mx-auto">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <div className="text-3xl mb-2">📅</div>
                <div className="text-gray-400 font-bold text-sm mb-1">Date</div>
                <div className="text-white text-sm">01 Nov 2026</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <div className="text-3xl mb-2">🏃</div>
                <div className="text-gray-400 font-bold text-sm mb-1">Distance</div>
                <div className="text-white text-sm">5 KM Run</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <div className="text-3xl mb-2">🔒</div>
                <div className="text-gray-400 font-bold text-sm mb-1">Status</div>
                <div className="text-red-300 font-bold text-sm">Closed</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                type="button"
                disabled
                className="inline-flex items-center gap-3 px-8 py-4 bg-gray-700/70 border border-gray-600/60 rounded-xl text-gray-300 font-bold text-lg cursor-not-allowed opacity-80"
              >
                <span>Marathon Registration Closed</span>
              </button>

              <Link
                to="/marathon-event"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/20 rounded-xl text-gray-300 font-semibold transition-all"
              >
                <span>View Event Details</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </div>
          </motion.div>

          {/* Featured Sports */}
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{delay: 0.8}}
            className="mt-16"
          >
            <h3 className="text-gray-400 text-sm uppercase tracking-wider mb-6">
              All 14 Sports Open • 26, 27, 28 December 2026
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                {icon: "🏏", name: "Cricket"},
                {icon: "⚽", name: "Football"},
                {icon: "🏀", name: "Basketball (5x5 & 3x3)"},
                {icon: "🏐", name: "Volleyball"},
                {icon: "🏸", name: "Badminton"},
                {icon: "🤼", name: "Kabaddi"},
                {icon: "🏃", name: "Athletics"},
              ].map((sport, index) => (
                <motion.div
                  key={sport.name}
                  initial={{opacity: 0, y: 20}}
                  animate={{opacity: 1, y: 0}}
                  transition={{delay: 0.9 + index * 0.1}}
                  className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-colors cursor-default"
                >
                  <span>{sport.icon}</span>
                  <span className="text-gray-400 text-sm">{sport.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Student Event Coordinators Contact Directory */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.9}}
            className="mt-16 text-left"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                📞 Student Event Coordinators
              </h3>
              <p className="text-gray-400 text-sm">
                Reach out to the student coordinators below for sport-specific queries
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SPORT_COORDINATORS_DIRECTORY.map((entry) => (
                <div
                  key={entry.sport}
                  className="bg-white/5 backdrop-blur-sm border border-purple-500/20 hover:border-purple-400/40 rounded-xl p-4 transition-colors"
                >
                  <h4 className="text-base font-bold text-purple-300 mb-2.5">
                    {entry.sport}
                  </h4>
                  <div className="space-y-2">
                    {entry.coordinators.map((coord) => (
                      <div
                        key={`${entry.sport}-${coord.phone}`}
                        className="flex items-center justify-between gap-2 text-sm"
                      >
                        <span className="text-gray-200 font-medium">
                          {coord.name}
                        </span>
                        <a
                          href={`tel:+91${coord.phone}`}
                          className="shrink-0 text-purple-300 hover:text-purple-200 font-mono text-xs"
                        >
                          📱 {coord.displayPhone}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="relative z-10 text-center py-6 border-t border-white/5">
        <p className="text-gray-500 text-sm">
          © 2026 Zenith - SGGSIE&T Sports Fest. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
