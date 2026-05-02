// Product Types Configuration
export const PRODUCT_TYPES = [
  {id:"physical",label:"Physical Products",icon:"📦",color:"#f97316",   eg:"clothing, electronics, home goods"},
  {id:"digital", label:"Digital / Courses", icon:"💻",color:"#38bdf8",    eg:"ebooks, software, online courses"},
  {id:"beauty",  label:"Beauty & Wellness", icon:"✨",color:"#fb7185",   eg:"skincare, supplements, cosmetics"},
  {id:"services",label:"Services / Agency", icon:"🤝",color:"#10b981",eg:"consulting, freelance, SaaS"},
];

// Platform Configuration
export const PLATFORMS = [
  {id:"facebook", label:"Facebook",  icon:"F",  color:"#1877f2"},
  {id:"instagram",label:"Instagram", icon:"IG", color:"#e1306c"},
  {id:"google",   label:"Google",    icon:"G",  color:"#34a853"},
  {id:"tiktok",   label:"TikTok",    icon:"TK", color:"#ff0050"},
  {id:"youtube",  label:"YouTube",   icon:"▶",  color:"#ff0000"},
  {id:"email",    label:"Email",     icon:"@",  color:"#fbbf24"},
  {id:"sms",      label:"SMS",       icon:"✉",  color:"#10b981"},
];

// Navigation Configuration
export const NAV = [
  {id:"command",  label:"Command Center", icon:"⚡"},
  {id:"strategy", label:"AI Strategy",   icon:"🧠"},
  {id:"campaigns",label:"Campaigns",     icon:"📢"},
  {id:"audience", label:"Audience",      icon:"🎯"},
  {id:"schedule", label:"Scheduler",     icon:"📅"},
  {id:"budget",   label:"Budget",        icon:"💰"},
  {id:"analytics",label:"Analytics",     icon:"📊"},
  {id:"creative", label:"Creative Score",icon:"🎨"},
  {id:"landing",  label:"Landing Page",  icon:"🏠"},
  {id:"metawrite",label:"Auto-Launch Ads",icon:"🚀"},
  {id:"roi",      label:"ROI Calculator",icon:"🧮"},
  {id:"connect",  label:"Integrations",  icon:"🔗"},
];

// Demo Campaign Data
export const DEMO_CAMPAIGNS = [
  {id:"1",name:"Retargeting — Website Visitors 30d", status:"ACTIVE",  objective:"CONVERSIONS",   spend:"2840", impressions:"98200",  clicks:"3120", ctr:"3.18", cpc:"0.91", roas:"7.4", budget:"120"},
  {id:"2",name:"LAL 1% — Purchase Seed",             status:"ACTIVE",  objective:"CONVERSIONS",   spend:"1920", impressions:"210400", clicks:"4820", ctr:"2.29", cpc:"0.40", roas:"5.2", budget:"90" },
  {id:"3",name:"Cold — Interest Broad (TOF)",         status:"ACTIVE",  objective:"REACH",         spend:"980",  impressions:"540000", clicks:"3240", ctr:"0.60", cpc:"0.30", roas:"1.8", budget:"50" },
  {id:"4",name:"Dynamic Product Ads — All Visitors",  status:"ACTIVE",  objective:"CATALOG_SALES", spend:"1640", impressions:"74000",  clicks:"2960", ctr:"4.00", cpc:"0.55", roas:"6.1", budget:"80" },
  {id:"5",name:"Instagram Stories — MOFU",            status:"PAUSED",  objective:"TRAFFIC",       spend:"560",  impressions:"89000",  clicks:"1340", ctr:"1.51", cpc:"0.42", roas:"2.3", budget:"40" },
  {id:"6",name:"Video Views — Brand Awareness",       status:"ACTIVE",  objective:"VIDEO_VIEWS",   spend:"480",  impressions:"312000", clicks:"940",  ctr:"0.30", cpc:"0.51", roas:"0.9", budget:"30" },
];
