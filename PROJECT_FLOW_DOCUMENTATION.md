# AI Sales Agent - Complete Project Flow Documentation

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Technology Stack](#technology-stack)
4. [System Flow](#system-flow)
5. [Feature Breakdown](#feature-breakdown)
6. [API Integration](#api-integration)
7. [User Journey](#user-journey)
8. [Data Flow](#data-flow)
9. [Setup & Deployment](#setup--deployment)
10. [Troubleshooting](#troubleshooting)

---

## 🎯 Project Overview

**AI Sales Agent** is a comprehensive web application that helps businesses create, manage, and optimize advertising campaigns across multiple platforms using AI-powered insights.

### Key Capabilities:
- Generate complete marketing strategies
- Create ad copy for multiple platforms
- Analyze and score ad creatives
- Optimize campaign performance
- Calculate ROI and forecast revenue
- Connect to Meta Ads for live data

### Target Users:
- Marketing agencies
- E-commerce businesses
- Digital marketers
- Small business owners
- Freelance marketers

---

## 🏗️ Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        User Browser                          │
│  ┌────────────────────────────────────────────────────────┐ │
│  │              React Application (SPA)                    │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐            │ │
│  │  │ Command  │  │ Strategy │  │ Campaign │  ... (12)  │ │
│  │  │ Center   │  │   Tab    │  │ Builder  │            │ │
│  │  └──────────┘  └──────────┘  └──────────┘            │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTPS Requests
                            ▼
        ┌───────────────────────────────────────┐
        │         External APIs                  │
        │  ┌─────────────────────────────────┐  │
        │  │  OpenRouter API                 │  │
        │  │  (Kimi AI - moonshotai/kimi-k2)│  │
        │  └─────────────────────────────────┘  │
        │  ┌─────────────────────────────────┐  │
        │  │  Meta Graph API (Optional)      │  │
        │  │  (Facebook/Instagram Ads)       │  │
        │  └─────────────────────────────────┘  │
        └───────────────────────────────────────┘
```

### Component Architecture

```
src/
├── App.jsx (Main Application)
│   ├── Navigation Sidebar
│   ├── Tab Router
│   └── 12 Feature Tabs
│       ├── CommandCenter
│       ├── StrategyTab
│       ├── CampaignsTab
│       ├── AudienceTab
│       ├── SchedulerTab
│       ├── BudgetTab
│       ├── AnalyticsTab
│       ├── CreativeScoringTab
│       ├── LandingPageTab
│       ├── MetaWriteTab
│       ├── ROICalculatorTab
│       └── IntegrationsTab
└── main.jsx (Entry Point)
```

---

## 💻 Technology Stack

### Frontend
- **Framework**: React 18.2.0
- **Build Tool**: Vite 5.0.0
- **Language**: JavaScript (JSX)
- **Styling**: Inline styles with custom design system
- **State Management**: React Hooks (useState, useEffect, useRef)

### AI Integration
- **Provider**: OpenRouter
- **Model**: Kimi AI (moonshotai/kimi-k2)
- **Features**: 
  - Text generation (streaming)
  - Vision API (image analysis)
  - Max tokens: 2000 per request
  - Temperature: 0.7

### External APIs
- **OpenRouter API**: AI text and vision processing
- **Meta Graph API**: Facebook/Instagram Ads data (optional)

### Development Tools
- **Package Manager**: npm
- **Dev Server**: Vite (with HMR)
- **Environment Variables**: .env file

---

## 🔄 System Flow

### 1. Application Initialization

```
User Opens Browser
    ↓
Loads index.html
    ↓
Executes main.jsx
    ↓
Mounts App.jsx
    ↓
Initializes State:
  - active tab = "command"
  - metaConn = null
    ↓
Renders UI:
  - Sidebar Navigation
  - Command Center (default)
```

### 2. User Interaction Flow

```
User Selects Feature
    ↓
Updates Active Tab State
    ↓
Renders Corresponding Component
    ↓
User Fills Form/Inputs
    ↓
Clicks Action Button
    ↓
Triggers API Call
    ↓
Shows Loading State
    ↓
Streams AI Response
    ↓
Updates UI in Real-Time
    ↓
Displays Final Result
```

### 3. AI Request Flow

```
User Input
    ↓
Validate Input
    ↓
Construct Prompt:
  - System message (role/context)
  - User message (actual request)
    ↓
Call streamKimi() function
    ↓
Fetch to OpenRouter API:
  - Headers: Authorization, Content-Type
  - Body: model, messages, stream, temp
    ↓
Receive Streaming Response
    ↓
Parse SSE (Server-Sent Events)
    ↓
Extract delta content
    ↓
Update UI incrementally
    ↓
Complete when stream ends
```

---

## 🎨 Feature Breakdown

### 1. Command Center (Dashboard)

**Purpose**: Quick overview and instant insights

**Flow**:
```
User enters product description
    ↓
Selects product categories
    ↓
Clicks "Get Brief"
    ↓
AI generates:
  - Top 3 ROI actions
  - Best audience to target
  - Budget split recommendations
  - Viral hook/angle
  - 30-day revenue target
    ↓
Displays streaming response
```

**Key Components**:
- Product input field
- Category toggles (4 types)
- Stats cards (6 metrics)
- Quick action cards (6 features)

---

### 2. AI Strategy Engine

**Purpose**: Generate complete marketing strategies

**Flow**:
```
User inputs:
  - Product/service
  - Monthly budget
  - Product category
  - Primary goal
  - Business stage
    ↓
Clicks "Generate Strategy"
    ↓
AI creates comprehensive plan:
  - Market & audience analysis
  - Meta Ads master plan
  - Full sales funnel
  - Budget allocation
  - Top 5 ad angles
  - Multi-channel expansion
  - 7-day launch plan
  - 90-day revenue roadmap
    ↓
Displays formatted strategy
```

**AI Prompt Structure**:
- System: "Elite CMO-level growth strategist"
- User: Detailed product/budget/goal info
- Output: Structured markdown with sections

---

### 3. Campaign Builder

**Purpose**: Create ad copy for multiple platforms

**Modes**:
1. **Ad Copy**: 5 high-converting variations
2. **Targeting Setup**: Complete audience structure
3. **Creative Brief**: Visual direction and specs

**Flow**:
```
User selects:
  - Mode (copy/targeting/creative)
  - Product description
  - Category
  - Platform (FB/IG/Google/TikTok/YouTube)
  - Ad format (carousel/video/story)
  - Tone (urgent/emotional/social proof)
    ↓
Clicks "Generate"
    ↓
AI creates platform-specific content
    ↓
Displays ready-to-use output
```

**Output Examples**:
- **Copy Mode**: Hook, Primary Text, Headline, Description, CTA
- **Targeting Mode**: Interest categories, demographics, exclusions
- **Creative Mode**: Color palette, shot list, video specs

---

### 4. Audience Intelligence

**Purpose**: Deep buyer persona creation

**Focus Options**:
1. **Full Intelligence**: Complete analysis
2. **Personas Only**: 5 detailed personas
3. **Interest Targeting**: 40+ Meta categories

**Flow**:
```
User inputs product + category
    ↓
Selects focus type
    ↓
AI analyzes and creates:
  - 3 buyer personas (full mode)
  - Psychology deep-dive
  - Meta Ads targeting
  - Platform behavior
  - Lookalike strategy
  - Exclusion audiences
  - Converting language
    ↓
Displays actionable insights
```

**Persona Structure**:
- Demographics (age, gender, income)
- Psychographics (lifestyle, behavior)
- Pain points & desires
- Buying triggers
- Platform preferences

---

### 5. Multi-Platform Scheduler

**Purpose**: Optimal timing and content calendar

**Features**:
- Conversion heatmap (best times to run ads)
- Week-by-week campaign schedule
- Platform-specific timing
- Ad rotation schedule
- Automation rules

**Flow**:
```
User inputs:
  - Product
  - Category
  - Selected platforms (multi-select)
  - Plan duration (1-8 weeks)
    ↓
AI generates:
  - Platform optimal timing
  - Day-by-day schedule
  - Content calendar
  - Ad fatigue management
  - Campaign launch checklist
    ↓
Displays interactive heatmap + schedule
```

**Heatmap Data**:
- 7 days × 6 time slots
- Color-coded by conversion rate
- Peak times highlighted

---

### 6. Budget Planner

**Purpose**: Smart allocation and ROAS forecasting

**Features**:
- Live budget preview (visual breakdown)
- Platform allocation (%)
- ROAS forecast (3 scenarios)
- Scaling rules
- 3-month spend plan

**Flow**:
```
User inputs:
  - Product
  - Monthly budget ($)
  - Category
  - Strategy mode (launch/growth/scale)
    ↓
Live calculation:
  - Facebook: 40%
  - Instagram: 25%
  - Google: 20%
  - TikTok: 10%
  - Testing: 5%
    ↓
AI generates:
  - Detailed budget split
  - Conservative/Target/Optimistic ROAS
  - Scaling thresholds
  - Optimization tactics
  - Unit economics
    ↓
Displays visual + detailed plan
```

---

### 7. Analytics & Optimization

**Purpose**: Performance analysis and recommendations

**Components**:
1. **Metrics Input**: User enters current numbers
2. **Analysis Modes**: Optimize/Benchmark/Scale
3. **Live Campaigns**: Meta Ads integration
4. **AI Chat**: Q&A about metrics

**Flow**:
```
User enters metrics:
  - ROAS, CTR, CPC, Spend
  - Revenue, Conv Rate, CPM
  - AOV, Purchases, Reach
    ↓
Selects analysis mode
    ↓
AI analyzes and provides:
  - Diagnosis (funnel health)
  - Top 10 optimization actions
  - Budget reallocation
  - A/B test recommendations
  - 30-day projection
    ↓
Displays actionable insights
```

**Live Campaigns Feature**:
```
If Meta connected:
  Fetch campaigns from Graph API
    ↓
  Display in sortable table
    ↓
  AI analyzes all campaigns
    ↓
  Provides specific recommendations
```

**AI Chat Feature**:
```
User asks question about metrics
    ↓
AI has context of all metrics
    ↓
Provides data-driven answer
    ↓
Conversational back-and-forth
```

---

### 8. Creative Scoring (Advanced)

**Purpose**: Grade ad creatives before spending

**4 Modes**:
1. **Combined**: Image + Copy together
2. **Image Only**: Static ad images
3. **Video Thumbnails**: Cover frames
4. **Copy Only**: Text-only scoring

**Flow (Image Mode)**:
```
User uploads images (drag & drop)
    ↓
Selects platform, format, goal
    ↓
Clicks "Score Images"
    ↓
For each image:
  Convert to base64
    ↓
  Send to OpenRouter Vision API
    ↓
  AI analyzes visual elements
    ↓
  Returns JSON with scores
    ↓
Display results:
  - Overall score (0-100)
  - Grade (A+ to F)
  - Predicted CTR
  - 8 detailed scores
  - What's working
  - Critical fixes
  - Quick wins
  - A/B test ideas
  - Compliance check
```

**Vision API Request**:
```javascript
{
  model: "moonshotai/kimi-k2",
  messages: [{
    role: "user",
    content: [
      { type: "image_url", image_url: { url: dataUrl } },
      { type: "text", text: "Score this ad..." }
    ]
  }]
}
```

**Scoring Criteria**:
- Scroll stop power
- Visual clarity
- Hook strength
- Brand trust
- CTA visibility
- Mobile readability
- Emotional pull
- Platform native feel

---

### 9. Landing Page Optimizer

**Purpose**: CRO audits and improvements

**4 Modes**:
1. **Full CRO Audit**: Complete analysis
2. **Copy Rewrite**: Headlines, CTAs, bullets
3. **Speed & Tech**: Performance fixes
4. **Trust & Conversion**: Social proof, guarantees

**Flow**:
```
User inputs:
  - Product
  - Landing page URL (optional)
  - Page content (optional)
  - Page goal
    ↓
Selects audit mode
    ↓
AI analyzes and provides:
  - CRO score (/100)
  - Critical issues
  - Section-by-section audit
  - Top 10 fixes (ranked)
  - Projected improvement
    ↓
Displays checklist + recommendations
```

**Checklist Categories**:
- Above the fold (5 items)
- Trust signals (5 items)
- Conversion elements (5 items)
- Ad alignment (5 items)

---

### 10. Meta Auto-Launch

**Purpose**: Create real campaigns in Meta Ads Manager

**Requirements**: Meta Ads connection

**Flow**:
```
If not connected:
  Show connection prompt
    ↓
If connected:
  User inputs:
    - Product
    - Headline
    - Ad copy
    - Destination URL
    - Objective
    - Daily budget
    ↓
  Optional: Generate copy with AI first
    ↓
  Click "Create Campaign"
    ↓
  API calls to Meta Graph API:
    1. Create Campaign
    2. Create Ad Set (with targeting)
    3. Create Ad Creative
    4. Create Ad
    ↓
  All created as PAUSED
    ↓
  Return campaign IDs
    ↓
  User reviews in Ads Manager
```

**Safety Features**:
- Always creates as PAUSED
- Requires manual activation
- Shows campaign IDs for tracking

---

### 11. ROI Calculator

**Purpose**: Predict profit and 10x ROAS path

**Flow**:
```
User inputs:
  - Product price
  - COGS (cost of goods)
  - Monthly ad budget
  - Average CPC
  - Landing page CVR
  - LTV multiplier
    ↓
Live calculations:
  - Gross margin
  - Projected ROAS
  - Revenue
  - Profit
  - Breakeven analysis
  - 10x ROAS requirements
    ↓
Click "Get AI Roadmap"
    ↓
AI generates:
  - Gap analysis
  - 10x ROAS roadmap
  - CPC reduction tactics
  - CVR improvement plan
  - LTV maximization
  - Month-by-month timeline
    ↓
Displays metrics + roadmap
```

**Key Calculations**:
```javascript
margin = ((price - cogs) / price) * 100
clicks = budget / cpc
sales = clicks * (cvr / 100)
revenue = sales * price
profit = (sales * (price - cogs)) - budget
roas = revenue / budget
```

---

### 12. Integrations

**Purpose**: Connect external platforms

**Supported**:
- ✅ Meta Ads (Facebook/Instagram) - Active
- 🔜 Google Ads - Coming soon
- 🔜 TikTok Ads - Coming soon
- 🔜 Klaviyo - Coming soon
- 🔜 Shopify - Coming soon
- 🔜 Google Analytics 4 - Coming soon

**Meta Connection Flow**:
```
User goes to Integrations tab
    ↓
Follows guide to get:
  - Access Token (from Meta)
  - Ad Account ID
    ↓
Enters credentials
    ↓
Clicks "Test Connection"
    ↓
App calls Meta Graph API
    ↓
If successful:
  Stores in session state
  Shows account name
  Enables live features
    ↓
If failed:
  Shows error message
  Provides troubleshooting
```

**Meta API Endpoints Used**:
- `/act_{id}` - Account info
- `/act_{id}/campaigns` - Campaign list
- `/act_{id}/insights` - Performance data
- `/act_{id}/campaigns` (POST) - Create campaign

---

## 🔌 API Integration

### OpenRouter API

**Base URL**: `https://openrouter.ai/api/v1/chat/completions`

**Authentication**:
```javascript
headers: {
  "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
  "Content-Type": "application/json",
  "HTTP-Referer": window.location.origin,
  "X-Title": "AI Sales Agent"
}
```

**Request Structure**:
```javascript
{
  model: "moonshotai/kimi-k2",
  messages: [
    { role: "system", content: "You are..." },
    { role: "user", content: "User request..." }
  ],
  stream: true,
  temperature: 0.7,
  max_tokens: 2000
}
```

**Response Handling (Streaming)**:
```javascript
const reader = response.body.getReader();
const decoder = new TextDecoder();

while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  
  const chunk = decoder.decode(value);
  const lines = chunk.split("\n");
  
  for (const line of lines) {
    if (line.startsWith("data: ")) {
      const data = JSON.parse(line.slice(6));
      const content = data.choices?.[0]?.delta?.content;
      if (content) {
        fullText += content;
        onChunk(fullText); // Update UI
      }
    }
  }
}
```

**Vision API (Image Analysis)**:
```javascript
messages: [{
  role: "user",
  content: [
    {
      type: "image_url",
      image_url: { url: "data:image/jpeg;base64,..." }
    },
    {
      type: "text",
      text: "Analyze this image..."
    }
  ]
}]
```

---

### Meta Graph API

**Base URL**: `https://graph.facebook.com/v19.0`

**Authentication**:
```javascript
// In URL or body
access_token: USER_ACCESS_TOKEN
```

**Get Account Info**:
```
GET /act_{account_id}?fields=name,currency,account_status
```

**Get Campaigns**:
```
GET /act_{account_id}/campaigns?fields=name,status,objective,insights{spend,impressions,clicks}
```

**Create Campaign**:
```
POST /act_{account_id}/campaigns
Body: {
  name: "Campaign Name",
  objective: "OUTCOME_SALES",
  status: "PAUSED",
  special_ad_categories: []
}
```

---

## 👤 User Journey

### First-Time User

```
1. Opens application
   ↓
2. Sees Command Center dashboard
   ↓
3. Notices "Connect Meta Ads" prompt (optional)
   ↓
4. Explores navigation sidebar
   ↓
5. Tries Command Center:
   - Enters product description
   - Gets instant AI brief
   ↓
6. Explores other features:
   - Strategy generation
   - Campaign builder
   - Creative scoring
   ↓
7. (Optional) Connects Meta Ads
   ↓
8. Uses live campaign features
```

### Returning User

```
1. Opens application
   ↓
2. Goes directly to needed feature
   ↓
3. Uses saved preferences
   ↓
4. (If Meta connected) Sees live data
   ↓
5. Generates new content
   ↓
6. Exports/copies results
```

### Power User Workflow

```
1. Strategy Tab
   - Generate complete strategy
   ↓
2. Campaign Builder
   - Create ad copy variations
   ↓
3. Creative Scoring
   - Upload and score images
   ↓
4. Landing Page Optimizer
   - Audit landing page
   ↓
5. Budget Planner
   - Allocate budget
   ↓
6. Meta Auto-Launch
   - Create campaigns
   ↓
7. Analytics
   - Monitor performance
   ↓
8. Optimize and repeat
```

---

## 📊 Data Flow

### State Management

**Global State** (App.jsx):
```javascript
const [active, setActive] = useState("command");
const [metaConn, setMetaConn] = useState(null);
```

**Tab-Level State** (Each component):
```javascript
const [input, setInput] = useState("");
const [output, setOutput] = useState("");
const [loading, setLoading] = useState(false);
```

**State Flow**:
```
User Input
  ↓
Update State (setInput)
  ↓
Trigger API Call
  ↓
Set Loading (setLoading(true))
  ↓
Stream Response
  ↓
Update Output (setOutput)
  ↓
Clear Loading (setLoading(false))
```

### Data Persistence

**Session Storage**:
- Meta Ads connection (metaConn state)
- Lost on page refresh

**No Persistent Storage**:
- No localStorage
- No cookies
- No database
- Privacy-focused design

**Environment Variables**:
```
VITE_OPENROUTER_API_KEY - Loaded at build time
```

---

## 🚀 Setup & Deployment

### Local Development Setup

**Prerequisites**:
- Node.js 16+ and npm
- OpenRouter API key
- (Optional) Meta Ads access token

**Installation Steps**:

```bash
# 1. Clone/download project
cd sales_agent

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env
# Edit .env and add your OpenRouter API key

# 4. Start development server
npm run dev

# 5. Open browser
# Local: http://localhost:3000/
# Network: http://YOUR_IP:3000/
```

### Production Build

```bash
# Build for production
npm run build

# Output: dist/ folder

# Preview production build
npm run preview
```

### Deployment Options

**1. Static Hosting** (Recommended):
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

**2. Server Hosting**:
- DigitalOcean
- Heroku
- AWS EC2
- Google Cloud Run

**Environment Variables** (Production):
```
VITE_OPENROUTER_API_KEY=your_production_key
```

**Build Command**: `npm run build`
**Output Directory**: `dist`
**Install Command**: `npm install`

---

## 🔧 Troubleshooting

### Common Issues

**1. API 401 Error**
```
Problem: Invalid Authentication
Solution:
  - Check API key in .env
  - Restart dev server
  - Verify key on OpenRouter
```

**2. No AI Response**
```
Problem: Request fails silently
Solution:
  - Open browser console (F12)
  - Check for errors
  - Verify API key is loaded
  - Check network tab
```

**3. CORS Errors**
```
Problem: Cross-origin request blocked
Solution:
  - OpenRouter supports CORS
  - Check API key permissions
  - Verify headers are correct
```

**4. Meta Connection Fails**
```
Problem: Can't connect Meta Ads
Solution:
  - Verify access token
  - Check token permissions (ads_read)
  - Ensure Ad Account ID is correct
  - Token format: act_XXXXXXXXXX
```

**5. Environment Variable Not Loading**
```
Problem: API key shows as undefined
Solution:
  - Must start with VITE_
  - Restart dev server after .env changes
  - Check .env file location (project root)
```

### Debug Mode

**Enable Console Logging**:
```javascript
// Already enabled in streamKimi function
console.log("🔑 Using API Key:", ...);
console.log("📡 Response status:", ...);
```

**Check in Browser**:
1. Open DevTools (F12)
2. Go to Console tab
3. Look for emoji-prefixed logs
4. Check Network tab for API calls

---

## 📈 Performance Considerations

### Optimization Strategies

**1. Streaming Responses**:
- Better UX (immediate feedback)
- Lower perceived latency
- Progressive rendering

**2. Component Lazy Loading**:
- Could implement React.lazy()
- Load tabs on demand
- Reduce initial bundle size

**3. API Rate Limiting**:
- Debounce user inputs
- Cache responses (future)
- Batch requests (future)

**4. Image Optimization**:
- Compress before upload
- Limit file size (5MB)
- Use appropriate formats

### Current Limitations

- No response caching
- No offline mode
- No request queuing
- Single API provider
- Session-only state

### Future Improvements

- Add response caching
- Implement request queue
- Add multiple AI providers
- Persistent user preferences
- Offline mode for calculations
- Export functionality (PDF/CSV)

---

## 🔐 Security Considerations

### Current Security Measures

**1. API Key Protection**:
- Stored in environment variables
- Not exposed in client code
- Loaded at build time

**2. Meta Credentials**:
- Session-only storage
- Not persisted
- User-controlled

**3. No Backend**:
- Direct API calls
- No server to compromise
- Client-side only

### Security Best Practices

**For Users**:
- Use short-lived tokens
- Rotate API keys regularly
- Don't share credentials
- Use read-only permissions when possible

**For Developers**:
- Never commit .env files
- Use .gitignore properly
- Validate all inputs
- Sanitize outputs
- Keep dependencies updated

---

## 📚 Additional Resources

### Documentation Files

- `README.md` - Project overview
- `SETUP.md` - Quick setup guide
- `OPENROUTER_SETUP.md` - OpenRouter configuration
- `TROUBLESHOOTING.md` - Common issues
- `ADD_YOUR_KEY.md` - API key instructions

### External Links

- **OpenRouter**: https://openrouter.ai/
- **Kimi AI**: https://platform.moonshot.cn/
- **Meta Graph API**: https://developers.facebook.com/docs/graph-api
- **React Docs**: https://react.dev/
- **Vite Docs**: https://vitejs.dev/

---

## 🎓 Learning Path

### For New Developers

1. **Understand React Basics**:
   - Components
   - Props and State
   - Hooks (useState, useEffect)

2. **Study the Code**:
   - Start with App.jsx
   - Read CommandCenter component
   - Understand streamKimi function

3. **Experiment**:
   - Modify prompts
   - Add new features
   - Customize UI

4. **Extend**:
   - Add new AI models
   - Integrate more APIs
   - Build new tabs

### For Marketers

1. **Understand the Features**:
   - Try each tab
   - Read AI outputs
   - Compare with manual work

2. **Optimize Prompts**:
   - Modify system messages
   - Adjust user prompts
   - Test different approaches

3. **Integrate Workflow**:
   - Connect Meta Ads
   - Use for real campaigns
   - Track results

---

## 🎯 Success Metrics

### Application Performance

- **Load Time**: < 2 seconds
- **API Response**: 1-5 seconds (streaming)
- **UI Responsiveness**: Instant
- **Error Rate**: < 1%

### User Engagement

- **Features Used**: Track most popular tabs
- **API Calls**: Monitor usage patterns
- **Session Duration**: Average time spent
- **Return Rate**: Repeat users

### Business Impact

- **Time Saved**: vs manual work
- **Campaign Performance**: ROAS improvement
- **Cost Efficiency**: Reduced agency fees
- **Scale**: Campaigns managed

---

## 🔮 Future Roadmap

### Phase 1 (Current)
- ✅ Core AI features
- ✅ Meta Ads integration
- ✅ Creative scoring
- ✅ ROI calculator

### Phase 2 (Next)
- 🔜 Google Ads integration
- 🔜 TikTok Ads integration
- 🔜 Response caching
- 🔜 Export functionality

### Phase 3 (Future)
- 🔮 Multi-user support
- 🔮 Team collaboration
- 🔮 Campaign templates
- 🔮 A/B testing automation
- 🔮 Performance tracking
- 🔮 White-label option

---

## 📞 Support & Contact

### Getting Help

1. **Check Documentation**: Read all .md files
2. **Browser Console**: Look for error messages
3. **OpenRouter Support**: https://openrouter.ai/docs
4. **Meta Developer Docs**: https://developers.facebook.com/

### Contributing

This is a demonstration project. To extend:
1. Fork the repository
2. Make your changes
3. Test thoroughly
4. Document new features

---

## 📄 License & Credits

### Built With
- React (Meta)
- Vite (Evan You)
- OpenRouter (API aggregator)
- Kimi AI (Moonshot AI)
- Meta Graph API (Meta)

### Fonts
- Syne (Google Fonts)
- Instrument Sans (Google Fonts)

### Design System
- Custom dark theme
- Inline styles
- No external CSS frameworks

---

**Last Updated**: 2025
**Version**: 1.0.0
**Status**: Production Ready

---

*This documentation covers the complete flow of the AI Sales Agent project. For specific implementation details, refer to the source code in `src/App.jsx`.*
