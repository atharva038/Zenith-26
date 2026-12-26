/**
 * Zenith 2026-27 Team Committees and Heads configuration.
 */
export const TEAM_COMMITTEES = {
  SPONSORSHIP: {
    title: "Sponsorship",
    color: "from-green-500 to-emerald-500",
    accentColor: "text-emerald-400",
    shadowColor: "shadow-emerald-500/20",
  },
  "SITE OPERATIONS & LOGISTICS": {
    title: "Site Operations & Logistics",
    color: "from-amber-500 to-orange-500",
    accentColor: "text-amber-400",
    shadowColor: "shadow-amber-500/20",
  },
  PUBLICITY: {
    title: "Publicity",
    color: "from-orange-500 to-red-500",
    accentColor: "text-orange-400",
    shadowColor: "shadow-orange-500/20",
  },
  "MEDIA & WEB": {
    title: "Media & Web",
    color: "from-indigo-500 to-violet-500",
    accentColor: "text-indigo-400",
    shadowColor: "shadow-indigo-500/20",
  },
  "EVENT MANAGEMENT": {
    title: "Event Management",
    color: "from-red-500 to-amber-500",
    accentColor: "text-orange-400",
    shadowColor: "shadow-orange-500/20",
  },
  "GUEST & HOSPITALITY": {
    title: "Guest & Hospitality",
    color: "from-blue-500 to-cyan-500",
    accentColor: "text-cyan-400",
    shadowColor: "shadow-cyan-500/20",
  },
  DISCIPLINE: {
    title: "Discipline",
    color: "from-slate-400 to-zinc-500",
    accentColor: "text-slate-300",
    shadowColor: "shadow-slate-500/20",
  },
  FINANCE: {
    title: "Finance",
    color: "from-blue-600 to-indigo-500",
    accentColor: "text-blue-400",
    shadowColor: "shadow-blue-500/20",
  },
};

export const COMMITTEE_ORDER = Object.keys(TEAM_COMMITTEES);

export const TEAM_MEMBERS_BY_COMMITTEE = {
  SPONSORSHIP: [
    {
      _id: "kanwalpreet-singh-sandhu",
      name: "Kanwalpreet Singh Sandhu",
      role: "Sponsorship Head",
      phoneNumber: "+91 95619 22066",
      photo: "/img/team/kanwalpreet-singh-sandhu.jpg",
      photoPosition: "object-[center_10%]",
    },
  ],
  "SITE OPERATIONS & LOGISTICS": [
    {
      _id: "shahaji-bhosle",
      name: "Shahaji Bhosle",
      role: "Site Operations Head",
      phoneNumber: "+91 83089 49481",
      photo: "/img/team/shahaji-bhosle.jpg",
      photoPosition: "object-[center_15%]",
    },
    {
      _id: "sameer-chaware",
      name: "Sameer Chaware",
      role: "Logistics Head",
      phoneNumber: "82085 75173",
      photo: "/img/team/sameer-chaware.jpg",
      photoPosition: "object-[center_32%]",
    },
  ],
  PUBLICITY: [
    {
      _id: "amogh-wakde",
      name: "Amogh Wakde",
      role: "Publicity Head",
      phoneNumber: "+91 89568 36055",
      photo: "/img/team/amogh-wakde.jpg",
      photoPosition: "object-[center_28%]",
    },
  ],
  "MEDIA & WEB": [
    {
      _id: "suyash-maske",
      name: "Suyash Maske",
      role: "Media Head",
      phoneNumber: "9860174287",
      photo: "/img/team/suyash-maske.jpg",
      photoPosition: "object-center",
    },
    {
      _id: "alok-singh",
      name: "Alok Singh",
      role: "Web Head",
      phoneNumber: "88302 76291",
      photo: "/img/team/alok-singh.jpg",
      photoPosition: "object-top",
    },
  ],
  "EVENT MANAGEMENT": [
    {
      _id: "rutika-ujade",
      name: "Rutika Ujade",
      role: "Event Management Head",
      phoneNumber: "93070 60488",
      photo: "/img/team/rutika-ujade.jpg",
      photoPosition: "object-center",
    },
    {
      _id: "saee-shinde",
      name: "Saee Shinde",
      role: "Event Management Head",
      phoneNumber: "92265 84953",
      photo: "/img/team/saee-shinde.jpg",
      photoPosition: "object-[center_18%]",
    },
  ],
  "GUEST & HOSPITALITY": [
    {
      _id: "veda-khadekar",
      name: "Veda Khadekar",
      role: "Guest and Hospitality Head",
      phoneNumber: "84858 62544",
      photo: "/img/team/veda-khadekar.jpg",
      photoPosition: "object-center",
    },
  ],
  DISCIPLINE: [
    {
      _id: "surinder-singh",
      name: "Surinder Singh",
      role: "Discipline Head",
      phoneNumber: "83290 81413",
      photo: "/img/team/surinder-singh.jpg",
      photoPosition: "object-[center_10%]",
    },
  ],
  FINANCE: [
    {
      _id: "ganesh-ramshetwad",
      name: "Ganesh Ramshetwad",
      role: "Finance Head",
      phoneNumber: "75884 12197",
      photo: "/img/team/ganesh-ramshetwad.jpg",
      photoPosition: "object-[center_12%]",
    },
  ],
};
