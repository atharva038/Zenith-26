import { motion, AnimatePresence } from "framer-motion";

export default function SportModal({ isOpen, onClose, sport, onRegister, isRegistrationOpen = true, registrationMessage = "Coming Soon" }) {
  if (!sport) return null;

  const handleRegisterClick = () => {
    if (onRegister && isRegistrationOpen) {
      onRegister(sport);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal - Responsive */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={onClose}
          >
              <div
                onClick={(e) => e.stopPropagation()}
                onWheel={(e) => e.stopPropagation()}
                className="bg-gradient-to-br from-black via-gray-900 to-black 
                             border-2 border-[#ffb36a] 
                             rounded-lg sm:rounded-xl md:rounded-2xl 
                             max-w-2xl w-full max-h-[90vh]
                             shadow-2xl shadow-[#ffb36a]/20 flex flex-col"
                style={{ overflow: "hidden" }}
              >
              {/* Header - Fixed */}
              <div
                className="relative flex-shrink-0
                             p-4 pb-3 sm:p-6 sm:pb-4 md:p-8 md:pb-6 
                             border-b border-[#ffb36a]/30"
              >
                <button
                  onClick={onClose}
                  className="absolute 
                             top-3 right-3 sm:top-4 sm:right-4 md:top-6 md:right-6 
                             text-gray-400 hover:text-[#ffb36a] transition-colors 
                             text-xl sm:text-2xl font-bold 
                             w-6 h-6 sm:w-8 sm:h-8 
                             flex items-center justify-center"
                  aria-label="Close modal"
                >
                  ×
                </button>

                <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
                  <span className="text-3xl sm:text-5xl md:text-6xl">
                    {sport.icon}
                  </span>
                  <div>
                    <h2
                      className="text-2xl sm:text-3xl md:text-4xl 
                                   font-black text-transparent bg-clip-text 
                                   bg-gradient-to-r from-[#ffb36a] to-[#ff8b1f]"
                    >
                      {sport.name}
                    </h2>
                    <p className="text-gray-400 text-xs sm:text-sm mt-0.5 sm:mt-1">
                      {sport.tagline}
                    </p>
                  </div>
                </div>
              </div>

              {/* Scrollable Content */}
              <div 
                className="flex-1 p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-5 md:space-y-6 custom-scrollbar"
                style={{
                  overflowY: "auto",
                  overflowX: "hidden",
                  maxHeight: "calc(90vh - 150px)",
                }}
              >
                {/* Description */}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#ffb36a] mb-1.5 sm:mb-2">
                    About
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                    {sport.description}
                  </p>
                </div>

                {/* Event Details - Responsive Grid */}
                <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4">
                  <div
                    className="bg-black/50 rounded-md sm:rounded-lg 
                                 p-2 sm:p-3 md:p-4 
                                 border border-[#ffb36a]/20"
                  >
                    <p className="text-gray-400 text-[10px] sm:text-xs md:text-sm mb-0.5 sm:mb-1">
                      Date
                    </p>
                    <p className="text-white font-semibold text-xs sm:text-sm md:text-base">
                      {sport.date}
                    </p>
                  </div>
                  <div
                    className="bg-black/50 rounded-md sm:rounded-lg 
                                 p-2 sm:p-3 md:p-4 
                                 border border-[#ffb36a]/20"
                  >
                    <p className="text-gray-400 text-[10px] sm:text-xs md:text-sm mb-0.5 sm:mb-1">
                      Team Size
                    </p>
                    <p className="text-white font-semibold text-xs sm:text-sm md:text-base">
                      {sport.teamSize}
                    </p>
                  </div>
                  <div
                    className="bg-black/50 rounded-md sm:rounded-lg 
                                 p-2 sm:p-3 md:p-4 
                                 border border-[#ffb36a]/20"
                  >
                    <p className="text-gray-400 text-[10px] sm:text-xs md:text-sm mb-0.5 sm:mb-1">
                      Registration Status
                    </p>
                    <p
                      className={`font-semibold text-xs sm:text-sm md:text-base capitalize ${
                        sport.registrationStatus === "coming soon"
                          ? "text-yellow-400"
                          : sport.registrationStatus === "open"
                            ? "text-green-400"
                            : sport.registrationStatus === "closed"
                              ? "text-red-400"
                              : "text-white"
                      }`}
                    >
                      {sport.registrationStatus || "Coming Soon"}
                    </p>
                  </div>
                  <div
                    className="bg-black/50 rounded-md sm:rounded-lg 
                                 p-2 sm:p-3 md:p-4 
                                 border border-[#ffb36a]/20"
                  >
                    <p className="text-gray-400 text-[10px] sm:text-xs md:text-sm mb-0.5 sm:mb-1">
                      Registration Fee
                    </p>
                    <p className="text-white font-semibold text-xs sm:text-sm md:text-base">
                      {sport.registrationFee}
                    </p>
                  </div>
                </div>

                {/* Rules - Responsive */}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#ffb36a] mb-2 sm:mb-3">
                    Event Rules
                  </h3>
                  <ul className="space-y-1.5 sm:space-y-2">
                    {sport.rules.map((rule, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-1.5 sm:gap-2 text-gray-300 text-sm sm:text-base"
                      >
                        <span className="text-[#ffb36a] mt-0.5 sm:mt-1">•</span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Coordinators Section - Responsive */}
                {sport.coordinators && sport.coordinators.length > 0 && (
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#ffb36a] mb-2 sm:mb-3">
                      Student Coordinators
                    </h3>
                    <div className="space-y-2 sm:space-y-3">
                      {sport.coordinators.map((coordinator, index) => {
                        const rawPhone = (coordinator.phone || coordinator.contact || "").replace(/\s+/g, "");
                        const displayPhone = coordinator.displayPhone || coordinator.phone || coordinator.contact;
                        return (
                          <div
                            key={index}
                            className="flex items-center justify-between 
                                       bg-black/50 rounded-md sm:rounded-lg 
                                       p-2.5 sm:p-3 md:p-4 
                                       border border-[#ffb36a]/20 
                                       hover:border-[#ffb36a]/40 transition-colors"
                          >
                            <div className="flex items-center gap-2 sm:gap-3">
                              <div
                                className="w-8 h-8 sm:w-10 sm:h-10 
                                           bg-gradient-to-br from-[#ffb36a] to-[#ff8b1f] 
                                           rounded-full flex items-center justify-center 
                                           text-black font-bold text-xs sm:text-sm 
                                           flex-shrink-0"
                              >
                                {coordinator.name.charAt(0)}
                              </div>
                              <div>
                                <p className="text-xs sm:text-sm font-semibold text-white">
                                  {coordinator.name}
                                </p>
                                <a
                                  href={`tel:+91${rawPhone}`}
                                  className="text-[10px] sm:text-xs text-[#ffb36a] hover:text-[#ff8b1f] 
                                           transition-colors flex items-center gap-1"
                                >
                                  <span>📱</span> +91 {displayPhone}
                                </a>
                              </div>
                            </div>
                            <a
                              href={`tel:+91${rawPhone}`}
                              className="px-2.5 sm:px-3 md:px-4 
                                         py-1.5 sm:py-2 
                                         bg-[#ffb36a]/10 hover:bg-[#ffb36a]/20 
                                         border border-[#ffb36a]/30 
                                         rounded-md sm:rounded-lg 
                                         text-[#ffb36a] 
                                         text-[10px] sm:text-xs 
                                         font-semibold transition-all 
                                         flex-shrink-0"
                            >
                              Call
                            </a>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* CTA Buttons - Responsive */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 pt-2 sm:pt-4">
                  <button
                    onClick={
                      isRegistrationOpen && sport.registrationStatus === "open"
                        ? handleRegisterClick
                        : undefined
                    }
                    disabled={!isRegistrationOpen || sport.registrationStatus !== "open"}
                    className={`flex-1 font-bold 
                                    py-2.5 sm:py-3 px-4 sm:px-6 
                                    text-sm sm:text-base
                                    rounded-md sm:rounded-lg 
                                    transition-all duration-300 
                                    ${
                                      isRegistrationOpen && sport.registrationStatus === "open"
                                        ? "bg-gradient-to-r from-[#ffb36a] to-[#ff8b1f] text-black hover:scale-105 shadow-lg shadow-[#ffb36a]/30"
                                        : "bg-gradient-to-r from-yellow-600 to-yellow-500 text-white cursor-not-allowed opacity-80"
                                    }`}
                  >
                    {isRegistrationOpen && sport.registrationStatus === "open"
                      ? "Register Now"
                      : registrationMessage || "Coming Soon"}
                  </button>
                  <button
                    onClick={onClose}
                    className="flex-1 border-2 border-[#ffb36a] text-[#ffb36a] 
                                    font-bold 
                                    py-2.5 sm:py-3 px-4 sm:px-6 
                                    text-sm sm:text-base
                                    rounded-md sm:rounded-lg 
                                    hover:bg-[#ffb36a]/10 transition-colors duration-300"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}

      {/* Minimal Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 179, 106, 0.3) transparent;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 179, 106, 0.3);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 179, 106, 0.5);
        }
      `}</style>
    </AnimatePresence>
  );
}
