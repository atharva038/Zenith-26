import {useState, useEffect, useRef, useCallback} from "react";
import {motion, AnimatePresence, useMotionValue, useSpring} from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageLikePoll from "../components/PageLikePoll";
import {
  TEAM_COMMITTEES,
  COMMITTEE_ORDER,
  TEAM_MEMBERS_BY_COMMITTEE,
} from "../config/team";

const TeamPage = () => {
  const [activeCommittee, setActiveCommittee] = useState("ALL");

  // ============ REVEAL CIRCLE STATE ============
  const heroRef = useRef(null);
  const [isInHero, setIsInHero] = useState(false);
  
  // Smooth spring-based mouse following
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 20, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 20, mass: 0.5 });
  const [displayPos, setDisplayPos] = useState({ x: 0, y: 0 });

  // Update display position from spring values
  useEffect(() => {
    const unsubX = smoothX.on("change", (x) => {
      setDisplayPos(prev => ({ ...prev, x }));
    });
    const unsubY = smoothY.on("change", (y) => {
      setDisplayPos(prev => ({ ...prev, y }));
    });
    return () => {
      unsubX();
      unsubY();
    };
  }, [smoothX, smoothY]);

  const committees = TEAM_COMMITTEES;

  const getFilteredCommittees = () => {
    if (activeCommittee === "ALL") {
      return COMMITTEE_ORDER.filter(
        (key) => TEAM_MEMBERS_BY_COMMITTEE[key]?.length > 0,
      );
    }
    return [activeCommittee];
  };

  // ============ MAGNETIC PORTRAITS SYSTEM ============
  
  // Magnetic wrapper - cards respond to cursor proximity
  const MagneticPortrait = ({ children, intensity = 1 }) => {
    const cardRef = useRef(null);
    const [magneticPos, setMagneticPos] = useState({ x: 0, y: 0, rotate: 0 });
    
    const handleMouseMove = useCallback((e) => {
      if (!cardRef.current) return;
      
      const rect = cardRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      // Distance from cursor to card center
      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;
      const distance = Math.sqrt(distX * distX + distY * distY);
      
      // Magnetic pull radius (150px)
      const pullRadius = 150;
      
      if (distance < pullRadius) {
        // Calculate pull strength (stronger when closer)
        const pullStrength = (1 - distance / pullRadius) * intensity;
        
        // Subtle translation toward cursor (max 4px)
        const translateX = (distX / pullRadius) * 4 * pullStrength;
        const translateY = (distY / pullRadius) * 4 * pullStrength;
        
        // Subtle rotation based on cursor position (max 2deg)
        const rotateZ = (distX / pullRadius) * 2 * pullStrength;
        
        setMagneticPos({ x: translateX, y: translateY, rotate: rotateZ });
      } else {
        setMagneticPos({ x: 0, y: 0, rotate: 0 });
      }
    }, [intensity]);
    
    const handleMouseLeave = () => {
      setMagneticPos({ x: 0, y: 0, rotate: 0 });
    };
    
    useEffect(() => {
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [handleMouseMove]);
    
    return (
      <motion.div
        ref={cardRef}
        animate={{
          x: magneticPos.x,
          y: magneticPos.y,
          rotateZ: magneticPos.rotate,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
          mass: 0.5,
        }}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </motion.div>
    );
  };

  // ============ GALLERY ART FRAME COMPONENTS ============

  // Team Head Card - Gallery Art Frame
  const MainCard = ({member, config, index}) => {
    const [isHovered, setIsHovered] = useState(false);
    const dialHref = `tel:${member.phoneNumber.replace(/\s+/g, "")}`;
    
    return (
      <MagneticPortrait intensity={0.8}>
        <motion.div
          initial={{opacity: 0, y: 30}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.5, delay: index * 0.05}}
          className="relative group flex flex-col items-center w-52 md:w-56"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Frame Container */}
          <div className="relative">
            {/* Animated Frame Border - Thin metallic line */}
            <svg 
              className="absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)]"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {/* Animated colored frame */}
              <rect
                x="3" y="3" width="94" height="94"
                rx="10" ry="10"
                fill="none"
                className={`stroke-current ${config.accentColor}`}
                strokeWidth="0.6"
                strokeDasharray="400"
                strokeDashoffset="400"
                style={{
                  transition: 'stroke-dashoffset 0.6s ease-out',
                }}
              />
              {/* Static subtle frame */}
              <rect
                x="3" y="3" width="94" height="94"
                rx="10" ry="10"
                fill="none"
                className="stroke-white/15"
                strokeWidth="0.6"
              />
            </svg>
            
            {/* Glow on hover */}
            <div className={`absolute -inset-1 rounded-xl bg-gradient-to-br ${config.color} opacity-0 group-hover:opacity-20 blur-lg transition-opacity duration-500`} />
            
            {/* Photo Container - soft rounded square */}
            <motion.div
              animate={{scale: isHovered ? 1.02 : 1}}
              transition={{duration: 0.3, ease: "easeOut"}}
              className="relative w-44 h-44 md:w-52 md:h-52 rounded-xl overflow-hidden"
            >
              <img
                src={member.photo}
                alt={`${member.name} - ${member.role}`}
                className={`w-full h-full object-cover ${member.photoPosition || "object-top"} filter saturate-[0.9] brightness-[0.96] group-hover:saturate-100 group-hover:brightness-100 transition-all duration-400`}
                loading="lazy"
              />
              
              {/* Soft vignette */}
              <div className="absolute inset-0 shadow-[inset_0_0_25px_rgba(0,0,0,0.25)]" />
            </motion.div>
          </div>
          
          {/* Name, Role & Phone */}
          <div className="mt-5 text-center opacity-95 group-hover:opacity-100 transition-opacity duration-300">
            <h4 className="text-base md:text-lg font-semibold text-white leading-snug">
              {member.name}
            </h4>
            {member.role && (
              <p className={`mt-1 text-xs md:text-sm font-medium ${config.accentColor} tracking-wide`}>
                {member.role}
              </p>
            )}
            {member.phoneNumber && (
              <a 
                href={dialHref}
                className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-white transition-colors duration-300"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {member.phoneNumber}
              </a>
            )}
          </div>
          
          {/* Frame draw animation on hover */}
          <style>{`
            .group:hover svg rect:first-child {
              stroke-dashoffset: 0 !important;
            }
          `}</style>
        </motion.div>
      </MagneticPortrait>
    );
  };

  // Committee Section
  const CommitteeSection = ({committeeKey, members}) => {
    const config = committees[committeeKey];
    if (!config || !members || members.length === 0) return null;

    return (
      <motion.section
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{duration: 0.8}}
        className="mb-20"
      >
        {/* Committee Header */}
        <motion.div
          initial={{opacity: 0, y: -20}}
          animate={{opacity: 1, y: 0}}
          className="text-center mb-12"
        >
          <h2 className={`text-3xl md:text-5xl font-bold bg-gradient-to-r ${config.color} bg-clip-text text-transparent mb-4`}>
            {config.title}
          </h2>
          <div className={`h-1.5 w-36 mx-auto bg-gradient-to-r ${config.color} rounded-full`} />
        </motion.div>

        {/* Committee Heads Grid */}
        <div className="flex flex-wrap justify-center gap-10 max-w-6xl mx-auto">
          {members.map((member, index) => (
            <MainCard
              key={member._id}
              member={member}
              config={config}
              index={index}
            />
          ))}
        </div>
      </motion.section>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0a0604] to-black text-white">
      {/* Orange ambient glow overlays */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-orange-600/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-amber-600/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-red-600/5 rounded-full blur-[100px]" />
      </div>
      
      <Navbar />

      {/* Page Like Poll */}
      <PageLikePoll pageName="team" />

      {/* ============ REVEAL CIRCLE HERO ============ */}
      <section 
        ref={heroRef}
        className="relative h-screen flex items-center justify-center overflow-hidden bg-black"
        onMouseMove={(e) => {
          if (heroRef.current) {
            const rect = heroRef.current.getBoundingClientRect();
            mouseX.set(e.clientX - rect.left);
            mouseY.set(e.clientY - rect.top);
          }
        }}
        onMouseEnter={(e) => {
          if (heroRef.current) {
            const rect = heroRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            // Instantly set position on enter to avoid animation from corner
            mouseX.set(x);
            mouseY.set(y);
            smoothX.set(x);
            smoothY.set(y);
            setDisplayPos({ x, y });
          }
          setIsInHero(true);
        }}
        onMouseLeave={() => setIsInHero(false)}
      >
        {/* Orange ambient glow for hero */}
        <div className="absolute inset-0 pointer-events-none z-10">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-orange-600/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[300px] bg-amber-500/8 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-red-600/8 rounded-full blur-[100px]" />
        </div>

        {/* Layer 1: Background Image - revealed through feathered circle (Desktop) */}
        <div
          className="absolute inset-0 bg-cover hidden md:block"
          style={{
            backgroundImage: 'url("/img/team-hero.jpg")',
            backgroundPosition: 'center center',
            maskImage: isInHero 
              ? `radial-gradient(circle 160px at ${displayPos.x}px ${displayPos.y}px, black 0%, black 60%, transparent 100%)`
              : `radial-gradient(circle 0px at ${displayPos.x}px ${displayPos.y}px, black 0%, transparent 100%)`,
            WebkitMaskImage: isInHero 
              ? `radial-gradient(circle 160px at ${displayPos.x}px ${displayPos.y}px, black 0%, black 60%, transparent 100%)`
              : `radial-gradient(circle 0px at ${displayPos.x}px ${displayPos.y}px, black 0%, transparent 100%)`,
          }}
        />

        {/* Mobile: Show mobile team image with dark overlay */}
        <div
          className="absolute inset-0 bg-cover md:hidden"
          style={{
            backgroundImage: 'url("/img/team-hero.jpg")',
            backgroundPosition: 'center center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70 md:hidden" />

        {/* Layer 2: Text Content - Always visible */}
        <div className="relative z-20 text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white mb-6"
            style={{ letterSpacing: '-0.02em' }}
          >
            TEAM ZENITH
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="text-lg md:text-2xl font-bold leading-tight max-w-3xl mx-auto fire-text"
          >
            Zenith is the face. The team is the force.
          </motion.p>

          {/* Fire text animation styles */}
          <style>{`
            .fire-text {
              background: linear-gradient(
                to bottom,
                #fff 0%,
                #ffec99 15%,
                #ffcc00 30%,
                #ff9500 50%,
                #ff5e00 70%,
                #ff2200 85%,
                #cc0000 100%
              );
              background-size: 100% 200%;
              -webkit-background-clip: text;
              background-clip: text;
              -webkit-text-fill-color: transparent;
              animation: fire-flicker 1.5s ease-in-out infinite alternate;
              text-shadow: 
                0 0 10px rgba(255, 100, 0, 0.5),
                0 0 20px rgba(255, 80, 0, 0.3),
                0 0 40px rgba(255, 50, 0, 0.2);
              filter: drop-shadow(0 0 8px rgba(255, 120, 0, 0.6));
            }
            
            @keyframes fire-flicker {
              0% {
                background-position: 0% 0%;
                filter: drop-shadow(0 0 8px rgba(255, 120, 0, 0.6)) brightness(1);
              }
              25% {
                filter: drop-shadow(0 0 12px rgba(255, 100, 0, 0.7)) brightness(1.05);
              }
              50% {
                background-position: 0% 30%;
                filter: drop-shadow(0 0 6px rgba(255, 80, 0, 0.5)) brightness(0.98);
              }
              75% {
                filter: drop-shadow(0 0 10px rgba(255, 120, 0, 0.65)) brightness(1.02);
              }
              100% {
                background-position: 0% 15%;
                filter: drop-shadow(0 0 14px rgba(255, 140, 0, 0.8)) brightness(1.1);
              }
            }
          `}</style>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-base md:text-lg text-white/60 tracking-[0.2em] uppercase mt-4"
          >
            Different roles. One heartbeat.
          </motion.p>

          {/* Hover hint - desktop only */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 2, duration: 1 }}
            className="hidden md:block mt-16 text-xs text-white/30 tracking-widest uppercase"
          >
            Move cursor to explore
          </motion.p>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-white/40 text-2xl"
          >
            ↓
          </motion.div>
        </motion.div>
      </section>

      {/* ============ SPORTS SECRETARY SECTION ============ */}
      <section className="relative py-20 px-6 border-b border-orange-500/10">
        {/* Orange ambient glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-[150px]" />
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            {/* Title */}
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-orange-400 text-sm uppercase tracking-[0.3em] mb-6"
            >
              The Leadership
            </motion.p>

            {/* Photo Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative group"
            >
              {/* Animated border glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 rounded-2xl opacity-50 group-hover:opacity-75 blur-sm transition-opacity duration-500" />
              
              {/* Photo container */}
              <div className="relative w-64 h-72 md:w-72 md:h-80 rounded-xl overflow-hidden border-2 border-orange-500/30">
                <img
                  src="/img/team/amarja-dhepe.jpg"
                  alt="Amarja Dhepe - Sports Secretary"
                  className="w-full h-full object-cover object-[center_35%] filter saturate-[0.9] group-hover:saturate-100 group-hover:scale-105 transition-all duration-500"
                />
                {/* Subtle vignette */}
                <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(0,0,0,0.4)]" />
              </div>
            </motion.div>

            {/* Name & Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 text-center"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Amarja Dhepe
              </h2>
              <p className="text-xl md:text-2xl bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent font-semibold">
                Sports Secretary
              </p>
              <a 
                href="tel:9552110021"
                className="inline-flex items-center gap-2 text-gray-400 mt-3 text-sm tracking-wide hover:text-orange-400 transition-colors"
              >
                <span>📞</span> 95521 10021
              </a>
              <p className="text-gray-500 mt-1 text-xs tracking-wide">
                SGGSIE&T, Nanded
              </p>
            </motion.div>

            {/* Decorative line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-8 h-px w-32 bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"
            />
          </motion.div>
        </div>
      </section>

      {/* ============ SPORTS CLUB PRESIDENT SECTION ============ */}
      <section className="relative py-20 px-6 border-b border-purple-500/10">
        {/* Purple ambient glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px]" />
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            {/* Title */}
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-purple-400 text-sm uppercase tracking-[0.3em] mb-6"
            >
              Sports Leadership
            </motion.p>

            {/* Photo Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative group"
            >
              {/* Animated border glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-2xl opacity-50 group-hover:opacity-75 blur-sm transition-opacity duration-500" />
              
              {/* Photo container */}
              <div className="relative w-64 h-72 md:w-72 md:h-80 rounded-xl overflow-hidden border-2 border-purple-500/30">
                <img
                  src="/img/kanwalpreet-singh.png"
                  alt="Kanwalpreet Singh - Marathon Head"
                  className="w-full h-full object-cover object-center filter saturate-[0.85] group-hover:saturate-100 group-hover:scale-105 transition-all duration-500"
                />
                {/* Subtle vignette */}
                <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(0,0,0,0.4)]" />
              </div>
            </motion.div>

            {/* Name & Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 text-center"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Kanwalpreet Singh
              </h2>
              <p className="text-xl md:text-2xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-semibold">
                Marathon Head
              </p>
              <a 
                href="tel:9561922066"
                className="inline-flex items-center gap-2 text-gray-400 mt-3 text-sm tracking-wide hover:text-purple-400 transition-colors"
              >
                <span>📞</span> 9561922066
              </a>
              <p className="text-gray-500 mt-1 text-xs tracking-wide">
                SGGSIE&T, Nanded
              </p>
            </motion.div>

            {/* Decorative line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-8 h-px w-32 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"
            />
          </motion.div>
        </div>
      </section>

      {/* Committee Selector */}
      <section className="relative py-12 px-6 border-b border-orange-500/10 bg-gradient-to-b from-transparent via-orange-950/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setActiveCommittee("ALL")}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                activeCommittee === "ALL"
                  ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/30"
                  : "bg-white/5 text-gray-400 hover:bg-white/10"
              }`}
            >
              All Teams
            </button>
            {Object.keys(committees).map((key) => (
              <button
                key={key}
                onClick={() => setActiveCommittee(key)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  activeCommittee === key
                    ? `bg-gradient-to-r ${committees[key].color} text-white shadow-lg ${committees[key].shadowColor}`
                    : "bg-white/5 text-gray-400 hover:bg-white/10"
                }`}
              >
                {committees[key].title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="relative py-20 px-6">
        {/* Subtle orange gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-orange-950/10 via-transparent to-orange-950/5 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCommittee}
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -20}}
              transition={{duration: 0.5}}
            >
              {getFilteredCommittees().map((committeeKey) => (
                <CommitteeSection
                  key={committeeKey}
                  committeeKey={committeeKey}
                  members={TEAM_MEMBERS_BY_COMMITTEE[committeeKey]}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* End Message */}
      <section className="relative py-32 px-6">
        {/* Orange glow behind quote */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[500px] h-[300px] bg-orange-500/10 rounded-full blur-[100px]" />
        </div>
        
        <motion.div
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 1}}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <p className="text-2xl md:text-3xl text-gray-300 leading-relaxed italic">
            "This page will change every year.
            <br />
            <span className="text-orange-400">But the memories won't."</span>
          </p>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default TeamPage;
