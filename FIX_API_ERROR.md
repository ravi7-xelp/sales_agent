# 🔧 Fix Campaign Builder API Error

## Problem
You're getting an API error in the Campaign Builder because the API key in `.env` is incorrect.

## Current Situation

Your `.env` file has:
```
VITE_OPENROUTER_API_KEY=sk-or-v1-YOUR_API_KEY_HERE
```

**This is the OLD Kimi direct API key** (which doesn't work with OpenRouter).

## Solution

### Step 1: Get Your OpenRouter API Key

You have a working OpenRouter API key in your `test.py` file. Look for this line:

```python
API_KEY = "**********************"
```

The actual value (not asterisks) is your OpenRouter API key.

### Step 2: Update .env File

Replace the current key with your OpenRouter key:

```bash
# Open .env file and change this line:
VITE_OPENROUTER_API_KEY=your_actual_openrouter_key_from_test_py
```

The OpenRouter key should look different from the Kimi key. It might start with:
- `sk-or-v1-...` (OpenRouter format)
- Or another format specific to OpenRouter

### Step 3: Restart the Server

**CRITICAL:** You MUST restart the server after changing .env:

```bash
# In the terminal running npm run dev:
# Press Ctrl+C to stop

# Then start again:
npm run dev
```

### Step 4: Test the Fix

1. Open http://localhost:3001/
2. Go to **Campaign Builder**
3. Fill in:
   - Product: "smart phones"
   - Category: Physical Products
   - Platform: Facebook
4. Click "⚡ Generate Ad Copy"
5. You should see AI responses streaming in!

## Diagnostic Tools

### Option 1: Use the Diagnostic Page

Open this file in your browser:
```
file:///home/xelpmoc/sales_agent/diagnose-api.html
```

Or copy it to the `public` folder and access via:
```
http://localhost:3001/diagnose-api.html
```

### Option 2: Check Browser Console

1. Open the app
2. Press F12 (Developer Tools)
3. Go to Console tab
4. Try using Campaign Builder
5. Look for error messages

You should see:
```
🔑 Using OpenRouter API Key: sk-or-v1-...
🌐 API URL: https://openrouter.ai/api/v1/chat/completions
🤖 Model: moonshotai/kimi-k2
📡 Response status: 200 OK
```

If you see `401` or `Invalid Authentication`, the key is wrong.

### Option 3: Test with curl

Replace `YOUR_KEY` with your actual OpenRouter key:

```bash
curl -X POST https://openrouter.ai/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_KEY" \
  -H "HTTP-Referer: http://localhost:3001" \
  -H "X-Title: Test" \
  -d '{
    "model": "moonshotai/kimi-k2",
    "messages": [{"role": "user", "content": "Hello"}],
    "stream": false,
    "max_tokens": 50
  }'
```

Expected response: JSON with AI text
Error response: `{"error": ...}`

## Common Issues

### Issue 1: "API key not set"

**Cause:** Environment variable not loaded

**Fix:**
1. Check `.env` file exists in project root
2. Verify the line starts with `VITE_OPENROUTER_API_KEY=`
3. No spaces around the `=` sign
4. Restart server

### Issue 2: "401 Unauthorized"

**Cause:** Wrong API key

**Fix:**
1. Get the correct OpenRouter key from test.py
2. Make sure it's the OpenRouter key, not the Kimi direct key
3. Update .env
4. Restart server

### Issue 3: "CORS error"

**Cause:** Browser security (rare with OpenRouter)

**Fix:**
- OpenRouter supports CORS by default
- Check if you're using the correct headers
- Try in a different browser

### Issue 4: Works in test.py but not in app

**Cause:** Different API key or environment variable not loaded

**Fix:**
1. Compare the key in test.py with .env
2. Make sure they're identical
3. Restart the server
4. Clear browser cache

## Verify Your Setup

Run this checklist:

- [ ] OpenRouter API key copied from test.py
- [ ] `.env` file updated with correct key
- [ ] Key starts with correct format (check OpenRouter docs)
- [ ] No extra spaces or quotes in .env
- [ ] Server restarted after changing .env
- [ ] Browser refreshed after server restart
- [ ] Browser console shows correct API key (first 10 chars)
- [ ] test.py works with the same key

## Still Not Working?

### Check OpenRouter Account

1. Go to https://openrouter.ai/
2. Log in
3. Check:
   - API key is active
   - Account has credits
   - No usage limits exceeded

### Get Help

1. Check OpenRouter status: https://status.openrouter.ai/
2. Review docs: https://openrouter.ai/docs
3. Check browser console for detailed errors
4. Share the exact error message

## Quick Fix Script

Create a file `fix-env.sh`:

```bash
#!/bin/bash
echo "Current .env content:"
cat .env
echo ""
echo "Enter your OpenRouter API key:"
read api_key
echo "VITE_OPENROUTER_API_KEY=$api_key" > .env
echo ""
echo "✅ .env updated!"
echo "Now restart the server: npm run dev"
```

Run it:
```bash
chmod +x fix-env.sh
./fix-env.sh
```

---

**Server is running at:** http://localhost:3001/

Once you fix the API key and restart, everything should work! 🚀
