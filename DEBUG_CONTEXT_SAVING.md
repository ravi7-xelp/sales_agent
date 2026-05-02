# 🐛 Debug Guide - Context Not Saving

## Quick Diagnosis

### Step 1: Check if Server is Running
```bash
# Server should be running on http://localhost:3001/
# Open in browser and check console (F12)
```

### Step 2: Test localStorage Directly
Open browser console (F12) and run:
```javascript
// Test if localStorage works
localStorage.setItem('test', 'hello');
console.log(localStorage.getItem('test')); // Should show "hello"
localStorage.removeItem('test');

// Check if context data exists
const context = localStorage.getItem('ai_sales_agent_context');
console.log('Context data:', context);
```

### Step 3: Test Context Manager Functions
Open `test-context.html` in your browser:
```
file:///path/to/your/project/test-context.html
```

Or serve it:
```bash
# In project root
python3 -m http.server 8000
# Then open: http://localhost:8000/test-context.html
```

### Step 4: Check Console Logs
When you click "Get Brief" in Command Center, you should see:
```
🔍 Starting AI request for: smart rings
📝 Prompt generated: {system: "...", user: "..."}
🔑 Using OpenRouter API Key: sk-or-v1-...
🌐 API URL: https://openrouter.ai/api/v1/chat/completions
🤖 Model: moonshotai/kimi-k2
📡 Response status: 200 OK
✨ AI Response received, length: 450
✅ Brief saved to history: {id: "...", product: "...", ...}
📚 Current history count: 1
```

## Common Issues & Solutions

### Issue 1: "Saved briefs: 0" Never Changes

**Cause**: localStorage might be disabled or blocked

**Solution**:
```javascript
// Test in console
try {
    localStorage.setItem('test', '1');
    localStorage.removeItem('test');
    console.log('✅ localStorage works');
} catch (e) {
    console.error('❌ localStorage blocked:', e);
}
```

**Fix**:
- Check browser settings (Privacy & Security)
- Disable "Block third-party cookies"
- Try in incognito mode
- Try different browser

### Issue 2: Response Length is 0

**Cause**: AI response not completing

**Solution**:
```javascript
// Check if streaming works
// In Command Center, after clicking "Get Brief"
// Watch the brief text appear in real-time
// If it appears but doesn't save, the issue is in saveBrief
```

**Fix**:
- Check API key is valid
- Check network tab for API errors
- Verify response is actually received

### Issue 3: saveBrief Function Not Found

**Cause**: Import issue

**Solution**:
```javascript
// Check in console
console.log(typeof saveBrief); // Should be "function"
```

**Fix**:
```javascript
// In src/App.jsx, verify imports:
import { saveBrief, getBriefById } from "./utils/contextManager";
```

### Issue 4: Response is Empty String

**Cause**: streamClaude not returning full text

**Solution**:
```javascript
// Add debug in getInsight function
const response = await streamClaude(prompt.system, prompt.user, setBrief);
console.log('Response type:', typeof response);
console.log('Response value:', response);
console.log('Response length:', response?.length);
```

**Fix**: Already implemented in updated code

### Issue 5: Brief Saves But Doesn't Show in Dropdown

**Cause**: ContextSelector not implemented yet in other tabs

**Solution**: This is expected! The saving works, but you need to add ContextSelector to other tabs to see it.

**Verify it's saved**:
```javascript
// In console
const history = JSON.parse(localStorage.getItem('ai_sales_agent_context'));
console.log('Saved briefs:', history);
```

## Manual Testing Steps

### Test 1: Save a Brief (2 minutes)

1. Open http://localhost:3001/
2. Open browser console (F12)
3. Go to Command Center
4. Enter: "organic coffee beans"
5. Click "Get Brief"
6. Wait for AI response
7. Check console for logs:
   - "🔍 Starting AI request"
   - "✨ AI Response received"
   - "✅ Brief saved to history"
   - "📚 Current history count: 1"
8. Check the counter: "💾 Saved briefs: 1"
9. Click "View History" button
10. Should show alert with count and console log

### Test 2: Verify localStorage (1 minute)

1. Open browser console (F12)
2. Go to Application tab (Chrome) or Storage tab (Firefox)
3. Expand "Local Storage"
4. Click on your domain (http://localhost:3001)
5. Look for key: `ai_sales_agent_context`
6. Should see JSON array with your brief

### Test 3: Multiple Briefs (2 minutes)

1. Search "smart rings"
2. Check counter: "💾 Saved briefs: 2"
3. Search "organic coffee"
4. Check counter: "💾 Saved briefs: 3"
5. Click "View History"
6. Should show 3 briefs in console

### Test 4: Clear History (1 minute)

1. Click "Clear History" button
2. Confirm the alert
3. Page should reload
4. Counter should show: "💾 Saved briefs: 0"
5. localStorage should be empty

## Debug Checklist

- [ ] Server is running (http://localhost:3001/)
- [ ] Browser console is open (F12)
- [ ] localStorage is enabled
- [ ] API key is set in .env
- [ ] No console errors
- [ ] "Get Brief" button works
- [ ] AI response appears
- [ ] Console shows "✅ Brief saved"
- [ ] Counter shows "💾 Saved briefs: 1+"
- [ ] "View History" shows data
- [ ] localStorage has data

## Advanced Debugging

### Check Import Chain

```javascript
// In browser console, after page loads
console.log('Checking imports...');

// Check if functions exist
console.log('saveBrief:', typeof saveBrief);
console.log('getBriefHistory:', typeof getBriefHistory);
console.log('streamClaude:', typeof streamClaude);
console.log('getCommandCenterPrompt:', typeof getCommandCenterPrompt);
```

### Monitor localStorage Changes

```javascript
// In console, before clicking "Get Brief"
const originalSetItem = localStorage.setItem;
localStorage.setItem = function(key, value) {
    console.log('📝 localStorage.setItem called:', key, value.substring(0, 100));
    originalSetItem.apply(this, arguments);
};

// Now click "Get Brief" and watch for localStorage calls
```

### Check Response Flow

```javascript
// Add to getInsight function (already added in updated code)
console.log("🔍 Starting AI request for:", product);
console.log("📝 Prompt generated:", prompt);
console.log("✨ AI Response received, length:", response?.length);
console.log("✅ Brief saved to history:", saved);
console.log("📚 Current history count:", history.length);
```

## If Still Not Working

### Nuclear Option: Manual Test

1. Open browser console
2. Paste this code:
```javascript
// Manual save test
const testBrief = {
    id: Date.now().toString(),
    product: "test product",
    categories: ["physical"],
    response: "test response",
    summary: "test summary",
    timestamp: new Date().toISOString()
};

const history = JSON.parse(localStorage.getItem('ai_sales_agent_context') || '[]');
history.unshift(testBrief);
localStorage.setItem('ai_sales_agent_context', JSON.stringify(history));

console.log('✅ Manually saved:', testBrief);
console.log('📚 History:', history);

// Reload page
location.reload();
```

3. After reload, check if counter shows "💾 Saved briefs: 1"

### Check Browser Compatibility

**Supported Browsers**:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

**Not Supported**:
- ❌ IE 11
- ❌ Very old browsers

### Check Privacy Settings

**Chrome**:
1. Settings → Privacy and security
2. Cookies and other site data
3. Make sure "Block third-party cookies" is OFF
4. Make sure site is not in "Sites that can never use cookies"

**Firefox**:
1. Settings → Privacy & Security
2. Enhanced Tracking Protection
3. Set to "Standard" (not "Strict")

**Safari**:
1. Preferences → Privacy
2. Uncheck "Block all cookies"

## Success Indicators

You'll know it's working when:
- ✅ Console shows "✅ Brief saved to history"
- ✅ Counter shows "💾 Saved briefs: 1" (or more)
- ✅ "View History" button shows data
- ✅ localStorage has `ai_sales_agent_context` key
- ✅ After page reload, counter still shows saved count

## Next Steps After Fixing

Once saving works:
1. Test with multiple products
2. Verify data persists after page reload
3. Move to implementing ContextSelector in other tabs
4. Test the complete workflow

## Get Help

If still stuck:
1. Copy all console logs
2. Check localStorage content
3. Check Network tab for API calls
4. Share error messages
5. Try test-context.html file

---

**Quick Test Command**:
```javascript
// Paste in console to test everything
(function() {
    console.log('=== CONTEXT SYSTEM DEBUG ===');
    console.log('1. localStorage available:', typeof localStorage !== 'undefined');
    console.log('2. Can write to localStorage:', (() => {
        try { localStorage.setItem('test', '1'); localStorage.removeItem('test'); return true; }
        catch { return false; }
    })());
    console.log('3. Context data exists:', !!localStorage.getItem('ai_sales_agent_context'));
    console.log('4. Saved briefs count:', JSON.parse(localStorage.getItem('ai_sales_agent_context') || '[]').length);
    console.log('5. saveBrief function exists:', typeof saveBrief !== 'undefined');
    console.log('=== END DEBUG ===');
})();
```

This will show you exactly what's working and what's not!
