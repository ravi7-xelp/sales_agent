# Context System Implementation Guide

## Overview
This document explains the new intelligent context management system that:
1. **Saves** Command Center briefs automatically
2. **Reuses** context across all modules via dropdown
3. **Auto-fills** forms with AI-suggested inputs
4. **Optimizes** prompts for shorter, more focused responses

## Files Created

### 1. `/src/utils/contextManager.js`
- Manages localStorage for brief history
- Saves/retrieves product searches
- Provides dropdown options
- Extracts context for AI

### 2. `/src/utils/optimizedPrompts.js`
- Shorter, focused prompts (TOP 3 instead of 10)
- Context-aware prompt generation
- All modules covered

### 3. `/src/components/common/ContextSelector.jsx`
- Dropdown component for selecting previous searches
- Shows info tooltip
- Triggers auto-fill callback

### 4. `/src/utils/constants.js`
- Extracted PRODUCT_TYPES, PLATFORMS, NAV
- Centralized configuration

### 5. `/src/utils/theme.js`
- Extracted T (theme) and GCSS
- Centralized styling

### 6. `/src/utils/api.js`
- Extracted streamKimi, scoreOneImage
- Centralized API logic

### 7. Common Components
- `/src/components/common/Card.jsx`
- `/src/components/common/Button.jsx`
- `/src/components/common/Field.jsx`
- `/src/components/common/Select.jsx`
- `/src/components/common/Pill.jsx`
- `/src/components/common/AIBox.jsx`
- `/src/components/common/StatCard.jsx`
- `/src/components/common/Header.jsx`

## How It Works

### Step 1: User Searches in Command Center
```javascript
// User enters: "smart rings"
// AI generates brief
// System automatically saves:
{
  id: "1704123456789",
  product: "smart rings",
  categories: ["physical", "digital"],
  response: "🔥 TOP 3 ACTIONS...",
  summary: "Focus on health-conscious millennials...",
  timestamp: "2025-01-01T12:00:00Z"
}
```

### Step 2: User Goes to Strategy Tab
```javascript
// ContextSelector shows dropdown:
// "📦 smart rings (1/1/2025)"

// User selects it
// AI auto-fills:
product = "smart rings"
category = "physical"
// And adds context to prompt
```

### Step 3: AI Uses Context
```javascript
// Prompt becomes:
`Product Context: smart rings
Categories: Physical Products, Digital / Courses
Previous Analysis: Focus on health-conscious millennials...

Build FOCUSED strategy for:
Product: smart rings
...`
```

## Implementation Steps

### Phase 1: Update App.jsx Imports (DONE)
```javascript
import { T, GCSS } from "./utils/theme";
import { PRODUCT_TYPES, PLATFORMS, NAV } from "./utils/constants";
import { streamKimi, streamClaude } from "./utils/api";
import { saveBrief, getBriefById } from "./utils/contextManager";
import { getCommandCenterPrompt } from "./utils/optimizedPrompts";
```

### Phase 2: Update Command Center (DONE)
```javascript
const getInsight = async () => {
  // ... existing code ...
  const prompt = getCommandCenterPrompt(product, cats);
  const response = await streamClaude(prompt.system, prompt.user, setBrief);
  
  // Save to history
  if (response && response.length > 0) {
    saveBrief({
      product: product,
      categories: types,
      response: response
    });
  }
};
```

### Phase 3: Update Strategy Tab (TODO)
```javascript
import { ContextSelector } from '../components/common/ContextSelector';
import { getStrategyPrompt } from '../utils/optimizedPrompts';
import { extractContextForAI } from '../utils/contextManager';

function StrategyTab() {
  const [p, setP] = useState("");
  const [selectedBrief, setSelectedBrief] = useState(null);
  
  // Handle context selection
  const handleContextSelect = (brief) => {
    if (brief) {
      setP(brief.product);
      setCat(brief.categories[0] || "physical");
      setSelectedBrief(brief);
    } else {
      setSelectedBrief(null);
    }
  };
  
  const run = async () => {
    // Get context if available
    const context = selectedBrief ? extractContextForAI(selectedBrief) : '';
    
    // Use optimized prompt
    const prompt = getStrategyPrompt(p, cat, budget, goal, stage, context);
    await streamClaude(prompt.system, prompt.user, setOut);
  };
  
  return (
    <div>
      <H icon="🧠" title="AI Strategy Engine" ... />
      
      {/* Add Context Selector */}
      <ContextSelector onSelect={handleContextSelect} />
      
      <Card>
        {/* Rest of form */}
      </Card>
    </div>
  );
}
```

### Phase 4: Update All Other Tabs (TODO)
Apply same pattern to:
- CampaignsTab
- AudienceTab
- SchedulerTab
- BudgetTab
- AnalyticsTab
- LandingPageTab
- ROICalculatorTab

## Optimized Prompts - Before vs After

### Before (Command Center)
```
Rapid 60-second sales intelligence brief for:
Product: smart rings
Categories: Physical Products, Digital / Courses

🔥 TOP 3 HIGHEST-ROI ACTIONS RIGHT NOW (ultra-specific)
🎯 BEST AUDIENCE to target first (with real Meta interest examples)
💸 RECOMMENDED BUDGET SPLIT across platforms
⚡ ONE viral hook/angle that could make this go viral
📈 REALISTIC 30-day revenue target with proper execution
```

**Result**: 500-800 words, sometimes too verbose

### After (Optimized)
```
60-second brief for: smart rings (Physical Products, Digital / Courses)

🔥 TOP 3 ACTIONS (most ROI, ultra-specific)
🎯 #1 BEST AUDIENCE (exact Meta interests)
💸 BUDGET SPLIT (3 platforms max, with %)
⚡ ONE VIRAL HOOK (exact copy)
📈 30-DAY TARGET (realistic revenue)
```

**Result**: 200-300 words, focused and actionable

## Strategy Tab - Before vs After

### Before
```
Build a COMPLETE AI Sales Strategy for:
...
## 🎯 MARKET & AUDIENCE ANALYSIS
3 buyer personas with demographics, psychographics, pain points, buying triggers

## 📢 META ADS MASTER PLAN
Campaign structure (Awareness/Traffic/Conversion), ad formats, exact interest categories...
[10+ sections, 1000+ words]
```

### After
```
Build FOCUSED strategy for:
...
## 🎯 TOP 3 BUYER PERSONAS (brief)
Name, age, pain point, buying trigger

## 📢 META ADS PLAN
Campaign structure, TOP 3 interest categories, bidding strategy

## 🔁 FUNNEL (3 stages)
TOFU/MOFU/BOFU - one tactic each
[7 sections, 400-500 words]
```

## Campaign Builder - Before vs After

### Before (Copy Mode)
```
Create 5 high-converting Facebook carousel ad variations for: smart rings

For EACH variation:
📌 HOOK (first 3 words that stop the scroll)
📝 PRIMARY TEXT (3-4 sentences, benefit-driven)
🏷️ HEADLINE (25 chars max)
🔗 DESCRIPTION (30 chars max)
📣 CTA BUTTON
🧠 PSYCHOLOGICAL TRIGGER USED

Then: ⚡ Which to test first & why | 🔄 A/B test setup | 🚨 Policy flags to avoid
```

**Result**: 5 variations = 800-1000 words

### After
```
Create 3 Facebook carousel ads for: smart rings (Physical Products)
Tone: urgent

For EACH (3 total):
📌 HOOK (3 words)
📝 PRIMARY TEXT (2-3 sentences)
🏷️ HEADLINE (25 chars)
🔗 DESCRIPTION (30 chars)
📣 CTA

Then: ⚡ Which to test first & why
```

**Result**: 3 variations = 400-500 words

## Benefits

### 1. Time Savings
- **Before**: Enter product details in every tab (12 times)
- **After**: Enter once in Command Center, reuse everywhere

### 2. Consistency
- **Before**: Might describe product differently across tabs
- **After**: AI uses same context, ensures consistency

### 3. Better AI Responses
- **Before**: AI has no context from previous searches
- **After**: AI knows what you already learned, builds on it

### 4. Shorter, Focused Responses
- **Before**: 10 strategies, 5 ad variations, overwhelming
- **After**: TOP 3 strategies, 3 ad variations, actionable

### 5. Faster Iteration
- **Before**: Read 1000 words to find the one good idea
- **After**: Read 300 words, all high-impact

## User Flow Example

### Scenario: Launching Smart Rings Campaign

**Step 1: Command Center**
```
User: "smart rings for health tracking"
AI: 
🔥 TOP 3 ACTIONS
1. Target fitness enthusiasts 25-40 on Instagram
2. Run carousel ads showing sleep/heart rate data
3. Partner with fitness influencers for UGC

🎯 #1 AUDIENCE: Fitness & Wellness, Wearable Technology, Health Tracking
💸 BUDGET: Instagram 50%, Facebook 30%, TikTok 20%
⚡ HOOK: "Your finger knows more than your doctor"
📈 TARGET: $15K revenue in 30 days (3% CVR, $99 AOV)

[Saved to history automatically]
```

**Step 2: Strategy Tab**
```
User: Selects "smart rings (1/1/2025)" from dropdown
AI auto-fills:
- Product: "smart rings for health tracking"
- Category: "Physical Products"

User: Clicks "Generate Strategy"
AI (with context):
Product Context: smart rings for health tracking
Previous Analysis: Target fitness enthusiasts 25-40...

## 🎯 TOP 3 BUYER PERSONAS
1. Fitness Sarah, 28, wants better sleep tracking, buys when sees results
2. Tech Tom, 35, early adopter, buys when sees innovation
3. Health Hannah, 42, preventive health focus, buys when doctor-approved

[Continues with focused strategy]
```

**Step 3: Campaign Builder**
```
User: Selects "smart rings (1/1/2025)" from dropdown
AI auto-fills:
- Product: "smart rings for health tracking"
- Platform: Instagram (from previous analysis)

User: Clicks "Generate Ad Copy"
AI (with context):
Product Context: smart rings for health tracking
Previous Analysis: Target fitness enthusiasts, carousel ads...

3 Instagram carousel ads:

AD 1:
📌 Sleep Better Tonight
📝 Track your sleep cycles, heart rate, and recovery. Your finger knows what your body needs.
🏷️ Smart Ring - $99
🔗 Science-backed health tracking
📣 SHOP_NOW

[2 more variations]

⚡ Test AD 1 first - strongest hook for fitness audience
```

## Testing the System

### Test 1: Save Brief
```javascript
// In Command Center
1. Enter "organic coffee beans"
2. Select categories: Physical Products
3. Click "Get Brief"
4. Check browser console: "✅ Brief saved to history"
5. Open DevTools > Application > Local Storage
6. Find key: "ai_sales_agent_context"
7. Verify JSON array with your brief
```

### Test 2: Load Context
```javascript
// In Strategy Tab
1. Look for "🧠 Use Previous Search" section
2. Dropdown should show: "📦 organic coffee beans (1/1/2025)"
3. Select it
4. Product field should auto-fill
5. Category should auto-fill
6. Click "Generate Strategy"
7. AI response should reference previous context
```

### Test 3: Clear History
```javascript
// In browser console
localStorage.removeItem('ai_sales_agent_context');
// Refresh page
// Context selector should not appear (no history)
```

## Next Steps

### Immediate (This Session)
1. ✅ Create utility files
2. ✅ Create common components
3. ✅ Update App.jsx imports
4. ✅ Update Command Center to save briefs
5. ⏳ Update Strategy Tab with ContextSelector
6. ⏳ Test the flow

### Short Term (Next Session)
1. Update all remaining tabs with ContextSelector
2. Add "Clear History" button in settings
3. Add brief preview/edit feature
4. Add export history feature

### Medium Term (Next Week)
1. Add brief comparison (compare 2 saved briefs)
2. Add brief templates
3. Add collaborative features (share briefs)
4. Add analytics (which briefs perform best)

## Troubleshooting

### Issue: Context not saving
**Solution**: Check browser console for errors, verify localStorage is enabled

### Issue: Dropdown not showing
**Solution**: Make sure you've searched something in Command Center first

### Issue: Auto-fill not working
**Solution**: Check that onSelect callback is properly connected

### Issue: AI not using context
**Solution**: Verify extractContextForAI is being called and added to prompt

## Code Snippets for Quick Implementation

### Add to any tab:
```javascript
import { ContextSelector } from '../components/common/ContextSelector';
import { extractContextForAI } from '../utils/contextManager';
import { getXXXPrompt } from '../utils/optimizedPrompts';

function MyTab() {
  const [selectedBrief, setSelectedBrief] = useState(null);
  
  const handleContextSelect = (brief) => {
    if (brief) {
      // Auto-fill your form fields
      setProduct(brief.product);
      setCategory(brief.categories[0]);
      setSelectedBrief(brief);
    }
  };
  
  const run = async () => {
    const context = selectedBrief ? extractContextForAI(selectedBrief) : '';
    const prompt = getXXXPrompt(product, category, ..., context);
    await streamClaude(prompt.system, prompt.user, setOutput);
  };
  
  return (
    <div>
      <ContextSelector onSelect={handleContextSelect} />
      {/* Rest of your component */}
    </div>
  );
}
```

## Summary

This context system transforms the app from 12 isolated tools into an intelligent, connected workflow where:
- **AI learns** from your previous searches
- **Forms auto-fill** based on context
- **Responses are shorter** and more focused
- **Consistency** is maintained across all modules
- **Time is saved** by not re-entering information

The user experience becomes:
1. Search once in Command Center
2. Reuse that context everywhere
3. Get focused, actionable insights
4. Build complete campaigns faster

---

**Status**: Phase 1-2 Complete, Phase 3-4 In Progress
**Next Action**: Update Strategy Tab with ContextSelector
