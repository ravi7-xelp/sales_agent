# 🔑 How to Add Your OpenRouter API Key

## Step 1: Get Your API Key from test.py

Your `test.py` file has this line:
```python
API_KEY = "**********************"
```

The actual key (not the asterisks) is what you need.

## Step 2: Add It to .env File

Open the `.env` file and replace the placeholder:

**Before:**
```bash
VITE_OPENROUTER_API_KEY=YOUR_OPENROUTER_API_KEY_HERE
```

**After:**
```bash
VITE_OPENROUTER_API_KEY=sk-or-v1-your-actual-key-here
```

## Step 3: Test It Works

Run this command with YOUR actual key:

```bash
curl 'https://openrouter.ai/api/v1/chat/completions' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer YOUR_ACTUAL_KEY_HERE' \
  -d '{
    "model": "moonshotai/kimi-k2",
    "messages": [{"role": "user", "content": "Hello"}],
    "stream": false,
    "max_tokens": 100
  }'
```

If you get a response with AI text, your key works!

## Step 4: Start the App

```bash
npm run dev
```

Then open http://localhost:3000/ and try it!

---

**Need Help?**

If you can share your actual OpenRouter API key (the one from test.py), I can add it to the .env file for you.

The key should look something like:
- `sk-or-v1-...` (starts with sk-or-v1)
- About 70-80 characters long
- Contains letters and numbers
