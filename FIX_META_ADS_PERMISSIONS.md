# 🔧 Fix Meta Ads Permission Error (#200)

## ❌ Error Message
```
Ad account owner has NOT grant ads_management or ads_read permission
```

## 🎯 What This Means

This error occurs when trying to use the **Meta Ads Integration** feature (not the AI features). The Facebook/Meta access token you're using doesn't have the required permissions to read or manage ads.

## ✅ Two Solutions

### Solution 1: Skip Meta Ads Integration (Recommended for Now)

**The AI features work WITHOUT Meta Ads connection!**

You can use all these features without connecting Meta:
- ✅ Command Center (AI insights)
- ✅ AI Strategy Generator
- ✅ Campaign Builder (AI ad copy)
- ✅ Audience Intelligence
- ✅ Scheduler
- ✅ Budget Planner
- ✅ Creative Scoring
- ✅ Landing Page Optimizer
- ✅ ROI Calculator

**Only these features need Meta connection:**
- ❌ Live campaign data in Analytics
- ❌ Auto-launch ads to Meta Ads Manager

**To skip Meta integration:**
1. Just don't click "Integrations" tab
2. Use all other features normally
3. They all work with just the OpenRouter API key

### Solution 2: Fix Meta Ads Permissions (Advanced)

If you want to connect Meta Ads for live data, follow these steps:

#### Step 1: Create a Facebook App

1. Go to https://developers.facebook.com/apps/
2. Click **Create App**
3. Select **Business** as app type
4. Fill in app details:
   - App Name: "My Sales Agent"
   - Contact Email: your email
5. Click **Create App**

#### Step 2: Add Marketing API Product

1. In your app dashboard, find **Add Products**
2. Click **Set Up** on **Marketing API**
3. This adds the Marketing API to your app

#### Step 3: Request Permissions

1. Go to **App Review** > **Permissions and Features**
2. Find these permissions:
   - `ads_management` - Click **Request Advanced Access**
   - `ads_read` - Click **Request Advanced Access**
3. Fill out the review form:
   - Explain you're building a personal ad management tool
   - Provide screenshots of your app
   - Explain how you'll use the permissions

**Note:** This review process can take several days.

#### Step 4: Get Access Token with Permissions

Once approved, generate a new access token:

1. Go to **Tools** > **Graph API Explorer**
2. Select your app from dropdown
3. Click **Generate Access Token**
4. Check these permissions:
   - ✅ ads_management
   - ✅ ads_read
   - ✅ read_insights
5. Click **Generate Token**
6. Copy the token

#### Step 5: Use the New Token

1. Go to **Integrations** tab in the app
2. Paste your new access token
3. Enter your Ad Account ID
4. Click **Test Connection**
5. If successful, click **Save & Connect**

## 🚀 Quick Start (Without Meta Ads)

Since Meta Ads integration requires app review (which takes time), here's how to use the app right now:

### 1. Make Sure OpenRouter API Key is Set

Check your `.env` file:
```bash
VITE_OPENROUTER_API_KEY=your_actual_openrouter_key_here
```

### 2. Restart Server (if needed)

```bash
# Stop: Ctrl+C
# Start: npm run dev
```

### 3. Use AI Features

Open http://localhost:3001/ and try:

**Command Center:**
- Enter "smart phones" as product
- Click "Get Brief →"
- Watch AI generate insights!

**Campaign Builder:**
- Product: "smart phones"
- Platform: Facebook
- Click "⚡ Generate Ad Copy"
- Get 5 ad variations instantly!

**Creative Scoring:**
- Upload an ad image
- Get AI-powered grade and recommendations

**All of these work WITHOUT Meta Ads connection!**

## 🔍 Understanding the Error

The error you saw happens in the **Analytics** or **Integrations** tab when:

1. You try to connect Meta Ads
2. The access token doesn't have `ads_management` or `ads_read` permissions
3. Meta API rejects the request with error #200

**This does NOT affect:**
- AI-powered features (Strategy, Campaign Builder, etc.)
- Any feature that doesn't say "Connect Meta Ads"

## 📊 What You Can Do Now vs Later

### Available Now (No Meta Connection Needed):
- ✅ Generate marketing strategies
- ✅ Create ad copy for any platform
- ✅ Build audience personas
- ✅ Plan budgets and forecast ROAS
- ✅ Score ad creatives with AI
- ✅ Optimize landing pages
- ✅ Calculate ROI projections

### Available Later (After Meta App Review):
- 📊 Pull live campaign data from Meta
- 🚀 Create campaigns directly in Meta Ads Manager
- 📈 Real-time performance analytics

## 🎯 Recommended Approach

**For immediate use:**
1. Focus on AI features (no Meta needed)
2. Use the app to generate strategies and ad copy
3. Manually copy the AI-generated content to Meta Ads Manager

**For full integration:**
1. Create Facebook App
2. Submit for App Review (takes 3-7 days)
3. Get approved permissions
4. Generate new access token
5. Connect Meta Ads in the app

## 💡 Pro Tip

You can use the app's AI features to:
1. Generate ad copy
2. Create targeting strategies
3. Plan budgets
4. Score creatives

Then manually implement them in Meta Ads Manager. You get 90% of the value without needing the Meta API connection!

## ❓ FAQ

**Q: Can I use the app without Meta Ads?**  
A: Yes! All AI features work independently.

**Q: How long does Meta App Review take?**  
A: Usually 3-7 business days.

**Q: Do I need a business account?**  
A: Yes, for advanced permissions you need a verified business.

**Q: Can I test with standard access?**  
A: Yes, but only for ad accounts you own/admin.

---

**Current Status:**
- ✅ Server running: http://localhost:3001/
- ✅ AI features ready (just need OpenRouter key)
- ⏳ Meta Ads integration (optional, requires app review)

**Next Step:** Use the AI features without Meta connection! 🚀
