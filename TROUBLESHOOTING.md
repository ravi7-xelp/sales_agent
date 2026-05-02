# Troubleshooting Guide - API 401 Error

## Problem: "Invalid Authentication" or 401 Error

This means the Kimi API key is not being accepted. Here's how to fix it:

### Step 1: Verify Your API Key

1. Go to https://platform.moonshot.cn/
2. Log in to your account
3. Navigate to **API Keys** section
4. Check if your key is:
   - ✅ Active (not expired or revoked)
   - ✅ Has proper permissions
   - ✅ Has available credits/quota

### Step 2: Regenerate API Key (if needed)

If your key is invalid:
1. Delete the old key on Kimi platform
2. Create a new API key
3. Copy the FULL key (starts with `sk-`)
4. Update your `.env` file

### Step 3: Update .env File

Make sure your `.env` file looks exactly like this:

```bash
VITE_KIMI_API_KEY=sk-your-actual-key-here
```

**Important:**
- No spaces around the `=` sign
- No quotes around the key
- The key should start with `sk-`
- Save the file after editing

### Step 4: Restart the Development Server

**IMPORTANT:** Vite only reads `.env` on startup!

1. Stop the server: Press `Ctrl+C` in the terminal
2. Start it again: `npm run dev`
3. Wait for "ready" message
4. Refresh your browser

### Step 5: Check Browser Console

1. Open the app in your browser
2. Press `F12` to open Developer Tools
3. Go to **Console** tab
4. Try using an AI feature
5. Look for these messages:
   ```
   🔑 Using API Key: sk-or-v1-...
   🌐 API URL: https://api.moonshot.cn/v1/chat/completions
   📡 Response status: 200 OK
   ```

If you see `401` or `Invalid Authentication`, the key is wrong.

### Step 6: Test API Key Manually

Test your key with curl:

```bash
curl 'https://api.moonshot.cn/v1/chat/completions' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer YOUR_API_KEY_HERE' \
  --data-raw '{
    "model": "moonshot-v1-8k",
    "messages": [
      {"role": "user", "content": "Hello"}
    ],
    "stream": false
  }'
```

Replace `YOUR_API_KEY_HERE` with your actual key.

**Expected response:** JSON with AI response  
**Error response:** `{"error":{"message":"Invalid Authentication"...}}`

### Common Issues

#### Issue: Key looks correct but still 401

**Solution:**
- The key might be for a different environment (dev vs prod)
- Check if you need to activate the key on Kimi platform
- Verify your account has credits

#### Issue: Environment variable not loading

**Solution:**
```bash
# Check if .env file exists
ls -la .env

# Check the content
cat .env

# Make sure it starts with VITE_
# Vite only loads variables starting with VITE_
```

#### Issue: Works in curl but not in browser

**Solution:**
- This is a CORS issue
- Kimi API should support CORS
- Check browser console for CORS errors
- You may need to contact Kimi support

### Alternative: Hardcode for Testing

**TEMPORARY ONLY** - For testing purposes:

Edit `src/App.jsx` line 47:

```javascript
// Change this:
const KIMI_API_KEY = import.meta.env.VITE_KIMI_API_KEY || "YOUR_KIMI_API_KEY_HERE";

// To this (with your actual key):
const KIMI_API_KEY = "sk-your-actual-key-here";
```

⚠️ **WARNING:** Never commit this to git! Only for local testing.

### Still Not Working?

1. **Check Kimi API Status**: https://platform.moonshot.cn/status
2. **Review API Documentation**: https://platform.moonshot.cn/docs
3. **Contact Kimi Support**: support@moonshot.cn
4. **Check Account Credits**: Make sure you have available API credits

### Debug Checklist

- [ ] API key is active on Kimi platform
- [ ] `.env` file exists in project root
- [ ] Key in `.env` starts with `sk-`
- [ ] No extra spaces or quotes in `.env`
- [ ] Server was restarted after changing `.env`
- [ ] Browser was refreshed after server restart
- [ ] Browser console shows the API key (first 10 chars)
- [ ] Account has available credits
- [ ] curl test works with the same key

---

**Current Server:** http://localhost:3002/ or http://192.168.1.4:3002/

Open browser console (F12) and try an AI feature to see detailed error messages.
