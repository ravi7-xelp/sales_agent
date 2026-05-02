# Quick Setup Guide 🚀

## Step 1: Add Your Kimi API Key

1. Open the `.env` file in the root directory
2. Replace `YOUR_KIMI_API_KEY_HERE` with your actual Kimi API key
3. Save the file

```bash
# .env file
VITE_KIMI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

## Step 2: Restart the Server (if needed)

If the server is already running, it should auto-reload. If not:

```bash
npm run dev
```

## Step 3: Access the Application

Open your browser and go to:
- **Local**: http://localhost:3000/
- **Network**: http://192.168.1.4:3000/ (or the IP shown in your terminal)

## Getting Your Kimi API Key

1. Visit: https://platform.moonshot.cn/
2. Sign up or log in to your account
3. Navigate to the **API Keys** section
4. Click **Create New Key**
5. Copy the key (it starts with `sk-`)
6. Paste it into your `.env` file

## Testing the Integration

1. Open the app in your browser
2. Go to **Command Center**
3. Enter a product description (e.g., "organic vitamin C serum")
4. Click **Get Brief →**
5. You should see AI-generated insights streaming in

## Troubleshooting

### "API Error: 401 Unauthorized"
- Your API key is incorrect or missing
- Check that you've saved the `.env` file
- Restart the dev server: `Ctrl+C` then `npm run dev`

### "API Error: 429 Too Many Requests"
- You've hit rate limits
- Wait a few minutes and try again
- Check your Kimi API plan limits

### No AI Response
- Check browser console for errors (F12)
- Verify your API key is active on Kimi platform
- Ensure you have available credits

### CORS Errors
- Kimi API should support CORS by default
- If issues persist, check Kimi platform documentation
- Consider setting up a backend proxy server

## Features to Try

1. **AI Strategy** - Generate complete marketing strategies
2. **Campaign Builder** - Create ad copy for multiple platforms
3. **Creative Scoring** - Upload ad images for AI grading (uses vision API)
4. **ROI Calculator** - Get profit projections and optimization roadmap
5. **Analytics** - Input your metrics for AI-powered recommendations

## Need Help?

- Kimi API Docs: https://platform.moonshot.cn/docs
- Check the README.md for full documentation
- Review the browser console for detailed error messages

---

**Ready to go! 🎉**
