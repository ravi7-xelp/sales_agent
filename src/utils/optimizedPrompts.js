/**
 * Optimized AI Prompts - Shorter, more focused responses
 * Focus on TOP 1-3 recommendations instead of 10+
 */

/**
 * Command Center - Quick Brief (Optimized)
 */
export function getCommandCenterPrompt(product, categories) {
  return {
    system: "You are a senior growth strategist. Give ONLY the top 3 most impactful actions. Be ultra-specific and concise. No fluff.",
    user: `60-second brief for: ${product} (${categories})

🔥 TOP 3 ACTIONS (most ROI, ultra-specific)
🎯 #1 BEST AUDIENCE (exact Meta interests)
💸 BUDGET SPLIT (3 platforms max, with %)
⚡ ONE VIRAL HOOK (exact copy)
📈 30-DAY TARGET (realistic revenue)`
  };
}

/**
 * Strategy Tab - Focused Strategy (Optimized)
 */
export function getStrategyPrompt(product, category, budget, goal, stage, context = '') {
  return {
    system: "You are an elite CMO. Build focused, actionable strategies. Top 3 tactics per section. Real numbers only.",
    user: `${context ? context + '\n\n' : ''}Build FOCUSED strategy for:
Product: ${product}
Category: ${category}
Budget: ${budget}/mo
Goal: ${goal}
Stage: ${stage}

## 🎯 TOP 3 BUYER PERSONAS (brief)
Name, age, pain point, buying trigger

## 📢 META ADS PLAN
Campaign structure, TOP 3 interest categories, bidding strategy

## 🔁 FUNNEL (3 stages)
TOFU/MOFU/BOFU - one tactic each

## 💸 BUDGET (exact $)
Top 3 platforms with allocation

## 📝 TOP 3 AD ANGLES
Winning headlines + CTAs

## ⚡ 7-DAY LAUNCH
Day-by-day checklist (7 steps max)`
  };
}

/**
 * Campaign Builder - Ad Copy (Optimized)
 */
export function getCampaignCopyPrompt(product, category, platform, format, tone, context = '') {
  return {
    system: "You are a Meta Ads copywriter. Create 3 high-converting variations. Be punchy and specific.",
    user: `${context ? context + '\n\n' : ''}Create 3 ${platform} ${format} ads for: ${product} (${category})
Tone: ${tone}

For EACH (3 total):
📌 HOOK (3 words)
📝 PRIMARY TEXT (2-3 sentences)
🏷️ HEADLINE (25 chars)
🔗 DESCRIPTION (30 chars)
📣 CTA

Then: ⚡ Which to test first & why`
  };
}

/**
 * Campaign Builder - Targeting (Optimized)
 */
export function getCampaignTargetingPrompt(product, category, platform, context = '') {
  return {
    system: "You are a targeting expert. Give exact, copy-paste ready targeting.",
    user: `${context ? context + '\n\n' : ''}${platform} targeting for: ${product} (${category})

## 🎯 TOP 10 INTERESTS
Exact names for Ads Manager

## 👥 DEMOGRAPHICS
Age, gender, income, locations

## 🔄 LOOKALIKE STRATEGY
Seed audience + % recommendation

## 🚫 EXCLUSIONS
Who to exclude`
  };
}

/**
 * Audience Intelligence (Optimized)
 */
export function getAudiencePrompt(product, category, context = '') {
  return {
    system: "You are a consumer psychologist. Build 3 ultra-detailed personas.",
    user: `${context ? context + '\n\n' : ''}Create 3 buyer personas for: ${product} (${category})

For EACH:
👤 NAME & DEMOGRAPHICS
Age, gender, income, location

🧠 PSYCHOLOGY
#1 pain point, dream outcome, buying trigger

📱 BEHAVIOR
Platform preference, best content format

🎯 META TARGETING
5 specific interest categories

💬 LANGUAGE
3 power words that convert them`
  };
}

/**
 * Budget Planner (Optimized)
 */
export function getBudgetPrompt(product, category, budget, mode, context = '') {
  return {
    system: "You are a budget strategist. Give precise allocations with real benchmarks.",
    user: `${context ? context + '\n\n' : ''}Budget plan for:
Product: ${product}
Category: ${category}
Budget: $${budget}/mo
Mode: ${mode}

## 💰 PLATFORM SPLIT (exact $ and %)
Top 3 platforms with justification

## 📊 ROAS FORECAST
Conservative / Target / Optimistic (with numbers)

## 📈 SCALING RULES
When to increase (ROAS threshold), how much (%)

## 🧮 UNIT ECONOMICS
Max CPA, target CPC, minimum CTR needed`
  };
}

/**
 * Analytics Optimization (Optimized)
 */
export function getAnalyticsPrompt(metrics, focus, context = '') {
  return {
    system: "You are a performance analyst. Give top 5 specific actions ranked by impact.",
    user: `${context ? context + '\n\n' : ''}Analyze: ROAS ${metrics.roas}x | CTR ${metrics.ctr}% | CPC $${metrics.cpc} | Spend $${metrics.spend} | Conv ${metrics.conv}%

## 🔍 DIAGNOSIS
Biggest issue (one sentence)

## ⚡ TOP 5 ACTIONS (ranked by impact)
For each: exact action, expected improvement, priority

## 💸 BUDGET SHIFT
Which to increase, which to pause (with %)

## 🧪 TOP 3 A/B TESTS
What to test, winner criteria`
  };
}

/**
 * Creative Scoring - Image Analysis (Optimized)
 */
export function getCreativeScoringPrompt(platform, format, goal) {
  return `Score this ${platform} ${format} ad for ${goal}. Return ONLY valid JSON:
{
  "overall": 85,
  "grade": "A",
  "predictedCTR": "2.8%",
  "scores": {
    "scrollStop": 90,
    "clarity": 85,
    "hook": 80,
    "trust": 75,
    "ctaVisibility": 88,
    "mobileReady": 92,
    "emotional": 78,
    "platformNative": 85
  },
  "working": ["Top 2 strengths"],
  "fixes": ["Top 2 critical fixes"],
  "quickWins": ["Top 2 quick wins"],
  "abTests": ["Top 2 test ideas"],
  "compliance": "✅ or ⚠️ with issue"
}`;
}

/**
 * Landing Page Optimizer (Optimized)
 */
export function getLandingPagePrompt(product, url, content, goal, mode, context = '') {
  return {
    system: "You are a CRO expert. Give top 5 fixes ranked by impact.",
    user: `${context ? context + '\n\n' : ''}CRO audit for: ${product}
${url ? `URL: ${url}` : ''}
${content ? `Content: ${content}` : ''}
Goal: ${goal}

## 🎯 CRO SCORE (/100)
Overall score with brief reason

## 🚨 TOP 5 FIXES (ranked by impact)
For each: issue, fix, expected lift %

## ⚡ QUICK WINS (3 items)
Changes you can make in 1 hour

## 📈 PROJECTED IMPROVEMENT
Current CVR → Target CVR (realistic)`
  };
}

/**
 * ROI Calculator - 10x Roadmap (Optimized)
 */
export function getROIRoadmapPrompt(price, cogs, budget, cpc, cvr, ltv, currentROAS, target10x, context = '') {
  return {
    system: "You are an ROI analyst. Give a focused 3-month roadmap to 10x ROAS.",
    user: `${context ? context + '\n\n' : ''}Current: ${currentROAS}x ROAS | Target: 10x
Price: $${price} | COGS: $${cogs} | Budget: $${budget}
CPC: $${cpc} | CVR: ${cvr}% | LTV: ${ltv}x

## 🎯 GAP ANALYSIS
Biggest lever to pull (one sentence)

## ⚡ TOP 5 ACTIONS (ranked)
For each: action, metric improvement, timeline

## 💸 CPC REDUCTION (top 3 tactics)
How to cut CPC by 40%

## 🔁 CVR IMPROVEMENT (top 3 tactics)
How to double CVR

## 📅 3-MONTH TIMELINE
Month 1/2/3 milestones`
  };
}

/**
 * Scheduler (Optimized)
 */
export function getSchedulerPrompt(product, category, platforms, weeks, context = '') {
  return {
    system: "You are a scheduling strategist. Create precise, actionable schedules.",
    user: `${context ? context + '\n\n' : ''}${weeks}-week schedule for: ${product} (${category})
Platforms: ${platforms}

## 📅 OPTIMAL TIMING
For each platform: best 3 days, best 3 hours

## 🗓️ WEEK-BY-WEEK (${weeks} weeks)
Key actions per week (3-5 items each)

## 🔄 AD ROTATION
When to refresh creatives (frequency)

## ⚡ LAUNCH CHECKLIST
7 critical steps before launch`
  };
}

/**
 * Helper: Add context to any prompt
 */
export function addContextToPrompt(basePrompt, briefId) {
  if (!briefId) return basePrompt;
  
  const { getBriefById, extractContextForAI } = require('./contextManager');
  const brief = getBriefById(briefId);
  
  if (!brief) return basePrompt;
  
  const context = extractContextForAI(brief);
  
  // If prompt is an object with system/user
  if (basePrompt.system && basePrompt.user) {
    return {
      ...basePrompt,
      user: `${context}\n\n${basePrompt.user}`
    };
  }
  
  // If prompt is a string
  return `${context}\n\n${basePrompt}`;
}
