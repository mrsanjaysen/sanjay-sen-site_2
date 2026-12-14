// data.jsx — candidate pipeline data for the Interviewees view

const CANDIDATES = [
  {
    id: "alexis",
    name: "Alexis Steed",
    title: "Customer Success Manager - Key Accounts",
    company: "AppFolio, Inc.",
    edu: "Bachelor's degree",
    loc: "Dallas, Texas, United States",
    avatar: "../assets/avatars/01.jpg",
    socials: ["linkedin"],
    stage: "first",        // first | further | offer | hired
    subStage: null,
    interview: { state: "none" }, // none | collecting | completed
    isHero: true,          // the candidate we drive through the flow
  },
  { id: "r1", restricted: true, stage: "first" },
  {
    id: "jordan",
    name: "Jordan Foley",
    title: "Business Development Manager",
    company: "CornerStone Staffing",
    edu: null,
    loc: "Frisco, Texas, United States",
    avatar: "../assets/avatars/03.jpg",
    socials: ["linkedin"],
    stage: "first",
    subStage: null,
    interview: { state: "none" },
  },
  {
    id: "destiny",
    name: "Destiny Coffman",
    title: "Senior Account Manager",
    company: "LaborEdge",
    edu: "Bachelor of Business Administration (BBA)",
    loc: "Dallas-Fort Worth Metroplex",
    avatar: "../assets/avatars/04.jpg",
    socials: ["linkedin"],
    stage: "first",
    subStage: null,
    interview: { state: "none" },
  },
  { id: "r2", restricted: true, stage: "first" },
  {
    id: "sharif",
    name: "Sharif Zaman",
    title: "Customer Success Manager, Lending Partnerships",
    company: "Upstart",
    edu: null,
    loc: "Austin, Texas, United States",
    avatar: "../assets/avatars/02.jpg",
    socials: ["linkedin", "facebook", "twitter"],
    stage: "first",
    subStage: null,
    interview: { state: "none" },
  },
];

const STAGES = [
  { key: "first",   label: "1st round",      base: 36 },
  { key: "further", label: "Further rounds", base: 22 },
  { key: "offer",   label: "Offer",          base: 0 },
  { key: "hired",   label: "Hired",          base: 0 },
];

const SUBSTAGES_FIRST = ["No sub-stage", "Not yet invited", "Invited", "Scheduled", "Canceled"];

Object.assign(window, { CANDIDATES, STAGES, SUBSTAGES_FIRST });
