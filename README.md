# AI Sales Agent - Powered by Kimi AI 🚀

A comprehensive AI-powered sales and marketing agent that helps businesses create, manage, and optimize advertising campaigns across multiple platforms using Kimi AI.

## Features

- **Command Center** - Dashboard with real-time stats and quick insights
- **AI Strategy Engine** - Generate complete CMO-level marketing strategies
- **Campaign Builder** - Create ad copy for Facebook, Instagram, Google, TikTok
- **Audience Intelligence** - Deep buyer personas and targeting recommendations
- **Multi-Platform Scheduler** - Optimal timing and content calendars
- **Budget Planner** - Smart allocation and ROAS forecasting
- **Analytics & Optimization** - Performance analysis with AI recommendations
- **Creative Scoring** - AI-powered ad creative grading with vision API
- **Landing Page Optimizer** - CRO audits and conversion improvements
- **ROI Calculator** - Profit projections and 10x ROAS roadmap
- **Meta Ads Integration** - Connect and manage real campaigns (optional)

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Kimi API Key

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your Kimi API key:

```
VITE_KIMI_API_KEY=your_actual_kimi_api_key_here
```

**Get your Kimi API key:**
1. Visit https://platform.moonshot.cn/
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste it into your `.env` file

### 3. Run the Development Server

**Local access only:**
```bash
npm run dev
```

**Network access (accessible from other devices):**
The server is already configured for network mode in `vite.config.js`

```bash
npm run dev
```

Access the app at:
- Local: http://localhost:3000/
- Network: http://YOUR_IP:3000/ (shown in terminal)

## Usage

### Basic Workflow

1. **Start with Command Center** - Get quick insights about your product
2. **Generate Strategy** - Let AI create a complete marketing plan
3. **Build Campaigns** - Generate ad copy for your chosen platforms
4. **Analyze Performance** - Input your metrics for optimization recommendations
5. **Score Creatives** - Upload ad images for AI-powered grading
6. **Calculate ROI** - Predict profit and get a roadmap to 10x ROAS

### Optional: Connect Meta Ads

1. Go to **Integrations** tab
2. Follow the instructions to get your Meta Access Token
3. Enter your token and Ad Account ID
4. Test the connection
5. Pull live campaign data and create new campaigns

## API Configuration

The app uses Kimi AI (Moonshot) API with the following configuration:

- **Model**: `moonshot-v1-8k`
- **Endpoint**: `https://api.moonshot.cn/v1/chat/completions`
- **Features**: Text generation, streaming responses, vision API (for creative scoring)

### API Limits

- Check your Kimi API plan for rate limits
- The app uses streaming for better UX
- Vision API is used for creative scoring feature

## Tech Stack

- **Frontend**: React 18 with Hooks
- **Build Tool**: Vite
- **AI**: Kimi AI (Moonshot API)
- **Styling**: Inline styles with custom design system
- **Fonts**: Syne (headings), Instrument Sans (body)

## Project Structure

```
ai-sales-agent/
├── src/
│   ├── App.jsx          # Main application component
│   └── main.jsx         # React entry point
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
├── package.json         # Dependencies
├── .env.example         # Environment variables template
└── README.md           # This file
```

## Features Breakdown

### AI-Powered Features (Require Kimi API)
- Strategy generation
- Campaign copy creation
- Audience analysis
- Performance optimization recommendations
- Creative scoring (with vision)
- Landing page audits
- ROI roadmaps

### Non-AI Features
- Budget calculator
- ROAS forecasting
- Meta Ads integration
- Campaign management
- Analytics dashboard

## Troubleshooting

### API Key Issues

**Error: "API Error: 401"**
- Check that your Kimi API key is correct in `.env`
- Ensure the key has proper permissions
- Verify your account has available credits

**Error: "API Error: 429"**
- You've hit rate limits
- Wait a few moments and try again
- Consider upgrading your Kimi API plan

### CORS Issues

If you encounter CORS errors:
1. The app makes direct API calls from the browser
2. Kimi API should support CORS by default
3. If issues persist, consider setting up a backend proxy

### Vision API Not Working

The creative scoring feature uses Kimi's vision API:
- Ensure your API key has vision API access
- Check that images are properly encoded
- Verify image size is under 5MB

## Development

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Security Notes

- Never commit your `.env` file
- API keys are stored in environment variables
- Meta Ads credentials are stored in browser session only
- No data is sent to external servers except Kimi API and Meta Graph API

## License

This project is for demonstration purposes.

## Support

For Kimi API support: https://platform.moonshot.cn/docs
For Meta Ads API: https://developers.facebook.com/docs/marketing-apis

---

**Built with ❤️ using Kimi AI**
