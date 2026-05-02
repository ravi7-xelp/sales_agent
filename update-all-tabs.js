// Script to show what needs to be added to each remaining tab
// Copy-paste these updates into src/App.jsx

const updates = {
  SchedulerTab: {
    addState: `const [selectedBrief, setSelectedBrief] = useState(null);`,
    addHandler: `
const handleContextSelect = (brief) => {
  if (brief) {
    setP(brief.product);
    setCat(brief.categories[0] || "physical");
    setSelectedBrief(brief);
  }
};`,
    updateRun: `
const run=async()=>{
  if(!p.trim())return;
  setLoading(true);
  setOut("");
  
  const context = selectedBrief ? extractContextForAI(selectedBrief) : '';
  const plts=selP.map(id=>PLATFORMS.find(x=>x.id===id)?.label).join(", ");
  const prompt = getSchedulerPrompt(p, cat, plts, weeks, context);
  
  await streamClaude(prompt.system, prompt.user, setOut);
  setLoading(false);
};`,
    addJSX: `<ContextSelector onSelect={handleContextSelect} />`
  },
  
  BudgetTab: {
    addState: `const [selectedBrief, setSelectedBrief] = useState(null);`,
    addHandler: `
const handleContextSelect = (brief) => {
  if (brief) {
    setP(brief.product);
    setCat(brief.categories[0] || "physical");
    setSelectedBrief(brief);
  }
};`,
    updateRun: `
const run=async()=>{
  if(!p.trim()||!budget)return;
  setLoading(true);
  setOut("");
  
  const context = selectedBrief ? extractContextForAI(selectedBrief) : '';
  const prompt = getBudgetPrompt(p, cat, budget, mode, context);
  
  await streamClaude(prompt.system, prompt.user, setOut);
  setLoading(false);
};`,
    addJSX: `<ContextSelector onSelect={handleContextSelect} />`
  },
  
  LandingPageTab: {
    addState: `const [selectedBrief, setSelectedBrief] = useState(null);`,
    addHandler: `
const handleContextSelect = (brief) => {
  if (brief) {
    setProduct(brief.product);
    setSelectedBrief(brief);
  }
};`,
    updateRun: `
const run = async () => {
  setLoading(true);
  setOut("");
  
  const context = selectedBrief ? extractContextForAI(selectedBrief) : '';
  const prompt = getLandingPagePrompt(product, url, html, goal, mode, context);
  
  await streamClaude(prompt.system, prompt.user, setOut);
  setLoading(false);
};`,
    addJSX: `<ContextSelector onSelect={handleContextSelect} />`
  },
  
  ROICalculatorTab: {
    note: "ROI Calculator doesn't need context - it's pure calculation based"
  }
};

console.log("Updates needed for each tab:", updates);
