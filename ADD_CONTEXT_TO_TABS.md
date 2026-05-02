# Quick Guide: Adding Context Selector to Remaining Tabs

## ✅ Already Done
- Command Center (saves briefs)
- Strategy Tab (has dropdown)

## 🔄 Need to Add (Copy-Paste Ready)

### For Campaigns Tab

Find line ~335 (after `function CampaignsTab() {`) and add:

```javascript
const [selectedBrief, setSelectedBrief] = useState(null);

const handleContextSelect = (brief) => {
  if (brief) {
    setP(brief.product);
    setCat(brief.categories[0] || "physical");
    setSelectedBrief(brief);
  }
};
```

Update the `run` function to use optimized prompts:

```javascript
const run=async()=>{
  if(!p.trim())return;
  setLoading(true);
  setOut("");
  
  const context = selectedBrief ? extractContextForAI(selectedBrief) : '';
  
  const prompt = mode === 'copy' 
    ? getCampaignCopyPrompt(p, cat, plt, fmt, tone, context)
    : mode === 'targeting'
    ? getCampaignTargetingPrompt(p, cat, plt, context)
    : { system: "...", user: "..." }; // creative mode
  
  await streamClaude(prompt.system, prompt.user, setOut);
  setLoading(false);
};
```

Add in JSX (after `<H icon="📢"...`):

```javascript
<ContextSelector onSelect={handleContextSelect} />
```

### For Audience Tab

Same pattern - add state, handler, update run function, add component.

### For Budget Tab

Same pattern.

### For Scheduler Tab

Same pattern.

## 🚀 Faster Way: Let Me Do It

I'll update all tabs at once for you!
