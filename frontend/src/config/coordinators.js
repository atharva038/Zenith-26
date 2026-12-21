/**
 * Student Event Coordinators for Zenith 2026-27 (contact directory per sport).
 * Shared across SportsGrid, GameVerse, and RegisterPage.
 */
export const SPORT_COORDINATORS_DIRECTORY = [
  {
    sport: "Cricket (Boys)",
    keys: ["CRICKET"],
    coordinators: [
      { name: "Shivraj Jadhav", phone: "9075636519", displayPhone: "90756 36519" },
      { name: "Atharva Kulkarni", phone: "8080988532", displayPhone: "80809 88532" },
    ],
  },
  {
    sport: "Basketball (5x5 & 3x3)",
    keys: ["BASKETBALL (5X5)", "BASKETBALL (3X3)"],
    coordinators: [
      { name: "Ghanshyam Tripathi", phone: "9284176311", displayPhone: "92841 76311" },
    ],
  },
  {
    sport: "Chess",
    keys: ["CHESS"],
    coordinators: [
      { name: "Akshit Tupkar", phone: "7028455126", displayPhone: "70284 55126" },
    ],
  },
  {
    sport: "Handball",
    keys: ["HANDBALL"],
    coordinators: [
      { name: "Atharva Kulkarni", phone: "8080988532", displayPhone: "80809 88532" },
      { name: "Prasanna Sathe", phone: "7030122575", displayPhone: "70301 22575" },
    ],
  },
  {
    sport: "Badminton",
    keys: ["BADMINTON"],
    coordinators: [
      { name: "Harsh Keshkar", phone: "8010529661", displayPhone: "80105 29661" },
      { name: "Swaraj Garud", phone: "8624884401", displayPhone: "86248 84401" },
    ],
  },
  {
    sport: "Football / Rink Football",
    keys: ["FOOTBALL", "RINK FOOTBALL"],
    coordinators: [
      { name: "Gajanan Narwade", phone: "8767462388", displayPhone: "87674 62388" },
      { name: "Daksh Bhongade", phone: "8446127690", displayPhone: "84461 27690" },
    ],
  },
  {
    sport: "Volleyball",
    keys: ["VOLLEYBALL"],
    coordinators: [
      { name: "Swanand Thakre", phone: "8446554409", displayPhone: "84465 54409" },
    ],
  },
  {
    sport: "Kabaddi",
    keys: ["KABADDI"],
    coordinators: [
      { name: "Yuvraj Patil", phone: "9657715610", displayPhone: "96577 15610" },
      { name: "Yash Jadhav", phone: "9137555855", displayPhone: "91375 55855" },
    ],
  },
  {
    sport: "Kho-Kho",
    keys: ["KHO-KHO"],
    coordinators: [
      { name: "Sairaj Shinde", phone: "8767179744", displayPhone: "87671 79744" },
      { name: "Niraj Abhang", phone: "8468954574", displayPhone: "84689 54574" },
    ],
  },
  {
    sport: "Powerlifting",
    keys: ["POWERLIFTING"],
    coordinators: [
      { name: "Kanwalpreet Singh Sandhu", phone: "9561922066", displayPhone: "95619 22066" },
    ],
  },
  {
    sport: "Tug of War",
    keys: ["TUG OF WAR"],
    coordinators: [
      { name: "Shahaji Bhosale", phone: "8308949481", displayPhone: "83089 49481" },
    ],
  },
  {
    sport: "Athletics",
    keys: ["ATHLETICS"],
    coordinators: [
      { name: "Shahaji Bhosale", phone: "8308949481", displayPhone: "83089 49481" },
    ],
  },
];

const COORDINATORS_BY_SPORT = Object.fromEntries(
  SPORT_COORDINATORS_DIRECTORY.flatMap((entry) =>
    entry.keys.map((key) => [key, entry.coordinators]),
  ),
);

/**
 * Returns student coordinators for the given sport key (e.g., "CRICKET").
 */
export const getSportCoordinators = (sportName) =>
  COORDINATORS_BY_SPORT[sportName] || [];
