// Theme Configuration
export const T = {
  // Base colors
  bg:"#06060e",
  surface:"#0d0d1a",
  panel:"#111122",
  border:"#1a1a30",
  borderHi:"#2a2a48",
  
  // Accent colors
  accent:"#7c3aed",
  accentHi:"#9d5cf6",
  accentLo:"#7c3aed18",
  
  // Semantic colors
  fire:"#f97316",
  fireLo:"#f9731618",
  emerald:"#10b981",
  emeraldLo:"#10b98118",
  sky:"#38bdf8",
  skyLo:"#38bdf818",
  rose:"#fb7185",
  roseLo:"#fb718518",
  amber:"#fbbf24",
  amberLo:"#fbbf2418",
  
  // Text colors
  text:"#e2e8f0",
  muted:"#64748b",
  dim:"#334155",
  white:"#ffffff",
};

// Global CSS Styles
export const GCSS = [
  "@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Instrument+Sans:wght@400;500;600&display=swap');",
  "*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}",
  "body{background:"+T.bg+";color:"+T.text+";font-family:'Instrument Sans',sans-serif;}",
  "::-webkit-scrollbar{width:4px;height:4px;}",
  "::-webkit-scrollbar-track{background:transparent;}",
  "::-webkit-scrollbar-thumb{background:"+T.border+";border-radius:99px;}",
  "input,select,textarea{font-family:inherit;}",
  "input::placeholder,textarea::placeholder{color:"+T.muted+";}",
  "@keyframes spin{to{transform:rotate(360deg);}}",
  "@keyframes pulse{0%,100%{opacity:1;}50%{opacity:.4;}}",
  "@keyframes slideUp{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:translateY(0);}}",
  "@keyframes glowPulse{0%,100%{box-shadow:0 0 24px "+T.accent+"35;}50%{box-shadow:0 0 48px "+T.accent+"65;}}",
  ".su{animation:slideUp .35s ease both;}",
  ".pulse{animation:pulse 2s ease infinite;}",
].join("\n");
