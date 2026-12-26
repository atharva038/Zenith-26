import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import PageLikePoll from "../components/PageLikePoll";
import { SPORTS_GOOGLE_FORM_URL, EVENT_DATES_DISPLAY } from "../config/registration";
import { getSportCoordinators } from "../config/coordinators";

// Enhanced keyframes for premium animations
const premiumKeyframes = `
@keyframes shine {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(200%); }
}

@keyframes neonGlow {
  0%, 100% { 
    box-shadow: 0 0 20px rgba(234, 179, 8, 0.3), 
                0 0 40px rgba(234, 179, 8, 0.2), 
                0 0 60px rgba(234, 179, 8, 0.1),
                inset 0 0 20px rgba(234, 179, 8, 0.1);
  }
  50% { 
    box-shadow: 0 0 30px rgba(234, 179, 8, 0.5), 
                0 0 60px rgba(234, 179, 8, 0.3), 
                0 0 90px rgba(234, 179, 8, 0.2),
                inset 0 0 30px rgba(234, 179, 8, 0.15);
  }
}

@keyframes cardGlow {
  0%, 100% { 
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 
                0 0 0 1px rgba(255, 255, 255, 0.1);
  }
  50% { 
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 
                0 0 0 1px rgba(255, 255, 255, 0.1),
                0 0 40px var(--glow-color, rgba(234, 179, 8, 0.3));
  }
}

@keyframes float {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-10px) scale(1.05); }
}

@keyframes pulse-border {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}
`;

// All sports data from GameVerse
const sportsData = [
  {
    id: 1,
    name: "FOOTBALL",
    icon: "⚽",
    color: "#16A34A",
    gradient: "from-green-600 to-emerald-500",
    premiumGradient: "linear-gradient(135deg, #14532d 0%, #166534 50%, #15803d 100%)",
    glowColor: "rgba(34, 197, 94, 0.4)",
    statusBadge: "OPEN",
    statusIcon: "🔥",
    ballImage: "https://res.cloudinary.com/dvmsho3pj/image/upload/v1770888310/zenith-26/sports/zenith-26/sports/football.jpg",
    tier: "Premium",
    tagline: "The Beautiful Game",
    description:
      "Experience the thrill of competitive football at ZENITH 2026-27. Join teams from across the nation in an epic battle for glory on the pitch.",
    date: EVENT_DATES_DISPLAY,
    venue: "Main Stadium Arena",
    teamSize: "Men only - Maximum 16 players",
    registrationFee: "Men: ₹2200 per team",
    rules: [
      "Maximum 16 players permitted per team",
      "Standard football kit is required",
      "Standard FIFA rules will apply",
      "Teams must arrive at least 20 minutes prior to the scheduled game",
      "Failure to be present for the scheduled game will result in disqualification",
    ],
    coordinators: getSportCoordinators("FOOTBALL"),
    registrationStatus: "open",
  },
  {
    id: 2,
    name: "BASKETBALL (5X5)",
    icon: "🏀",
    color: "#F97316",
    gradient: "from-orange-600 to-amber-500",
    premiumGradient: "linear-gradient(135deg, #c2410c 0%, #ea580c 50%, #f97316 100%)",
    glowColor: "rgba(249, 115, 22, 0.4)",
    statusBadge: "OPEN",
    statusIcon: "🔥",
    ballImage: "https://res.cloudinary.com/dvmsho3pj/image/upload/v1770888299/zenith-26/sports/zenith-26/sports/basketball.jpg",
    tier: "Premium",
    tagline: "Hoop Dreams",
    description:
      "Dribble, shoot, and slam your way to victory in high-energy basketball matches. Show off your court skills and teamwork.",
    date: EVENT_DATES_DISPLAY,
    venue: "Outdoor Basketball Courts",
    teamSize: "Both (Men & Women) - 5 vs 5, Maximum 12 players per team",
    registrationFee: "Men: ₹2500 | Women: ₹1500 per team",
    rules: [
      "All SPPU university regulations apply",
      "Teams must arrive at least 20 minutes prior to the scheduled game",
      "A team will be disqualified if it is not present for the game",
      "For any uncertainties regarding player identification, event management decision is final",
      "A maximum of 12 players is permitted on each team",
    ],
    coordinators: getSportCoordinators("BASKETBALL (5X5)"),
    registrationStatus: "open",
  },
  {
    id: 3,
    name: "CRICKET",
    icon: "🏏",
    color: "#1D4ED8",
    gradient: "from-blue-700 to-sky-500",
    premiumGradient: "linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #2563eb 100%)",
    glowColor: "rgba(37, 99, 235, 0.4)",
    statusBadge: "POPULAR",
    statusIcon: "⭐",
    ballImage: "https://res.cloudinary.com/dvmsho3pj/image/upload/v1770888308/zenith-26/sports/zenith-26/sports/cricket.jpg",
    tier: "Premium",
    tagline: "Gentleman's Game",
    description:
      "Step up to the crease and showcase your batting, bowling, and fielding skills in the most exciting cricket tournament of the year (Prize Pool: ₹40,000).",
    date: EVENT_DATES_DISPLAY,
    venue: "Cricket Ground",
    teamSize: "Men only - 11 playing players",
    registrationFee: "₹6500 per team",
    rules: [
      "Inning duration: 15 or 20 overs",
      "Players wear white T-shirts and bring individual kits",
      "Rainouts decided by a Bowl Out",
      "Free hit for no balls; draws resolved by Super Over then total boundaries",
      "Teams must submit player documents; bowlers can bowl max 3 or 4 overs",
      "Matches on turf wickets; Impact Player rule allowed from pre-registered list",
      "Umpire's decisions are final; no protests allowed",
    ],
    coordinators: getSportCoordinators("CRICKET"),
    registrationStatus: "open",
  },
  {
    id: 4,
    name: "VOLLEYBALL",
    icon: "🏐",
    color: "#2563EB",
    gradient: "from-blue-600 to-cyan-500",
    premiumGradient: "linear-gradient(135deg, #1e40af 0%, #2563eb 50%, #06b6d4 100%)",
    glowColor: "rgba(6, 182, 212, 0.4)",
    statusBadge: "OPEN",
    statusIcon: "🔥",
    ballImage: "https://res.cloudinary.com/dvmsho3pj/image/upload/v1770888390/zenith-26/sports/zenith-26/sports/volleyball.jpg",
    tier: "Premium",
    tagline: "Spike It High",
    description:
      "Bump, set, spike! Join the volleyball championship and demonstrate your team coordination and athletic prowess.",
    date: EVENT_DATES_DISPLAY,
    venue: "Volleyball Arena",
    teamSize: "Both (Men & Women) - 6 playing players, Maximum 12 per team",
    registrationFee: "Men: ₹2200 | Women: ₹1500 per team",
    rules: [
      "Each team must consist of 6 players and play in rotation",
      "Best of 3 sets (first two sets to 25 points, final set to 15 points)",
      "Official FIVB rules apply",
      "Maximum 12 players permitted on each team",
      "Teams must arrive at least 20 minutes prior to the scheduled game",
    ],
    coordinators: getSportCoordinators("VOLLEYBALL"),
    registrationStatus: "open",
  },
  {
    id: 5,
    name: "BADMINTON",
    icon: "🏸",
    color: "#22C55E",
    gradient: "from-green-500 to-lime-400",
    premiumGradient: "linear-gradient(135deg, #16a34a 0%, #22c55e 50%, #84cc16 100%)",
    glowColor: "rgba(132, 204, 22, 0.4)",
    statusBadge: "OPEN",
    statusIcon: "⚡",
    ballImage: "https://res.cloudinary.com/dvmsho3pj/image/upload/v1770888297/zenith-26/sports/zenith-26/sports/badminton.jpg",
    tier: "Popular",
    tagline: "Smash & Win",
    description:
      "Fast-paced rallies and powerful smashes await! Compete in Men's and Women's team categories.",
    date: EVENT_DATES_DISPLAY,
    venue: "Indoor Sports Complex",
    teamSize: "Men & Women - Maximum 5 players per team",
    registrationFee: "Men: ₹1000 | Women: ₹800 per team",
    rules: [
      "All rules of SPPU university are applicable",
      "Teams must arrive at least 20 minutes prior to the scheduled game",
      "Each team is allowed a maximum of 5 players",
      "Teams are required to bring their own playing kits",
      "Best of 3 games, with each game played to 15 points",
      "Referee's decision is final, and no protests will be accepted",
    ],
    coordinators: getSportCoordinators("BADMINTON"),
    registrationStatus: "open",
  },
  {
    id: 6,
    name: "HANDBALL",
    icon: "🤾",
    color: "#DC2626",
    gradient: "from-red-600 to-rose-500",
    premiumGradient: "linear-gradient(135deg, #991b1b 0%, #dc2626 50%, #f43f5e 100%)",
    glowColor: "rgba(244, 63, 94, 0.4)",
    statusBadge: "OPEN",
    statusIcon: "🔥",
    ballImage: "https://res.cloudinary.com/dvmsho3pj/image/upload/v1770888318/zenith-26/sports/zenith-26/sports/handball.jpg",
    tier: "Popular",
    tagline: "Fast & Furious",
    description:
      "High-speed action with quick passes and powerful shots! Showcase your agility and teamwork in this exciting handball tournament.",
    date: EVENT_DATES_DISPLAY,
    venue: "Handball Ground",
    teamSize: "Minimum 9, Maximum 16 players per team",
    registrationFee: "₹200 per team",
    rules: [
      "Minimum 9 players and maximum 16 players per team",
      "25-minute game (two halves of 10 minutes each, 5-minute halftime break)",
      "Rolling substitutions allowed throughout the game",
      "Teams should arrive at least 20 minutes prior to the scheduled game time",
      "Disqualification if not present at scheduled game time",
    ],
    coordinators: getSportCoordinators("HANDBALL"),
    registrationStatus: "open",
  },
  {
    id: 7,
    name: "KABADDI",
    icon: "🤼",
    color: "#92400E",
    gradient: "from-amber-800 to-yellow-600",
    premiumGradient: "linear-gradient(135deg, #78350f 0%, #92400e 50%, #ca8a04 100%)",
    glowColor: "rgba(202, 138, 4, 0.4)",
    statusBadge: "POPULAR",
    statusIcon: "⭐",
    ballImage: "https://res.cloudinary.com/dvmsho3pj/image/upload/v1770888338/zenith-26/sports/zenith-26/sports/kabaddi.jpg",
    tier: "Popular",
    tagline: "Raid & Defend",
    description:
      "Traditional Indian sport combining strength, strategy, and stamina. Raid the opponent's court while holding your breath!",
    date: EVENT_DATES_DISPLAY,
    venue: "Kabaddi Arena",
    teamSize: "Both (Men & Women) - Maximum 12 players per team",
    registrationFee: "Men: ₹2200 | Women: ₹1500 per team",
    rules: [
      "A maximum of 12 players is allowed per team",
      "Two halves, each lasting 15 minutes",
      "Weight limit: Players weighing up to 80 kg are permitted",
      "All matches will take place on a mat",
      "Kabaddi Federation of India rules apply",
      "Teams must report at least 20 minutes before the scheduled game",
    ],
    coordinators: getSportCoordinators("KABADDI"),
    registrationStatus: "open",
  },
  {
    id: 8,
    name: "CHESS",
    icon: "♟️",
    color: "#1F2937",
    gradient: "from-gray-800 to-slate-600",
    premiumGradient: "linear-gradient(135deg, #111827 0%, #1f2937 50%, #475569 100%)",
    glowColor: "rgba(148, 163, 184, 0.4)",
    statusBadge: "OPEN",
    statusIcon: "🧠",
    ballImage: "https://res.cloudinary.com/dvmsho3pj/image/upload/v1770888307/zenith-26/sports/zenith-26/sports/chess.jpg",
    tier: "Popular",
    tagline: "Checkmate Mastery",
    description:
      "Battle of minds! Outthink your opponents in intense chess matches. Strategic thinking and tactical brilliance will reign supreme.",
    date: EVENT_DATES_DISPLAY,
    venue: "Conference Hall A",
    teamSize: "Individual",
    registrationFee: "₹200 per player",
    rules: [
      "No electronic devices are permitted in the hall",
      "Players must bring their own chess clocks",
      "The tournament will follow FIDE and Swiss System rules",
      "Organizer reserves the right to accept or decline any entry",
      "Any participant engaging in malpractice will be disqualified",
      "Candidates should arrive at least 20 minutes prior to scheduled game",
    ],
    coordinators: getSportCoordinators("CHESS"),
    registrationStatus: "open",
  },
  {
    id: 9,
    name: "RINK FOOTBALL",
    icon: "⚽",
    color: "#16A34A",
    gradient: "from-green-500 to-emerald-400",
    premiumGradient: "linear-gradient(135deg, #15803d 0%, #16a34a 50%, #10b981 100%)",
    glowColor: "rgba(16, 185, 129, 0.4)",
    statusBadge: "OPEN",
    statusIcon: "🔥",
    ballImage: "https://res.cloudinary.com/dvmsho3pj/image/upload/v1770888349/zenith-26/sports/zenith-26/sports/rinkFootball.jpg",
    tier: "Indoor",
    tagline: "Fast-Paced Football",
    description:
      "Experience football in an enclosed arena! Fast-paced, high-intensity matches with quick turnarounds and non-stop action.",
    date: EVENT_DATES_DISPLAY,
    venue: "Indoor Sports Arena",
    teamSize: "Both (Men & Women) - Boys: 6 playing | Girls: 7 playing, Max 10",
    registrationFee: "Men: ₹3800 | Women: ₹1500 per team",
    rules: [
      "Each team is allowed a maximum of 10 players",
      "Teams made up of 6 players for boys and 7 players for girls",
      "Rolling substitutions allowed; offside rule not enforced",
      "Yellow card incurs a 2-minute suspension",
      "Teams must arrive at least 20 minutes before scheduled game",
    ],
    coordinators: getSportCoordinators("RINK FOOTBALL"),
    registrationStatus: "open",
  },
  {
    id: 10,
    name: "KHO-KHO",
    icon: "🏃‍♂️",
    color: "#DC2626",
    gradient: "from-red-600 to-orange-500",
    premiumGradient: "linear-gradient(135deg, #dc2626 0%, #ef4444 50%, #f97316 100%)",
    glowColor: "rgba(249, 115, 22, 0.4)",
    statusBadge: "OPEN",
    statusIcon: "⚡",
    ballImage: "https://res.cloudinary.com/dvmsho3pj/image/upload/v1770888340/zenith-26/sports/zenith-26/sports/khokho.jpg",
    tier: "Indoor",
    tagline: "Chase & Tag",
    description:
      "Traditional Indian sport of speed and agility. Chase your opponents, tag them out, and showcase lightning-fast reflexes!",
    date: EVENT_DATES_DISPLAY,
    venue: "Outdoor Kho-Kho Court",
    teamSize: "Minimum 9, Maximum 12 players per team",
    registrationFee: "₹1500 per team",
    rules: [
      "Each team must consist of minimum 9 and maximum 12 players",
      "20-minute match (two halves of 7 minutes each, 6-minute halftime break)",
      "Kho-Kho Federation of India rules apply",
      "Teams are required to arrive at least 20 minutes prior to scheduled start",
    ],
    coordinators: getSportCoordinators("KHO-KHO"),
    registrationStatus: "open",
  },
  {
    id: 11,
    name: "ATHLETICS",
    icon: "🏃",
    color: "#B91C1C",
    gradient: "from-red-700 to-orange-600",
    premiumGradient: "linear-gradient(135deg, #991b1b 0%, #b91c1c 50%, #ea580c 100%)",
    glowColor: "rgba(234, 88, 12, 0.4)",
    statusBadge: "OPEN",
    statusIcon: "🏆",
    ballImage: "https://res.cloudinary.com/dvmsho3pj/image/upload/v1770888288/zenith-26/sports/zenith-26/sports/athletics.jpg",
    tier: "Track & Field",
    tagline: "Track & Field Glory",
    description:
      "Sprint, jump, throw! Open for both boys and girls. Compete in 100m, 400m, Shot Put, Discus, Long Jump, 4x100m Relay, and Mixed Relay.",
    date: EVENT_DATES_DISPLAY,
    venue: "Athletic Stadium",
    teamSize: "Both Boys & Girls - Individual & Team Events",
    registrationFee: "Individual: ₹200 | Team: ₹700",
    rules: [
      "Individual Events (Boys & Girls): 100m, 400m, Shot Put, Discus, Long Jump (₹200)",
      "Team Events (Boys & Girls): 4x100m Relay, Mixed Relay - 2 Boys, 2 Girls (₹700)",
      "Teams must arrive at least 20 minutes prior to scheduled match",
      "Late arrivals will lead to disqualification",
      "Event management decision on player identification is final",
    ],
    coordinators: getSportCoordinators("ATHLETICS"),
    registrationStatus: "open",
  },
  {
    id: 12,
    name: "POWERLIFTING",
    icon: "🏋️",
    color: "#4B5563",
    gradient: "from-gray-700 to-slate-500",
    premiumGradient: "linear-gradient(135deg, #374151 0%, #4b5563 50%, #64748b 100%)",
    glowColor: "rgba(100, 116, 139, 0.4)",
    statusBadge: "OPEN",
    statusIcon: "💪",
    ballImage: "https://res.cloudinary.com/dvmsho3pj/image/upload/v1770888343/zenith-26/sports/zenith-26/sports/powerlifting.jpg",
    tier: "Strength",
    tagline: "Strength Supreme",
    description:
      "Lift heavy, lift strong! Compete in squat, bench press, and deadlift. Show your raw power and technique in this ultimate strength competition.",
    date: EVENT_DATES_DISPLAY,
    venue: "Fitness Arena",
    teamSize: "Individual",
    registrationFee: "₹300 per player",
    rules: [
      "All university rules and regulations are applicable",
      "Arrive at least 20 minutes prior to scheduled match; late arrivals disqualified",
      "3 attempts permitted for each lift (squat, bench press, deadlift)",
      "Bring your own powerlifting accessories",
      "Weight categories align with international rules",
    ],
    coordinators: getSportCoordinators("POWERLIFTING"),
    registrationStatus: "open",
  },
  {
    id: 13,
    name: "TUG OF WAR",
    icon: "🪢",
    color: "#D97706",
    gradient: "from-amber-600 to-yellow-500",
    premiumGradient: "linear-gradient(135deg, #b45309 0%, #d97706 50%, #eab308 100%)",
    glowColor: "rgba(234, 179, 8, 0.4)",
    statusBadge: "OPEN",
    statusIcon: "💪",
    ballImage: "https://res.cloudinary.com/dvmsho3pj/image/upload/v1770888360/zenith-26/sports/zenith-26/sports/tugofwar.jpg",
    tier: "Strength",
    tagline: "Pull Together",
    description:
      "The ultimate test of team strength and coordination! Compete in this classic battle of power as teams pull against each other in an epic tug of war showdown.",
    date: EVENT_DATES_DISPLAY,
    venue: "Outdoor Sports Ground",
    teamSize: "Maximum 8 players per team",
    registrationFee: "₹1000 per team",
    rules: [
      "All university rules and regulations are applicable",
      "Teams must report at least 20 minutes before their scheduled match",
      "Failure to report on time will result in disqualification",
      "Each team is allowed a maximum of 8 players",
      "Event management decision on player identification is final",
    ],
    coordinators: getSportCoordinators("TUG OF WAR"),
    registrationStatus: "open",
  },
  {
    id: 14,
    name: "BASKETBALL (3X3)",
    icon: "🏀",
    color: "#EA580C",
    gradient: "from-orange-500 to-red-500",
    premiumGradient: "linear-gradient(135deg, #9a3412 0%, #ea580c 50%, #f59e0b 100%)",
    glowColor: "rgba(234, 88, 12, 0.4)",
    statusBadge: "NEW",
    statusIcon: "🔥",
    ballImage: "https://res.cloudinary.com/dvmsho3pj/image/upload/v1770888299/zenith-26/sports/zenith-26/sports/basketball.jpg",
    tier: "Popular",
    tagline: "Fast-Break Half-Court",
    description:
      "Fast-paced 3x3 half-court basketball knockout showdown! Bring your squad and dominate the court.",
    date: EVENT_DATES_DISPLAY,
    venue: "Outdoor Basketball Courts",
    teamSize: "Maximum 5 players per team",
    registrationFee: "₹500 per team",
    rules: [
      "All SPPU university regulations apply",
      "Teams must arrive at least 20 minutes prior to their scheduled game",
      "Disqualification will occur if a team is not present for their assigned match",
      "Event management's decision on player identification is final",
      "A maximum of 5 players per team is permitted",
      "All matches will follow a knockout format",
      "Spot registration is available before the first knockout round begins",
    ],
    coordinators: getSportCoordinators("BASKETBALL (3X3)"),
    registrationStatus: "open",
  },
];

const SportsGrid = () => {
  const [selectedSport, setSelectedSport] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Registration is handled via the official Google Form for all sports
  const isCricketOpen = true;
  const isOtherSportsOpen = true;
  const statusLoading = false;

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedSport) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedSport]);

  // Memoized filtered sports - only recalculates when dependencies change
  const filteredSports = useMemo(() => {
    // Sports to hide from the site (temporarily disabled)
    const HIDDEN_SPORTS = [];
    
    return sportsData.filter((sport) => {
      // Hide disabled sports
      if (HIDDEN_SPORTS.includes(sport.name)) {
        return false;
      }
      
      // Check if sport registration is open based on type
      const isCricket = sport.name.toLowerCase().includes('cricket');
      const isRegistrationOpen = isCricket ? isCricketOpen : isOtherSportsOpen;
      
      // Only show sports with open registration
      if (!isRegistrationOpen) {
        return false;
      }
      
      const matchesSearch = sport.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [searchQuery, isCricketOpen, isOtherSportsOpen]);

  // Memoized tiers array - calculated once
  const tiers = useMemo(() => {
    return ["all", ...new Set(sportsData.map((s) => s.tier))];
  }, []);

  // Optimized modal close handler
  const handleCloseModal = useCallback(() => {
    setSelectedSport(null);
  }, []);

  // Optimized sport selection handler
  const handleSportClick = useCallback((sport) => {
    setSelectedSport(sport);
  }, []);

  return (
    <div className="min-h-screen text-white overflow-hidden relative">
      {/* Background Image with Overlay */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: "url('https://res.cloudinary.com/dvmsho3pj/image/upload/v1770888293/zenith-26/sports/zenith-26/sports/background.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />
      <div 
        className="fixed inset-0 z-0"
        style={{
          background: "linear-gradient(135deg, rgba(0,0,0,0.75) 0%, rgba(26,15,8,0.8) 50%, rgba(0,0,0,0.75) 100%)",
        }}
      />
      
      {/* Inject premium animations */}
      <style>{premiumKeyframes}</style>
      
      <Navbar />

      {/* Page Like Poll */}
      <PageLikePoll pageName="sports" />

      {/* Animated background elements - pure CSS, no canvas */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/8 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-red-600/8 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-16 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto text-center"
        >
          {/* ZENITH Title */}
          <motion.h1
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-orange-500 via-orange-400 to-yellow-500 bg-clip-text text-transparent tracking-tight"
          >
            ZENITH 2026-27
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-300 mb-4 font-light"
          >
            Choose Your Sport, Claim Your Glory
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-center gap-4 text-sm text-gray-400"
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
              {sportsData.length} Sports
            </span>
            <span className="text-gray-600">|</span>
            <span>{EVENT_DATES_DISPLAY}</span>
            <span className="text-gray-600">|</span>
            <span>SGGSIE&T, Nanded</span>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href={SPORTS_GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="relative px-8 py-4 rounded-full font-bold text-lg text-white bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 shadow-lg shadow-orange-500/40 hover:shadow-orange-500/60 transition-all duration-300 transform hover:scale-105 active:scale-95 overflow-hidden group">
                {/* Animated shine effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shine_1.5s_ease-in-out_infinite]" />
                <span className="relative flex items-center gap-2">
                  🏏 Sports Registration - OPEN NOW!
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </span>
              </button>
            </a>
            
            {/* GameVerse Button */}
            <Link to="/gameverse">
              <button className="relative px-8 py-4 rounded-full font-bold text-lg text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg shadow-purple-500/40 hover:shadow-purple-500/60 transition-all duration-300 transform hover:scale-105 active:scale-95 overflow-hidden group">
                {/* Animated shine effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shine_1.5s_ease-in-out_infinite]" />
                <span className="relative flex items-center gap-2">
                  🌌 Explore GameVerse
                  <motion.span
                    animate={{ rotateY: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    🎮
                  </motion.span>
                </span>
              </button>
            </Link>
          </motion.div>
          
          {/* Button Descriptions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row justify-center gap-8 mt-4 text-sm text-gray-400 text-center"
          >
            <p>Main Sport • Early Registration • Matches Start First</p>
            <span className="hidden sm:inline text-gray-600">|</span>
            <p>3D Sports Explorer • Interactive Planets</p>
          </motion.div>
        </motion.div>
      </section>

      {/* Search Bar */}
      <section className="relative z-10 px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center">
            {/* Search */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="w-full max-w-xl"
            >
              <input
                type="text"
                placeholder="Search sports..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sports Grid */}
      <section className="relative z-10 px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredSports.map((sport) => (
                <motion.div
                  key={sport.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => handleSportClick(sport)}
                  className="group relative cursor-pointer select-none"
                  style={{ willChange: "transform" }}
                >
                  {/* Main Card - Creative Design */}
                  <div 
                    className="relative h-full backdrop-blur-md border rounded-xl overflow-hidden transition-all duration-100 group active:scale-[0.98] hover:scale-[1.02]"
                    style={{
                      background: sport.ballImage 
                        ? `linear-gradient(135deg, rgba(0,0,0,0.45) 0%, rgba(26,26,26,0.55) 100%), url('${sport.ballImage}')`
                        : `linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(26,26,26,0.8) 100%)`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      filter: "brightness(0.95)",
                      borderColor: "#3a2416",
                      willChange: "transform",
                    }}
                  >
                    {/* Dark Text Backdrop for all sports with background images */}
                    <div 
                      className="absolute inset-0 z-[5]"
                      style={{
                        background: "linear-gradient(135deg, rgba(0,0,0,0.60) 0%, rgba(0,0,0,0.50) 50%, rgba(0,0,0,0.40) 100%)",
                      }}
                    />

                    <div className="relative z-10 p-5 h-full flex flex-col">
                      {/* Sport Name */}
                      <h3 
                        className="text-3xl font-black mb-2 tracking-tight"
                        style={{
                          color: "#d5d5d5",
                          textShadow: "0 0 30px rgba(255, 255, 255, 0.3), 0 2px 8px rgba(0,0,0,1), 0 4px 16px rgba(0,0,0,0.9)",
                          filter: "drop-shadow(0 0 20px rgba(255, 255, 255, 0.5))",
                        }}
                      >
                        {sport.name}
                      </h3>

                      {/* Tagline */}
                      <p 
                        className="text-sm mb-6 font-medium"
                        style={{
                          color: "#d5d5d5",
                          textShadow: "0 0 15px rgba(0,0,0,1), 0 2px 8px rgba(0,0,0,1), 0 4px 12px rgba(0,0,0,0.8)",
                        }}
                      >
                        {sport.tagline}
                      </p>

                      {/* Info Section - Simple */}
                      <div className="space-y-2 mb-5 text-sm flex-grow">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">📅</span>
                          <span 
                            style={{
                              color: "#d5d5d5",
                              textShadow: "0 0 10px rgba(0,0,0,1), 0 2px 6px rgba(0,0,0,1), 0 4px 10px rgba(0,0,0,0.8)",
                            }}
                          >
                            {sport.date}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-lg">👥</span>
                          <span 
                            style={{
                              color: "#d5d5d5",
                              textShadow: "0 0 10px rgba(0,0,0,1), 0 2px 6px rgba(0,0,0,1), 0 4px 10px rgba(0,0,0,0.8)",
                            }}
                          >
                            {sport.teamSize}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-lg">💰</span>
                          <span 
                            className="truncate"
                            style={{
                              color: "#d5d5d5",
                              textShadow: "0 0 10px rgba(0,0,0,1), 0 2px 6px rgba(0,0,0,1), 0 4px 10px rgba(0,0,0,0.8)",
                            }}
                          >
                            {sport.registrationFee}
                          </span>
                        </div>

                        {sport.coordinators && sport.coordinators.length > 0 && (
                          <div className="pt-2 mt-2 border-t border-white/15 space-y-1">
                            <p className="text-[11px] uppercase tracking-wider text-orange-300 font-semibold">
                              Student Coordinator{sport.coordinators.length > 1 ? "s" : ""}
                            </p>
                            {sport.coordinators.map((coord, idx) => (
                              <div key={idx} className="flex items-center justify-between gap-2 text-xs">
                                <span
                                  className="truncate text-gray-200 font-medium"
                                  style={{ textShadow: "0 1px 4px rgba(0,0,0,0.9)" }}
                                >
                                  {coord.name}
                                </span>
                                <a
                                  href={`tel:+91${(coord.phone || coord.contact || "").replace(/\s+/g, "")}`}
                                  onClick={(e) => e.stopPropagation()}
                                  className="shrink-0 text-orange-300 hover:text-orange-200 font-mono"
                                  style={{ textShadow: "0 1px 4px rgba(0,0,0,0.9)" }}
                                >
                                  📞 {coord.displayPhone || coord.phone || coord.contact}
                                </a>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* CTA Button */}
                      <button 
                        className="w-full py-3 rounded-lg font-bold text-sm transition-all duration-100 active:scale-95 group-hover:scale-[1.02] group-hover:shadow-lg uppercase tracking-wider"
                        style={{
                          background: "linear-gradient(135deg, rgba(255, 183, 122, 0.3), rgba(255, 183, 122, 0.4))",
                          border: "1px solid rgba(255, 183, 122, 0.3)",
                          color: "#ffb77a",
                          boxShadow: "0 0 25px rgba(255, 183, 122, 0.3), 0 2px 6px rgba(0,0,0,0.8)",
                          textShadow: "0 2px 4px rgba(0,0,0,0.8)",
                        }}
                      >
                        Register Now →
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Empty State */}
          {filteredSports.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-2xl text-gray-500">
                No sports found matching your criteria
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                }}
                className="mt-6 px-6 py-3 bg-orange-500 hover:bg-orange-600 rounded-full text-white font-medium transition-colors"
              >
                Clear Search
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Sport Detail Modal - Redesigned Compact */}
      <AnimatePresence>
        {selectedSport && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={handleCloseModal}
            className="fixed inset-0 bg-black/95 backdrop-blur-lg z-[1000] flex items-center justify-center p-4 sm:p-6 md:p-8"
          >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                onClick={(e) => e.stopPropagation()}
                onWheel={(e) => e.stopPropagation()}
                className="relative bg-gradient-to-br from-[#1a0f08]/98 via-black/98 to-[#1a0f08]/98 backdrop-blur-xl border border-orange-500/20 rounded-2xl w-full max-w-2xl max-h-[90vh] shadow-2xl shadow-orange-500/20 flex flex-col"
                style={{ overflow: "hidden" }}
              >
              {/* Compact Header with Sport Icon & Name - Fixed */}
              <div
                className="relative bg-gradient-to-r from-orange-600 via-orange-500 to-red-500 px-6 py-6 flex-shrink-0"
              >
                {/* Close Button - Inside header, top-right */}
                <button
                  onClick={handleCloseModal}
                  className="absolute top-4 right-4 z-30 w-9 h-9 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center text-white shadow-lg transition-all hover:scale-110 active:scale-95 border border-white/20"
                >
                  <span className="text-lg font-bold leading-none">✕</span>
                </button>

                <div className="flex items-center gap-4 pr-12">
                  {/* Icon */}
                  <div className="w-14 h-14 bg-white/25 backdrop-blur-md rounded-xl flex items-center justify-center text-3xl shadow-lg flex-shrink-0 border border-white/30">
                    {selectedSport.icon}
                  </div>
                  {/* Name & Tagline */}
                  <div className="flex-1 min-w-0">
                    <h2 className="text-2xl font-bold text-white truncate drop-shadow-lg">
                      {selectedSport.name}
                    </h2>
                    <p className="text-sm text-white/90 truncate">
                      {selectedSport.tagline}
                    </p>
                  </div>
                </div>
              </div>

              {/* Scrollable Content Area */}
              <div 
                className="flex-1 p-6 md:p-7 space-y-6 custom-scrollbar"
                style={{
                  overflowY: "auto",
                  overflowX: "hidden",
                  maxHeight: "calc(90vh - 180px)",
                }}
              >
                  {/* Description */}
                  <div>
                    <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
                      <span className="text-orange-400">📋</span> About
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {selectedSport.description}
                    </p>
                  </div>

                  {/* Quick Info Grid - Compact */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-orange-500/5 backdrop-blur-sm rounded-lg p-4 border border-orange-500/20">
                      <p className="text-xs text-orange-400/80 mb-1.5">📅 Date</p>
                      <p className="text-sm text-white font-semibold">
                        {selectedSport.date}
                      </p>
                    </div>
                    <div className="bg-orange-500/5 backdrop-blur-sm rounded-lg p-4 border border-orange-500/20">
                      <p className="text-xs text-orange-400/80 mb-1.5">👥 Team Size</p>
                      <p className="text-sm text-white font-semibold">
                        {selectedSport.teamSize}
                      </p>
                    </div>
                    <div className="bg-orange-500/5 backdrop-blur-sm rounded-lg p-4 border border-orange-500/20">
                      <p className="text-xs text-orange-400/80 mb-1.5">💰 Fee</p>
                      <p className="text-sm text-white font-semibold truncate">
                        {selectedSport.registrationFee}
                      </p>
                    </div>
                  </div>

                  {/* Rules - Compact List */}
                  <div>
                    <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                      <span className="text-orange-400">📜</span> Rules & Regulations
                    </h3>
                    <ul className="space-y-2.5">
                      {selectedSport.rules.map((rule, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2.5 text-sm text-gray-300"
                        >
                          <span className="text-orange-400 mt-0.5 flex-shrink-0 text-xs">▪</span>
                          <span className="leading-relaxed">{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Student Coordinators */}
                  {selectedSport.coordinators && selectedSport.coordinators.length > 0 && (
                    <div>
                      <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                        <span className="text-orange-500">📞</span> Student Coordinators
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {selectedSport.coordinators.map((coord, index) => (
                          <div
                            key={index}
                            className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10"
                          >
                            <p className="text-sm text-white font-semibold mb-1.5">
                              {coord.name}
                            </p>
                            <a
                              href={`tel:+91${(coord.phone || coord.contact || "").replace(/\s+/g, "")}`}
                              className="text-sm text-orange-500 hover:text-orange-400 transition-colors font-mono"
                            >
                              📱 +91 {coord.displayPhone || coord.phone || coord.contact}
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
              </div>

              {/* Fixed Footer with CTA */}
              <div className="border-t border-white/10 bg-gradient-to-t from-black/80 to-transparent p-5 md:p-6">
                <a
                  href={SPORTS_GOOGLE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-4 px-6 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 rounded-xl text-white font-bold text-center text-base shadow-lg shadow-orange-500/30 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Register for {selectedSport.name} (Google Form) →
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimal Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: rgba(249, 115, 22, 0.3) transparent;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(249, 115, 22, 0.3);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(249, 115, 22, 0.5);
        }
        .delay-1000 {
          animation-delay: 1s;
        }
        .delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
};

export default SportsGrid;
