# OpenRouter Setup Guide 🚀

The application now uses **OpenRouter** to access Kimi AI. This is more reliable and supports multiple AI models.

## Quick Setup

### Step 1: Add Your OpenRouter API Key

Open the `.env` file and add your OpenRouter API key:

```bash
VITE_OPENROUTER_API_KEY=your_actual_openrouter_key_here
```

**Where to find your key:**
- You already have it in `test.py` (the one that works!)
- Copy the API_KEY value from your test.py file
- Paste it into `.env` file

### Step 2: Restart the Server

**IMPORTANT:** Stop and restart the dev server to load the new environment variable:

```bash
# Press Ctrl+C to stop the current server
# Then start it again:
npm run dev
```

### Step 3: Test the Application

1. Open http://localhost:3002/ (or the port shown in terminal)
2. Go to **Command Center**
3. Enter a product description (e.g., "smart rings")
4. Click **Get Brief →**
5. You should see AI responses streaming in! 🎉

## What Changed?

### Before (Direct Kimi API):
```javascript
API: https://api.moonshot.cn/v1/chat/completions
Model: moonshot-v1-8k
Issue: Authentication errors
```

### After (OpenRouter):
```javascript
API: https://openrouter.ai/api/v1/chat/completions
Model: moonshotai/kimi-k2
Status: ✅ Working!
```

## Benefits of OpenRouter

✅ **More Reliable** - Better API stability  
✅ **Multiple Models** - Easy to switch between AI providers  
✅ **Better Error Handling** - Clearer error messages  
✅ **Usage Tracking** - Monitor your API usage on OpenRouter dashboard  
✅ **Fallback Options** - Can switch to GPT-4, Claude, etc. if needed  

## Configuration

The app is configured to use:
- **Model**: `moonshotai/kimi-k2` (Kimi AI via OpenRouter)
- **Max Tokens**: 2000 per request
- **Temperature**: 0.7 (balanced creativity)
- **Streaming**: Enabled for real-time responses

## Troubleshooting

### Issue: Still getting 401 errors

**Solution:**
1. Make sure you copied the FULL API key from test.py
2. Check there are no extra spaces in .env file
3. Restart the dev server (Ctrl+C then npm run dev)
4. Clear browser cache and refresh

### Issue: "API key not set"

**Solution:**
```bash
# Check if .env file exists
ls -la .env

# Check the content
cat .env

# Should show:
# VITE_OPENROUTER_API_KEY=sk-or-v1-...
```

### Issue: Different error messages

**Check OpenRouter Status:**
- Dashboard: https://openrouter.ai/
- Check your credits/balance
- Verify API key is active

## Testing Your Setup

### Quick Test in Browser Console:

1. Open the app
2. Press F12 (Developer Tools)
3. Go to Console tab
4. Look for these messages when you use AI features:

```
🔑 Using OpenRouter API Key: sk-or-v1-...
🌐 API URL: https://openrouter.ai/api/v1/chat/completions
🤖 Model: moonshotai/kimi-k2
📡 Response status: 200 OK
```

If you see `200 OK`, it's working! 🎉

### Manual Test with curl:

```bash
curl -X POST https://openrouter.ai/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY_HERE" \
  -d '{
    "model": "moonshotai/kimi-k2",
    "messages": [{"role": "user", "content": "Hello"}],
    "max_tokens": 100
  }'
```

## Alternative Models

If you want to try different AI models, edit `src/App.jsx` line 47:

```javascript
// Current (Kimi):
const KIMI_MODEL = "moonshotai/kimi-k2";

// Alternative options:
const KIMI_MODEL = "openai/gpt-4-turbo";           // GPT-4
const KIMI_MODEL = "anthropic/claude-3-opus";      // Claude 3
const KIMI_MODEL = "google/gemini-pro";            // Gemini
const KIMI_MODEL = "meta-llama/llama-3-70b";       // Llama 3
```

See all models: https://openrouter.ai/models

## Cost Tracking

Monitor your usage:
1. Go to https://openrouter.ai/activity
2. View requests, tokens used, and costs
3. Set spending limits if needed

## Support

- **OpenRouter Docs**: https://openrouter.ai/docs
- **OpenRouter Discord**: https://discord.gg/openrouter
- **Check API Status**: https://status.openrouter.ai/

---

**Ready to go! Your test.py proves the API works, now let's use it in the full app! 🚀**
