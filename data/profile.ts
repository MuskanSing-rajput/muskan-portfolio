export const profile = {
  email: "muskansingh7105@gmail.com", phone: "+91 9770626211",
  github: "", linkedin: "", // add your URLs; empty links stay hidden
  photo: "/images/muskan-hero.png" as string, resume: "/resume/Muskan-Singh-Resume.pdf",
};
export const skills = {
  Frontend: ["HTML5","CSS3","JavaScript","TypeScript","React.js","Next.js","React Native","Bootstrap","Tailwind CSS","jQuery"],
  Backend: ["Node.js","Express.js"],
  Database: ["MongoDB","SQL","PostgreSQL"],
  "Languages and more": ["C","C++","Python","Machine Learning","Git","Agile/Scrum"],
};
export const jobs = [
  { role: "Full Stack Developer", org: "Quantech Trends Private Limited, Raipur, Chhattisgarh", date: "4 December 2025 – Present (1+ year)", points: [
    "Design and develop white-label web and mobile trading platforms with reusable, brand-configurable React.js and React Native/Expo components.",
    "Build responsive, high-performance, accessible MERN interfaces from design specifications.",
    "Develop Node.js and Express.js services and integrate REST APIs and third-party services.",
    "Keep UX consistent and code maintainable across web and mobile."] },
  { role: "MERN Stack Developer Intern", org: "The RD Group of Industries, Gurugram", date: "June – September 2025", points: [
    "SPC e-commerce and networking platform: frontend and admin dashboard with role-based access.",
    "REST APIs for authentication, KYC, referrals, commissions and products, under senior guidance.",
    "Designed a multi-level referral system and built admin panel components."] },
];
export const projects = [
  {
    name: "Tradejaguar",
    kind: "Multi-asset trading platform",
    text: "Full-stack portal for Forex, CFDs and crypto with MetaTrader 5 integration and tick synchronisation.",
    work: "Architected and built it: live charts, portfolio analytics, copy trading, commission reports, Web3 wallets, KYC and role-based login.",
    tags: ["Next.js","Node.js","MT5","Web3"],
    links: [["Live demo","https://tradejaguar.com/"]],
    apk: { href: "https://github.com/MuskanSing-rajput/muskan-portfolio/releases/download/Tradejaguar/application-95dea2f3-b9cd-4465-a1e4-b71eb61c44c3.apk", filename: "Tradejaguar.apk", label: "Download APK" },
    images: [
      "/images/tradejaguar.png",
      "/images/tradejaguar2.png",
      "/images/tradejaguar3.png",
      "/images/tradejaguar4.png",
      "/images/tradejaguar5.png",
      "/images/tradejaguar6.png",
    ],
    mobile: false,
  },
  {
    name: "MyTradexAi",
    kind: "AI algorithmic trading platform",
    text: "AI-driven algorithmic trading, strategy building and backtesting platform for Crypto and Forex traders — from beginner automation to quantitative execution.",
    work: "AI strategy builder (prompts, indicator blocks, Pine Script & YAML), historical backtesting (1m–1w with win rate & drawdown), AI trade desk live signals, paper/live execution, and smart risk management.",
    tags: ["Next.js","TypeScript","AI Trading","Backtesting"],
    links: [["Live demo","https://mytradexai.com/"],["Play Store","https://play.google.com/store/apps/details?id=com.mytradexai.app&hl=en_IN"]],
    images: ["/images/mytradex.png","/images/mytradex2.png","/images/mytradex3.png","/images/mytradex4.png","/images/mytradex5.png"],
    mobile: false,
  },
  {
    name: "Uptrender",
    kind: "AI algo trading mobile app",
    text: "Cross-platform app with real-time AI strategy deployment and paper trading.",
    work: "Built the app, live price feeds, P&L tracking, copy trading, multi-broker modules, Google OAuth, MetaMask and the landing site.",
    tags: ["React Native","TypeScript","Expo Router","Socket.IO"],
    links: [["Live demo","https://uptrender.in/"],["Play Store","https://play.google.com/store/apps/details?id=com.uptrender12.uptrender&hl=en"]],
    images: ["/images/uptrend.png","/images/uptrend2.png","/images/uptrend3.png","/images/uptrend4.png","/images/uptrend5.png"],
    mobile: true,
  },
  {
    name: "Real Estate Website",
    kind: "Property listing platform",
    text: "Listings for brokers, builders, buyers, admins and property owners.",
    work: "Built secure login, property management with image uploads, search filters, JWT APIs and property verification.",
    tags: ["React (Vite)","Node.js","MongoDB","JWT"],
    links: [["Live demo","https://sthaannix-real-estate2-sand.vercel.app/"]],
    images: ["/images/realstate.png","/images/realstate2.png","/images/realstate3.png"],
    mobile: false,
  },
];
