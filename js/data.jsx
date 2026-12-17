// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────
const GAMES = [
  {
    id: 1,
    name: "Rush to Race : Hill Racing",
    genre: "Racing",
    rating: "PEGI 3+",
    status: "live",
    desc: "Rush to Race is a free offline hill climb racing game built for players who want a real offroad driving challenge, not just speed.. Tackle steep hill climbs, pull off mid-air stunts, and outrun rival racers — all without using a single megabyte of mobile data. Enjoy pure arcade fun anytime, anywhere — no Wi-Fi needed!",
    gradient: "linear-gradient(135deg, #1a0533 0%, #2d1052 50%, #0d1a3d 100%)",
    iconColor: "#A78BFA",
    icon: "./images/games/icon_rush-to-race.png", // 64x64 png
    iconFallback: "zap", // used if the png above fails to load
    store: "https://play.google.com/store/apps/details?id=com.indvalkaya.rushToRace",
    trailer: "https://youtu.be/7OCGT1_JPwk?si=M6QUurYxYUdc83T0",
  },
  {
    id: 2,
    name: "Race Riot : Car Crash",
    genre: "Racing",
    rating: "PEGI 3+",
    status: "live",
    desc: "Race Riot: Car Crash is a chaotic offline arcade racing game where speed, dodging, and crashing rivals are all part of the fun. Forget perfect racing lines — this is full-contact racing where anything can happen.",
    gradient: "linear-gradient(135deg, #0d1a3d 0%, #1a0533 50%, #2d1052 100%)",
    iconColor: "#7C3AED",
    icon: "./images/games/turbo-vertigo-icon.png", // 64x64 png
    iconFallback: "arrow", // used if the png above fails to load
    store: "https://play.google.com/store/apps/details?id=com.indvalkaya.raceriot",
    trailer: "https://youtu.be/kg0sguLGQSI?si=roYkNFAUwRzvW1Tu",
  },
  {
    id: 3,
    name: "Gledekan Racing",
    genre: "Arcade Racing",
    status: "live",
    desc: "Race a homemade, engine-free cart downhill in this chaotic Indonesian arcade racing game. Battle a pack of rivals, dodge hazards, unlock rider skins, and compete in Quick Race or Championship mode. Play offline anytime.",
    gradient: "linear-gradient(135deg, #123b52 0%, #126b76 50%, #16304c 100%)",
    iconColor: "#67E8F9",
    iconFallback: "zap",
    store: "https://play.google.com/store/apps/details?id=com.indvalkaya.gledekanracing",
  },
  {
    id: 4,
    name: "Duckfall Protocol",
    genre: "Roguelike Shooter",
    status: "live",
    desc: "Pilot a tiny robot boat against endless waves of rubber ducks and giant bosses. Build a new arsenal each run, unlock heroes and pets, upgrade your garage, and explore three chapters. Play offline.",
    gradient: "linear-gradient(135deg, #102d46 0%, #155a70 50%, #16274a 100%)",
    iconColor: "#67E8F9",
    iconFallback: "gamepad",
    store: "https://play.google.com/store/apps/details?id=com.indovalkaya.duckfallprotocol",
    demo: "./media/duckfall-1_0_0.zip",
  },
];
