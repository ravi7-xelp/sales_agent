# Privacy Policy for AI Sales Agent

**Last Updated:** January 2025

## Overview

AI Sales Agent ("the App") is a marketing automation tool that helps businesses create and optimize advertising campaigns using artificial intelligence. This Privacy Policy explains how we handle your data.

## 1. Information We Collect

### 1.1 Information You Provide
- **Product descriptions** you enter for AI analysis
- **Marketing metrics** (ROAS, CTR, CPC, etc.) you input for analysis
- **Ad creative files** (images, videos) you upload for scoring
- **Campaign parameters** (budget, targeting, copy) you configure

### 1.2 Meta Ads Integration (Optional)
If you choose to connect your Meta (Facebook) Ads account:
- **Access tokens** (stored in browser session only)
- **Ad account ID**
- **Campaign data** pulled from Meta Ads API
- **Performance metrics** from your ad campaigns

### 1.3 Automatically Collected Information
- **Browser type and version**
- **Device information**
- **IP address** (for API requests)
- **Usage patterns** within the app

## 2. How We Use Your Information

### 2.1 AI Processing
- Your inputs are sent to **OpenRouter API** (which routes to Kimi AI) for processing
- AI generates marketing strategies, ad copy, and recommendations
- Image uploads are analyzed using AI vision models

### 2.2 Meta Ads Integration
- Access tokens are used to read/manage your Meta ad campaigns
- Campaign data is displayed in the Analytics dashboard
- No data is stored on our servers

### 2.3 Application Functionality
- Provide AI-powered marketing recommendations
- Calculate ROI and budget forecasts
- Score ad creatives
- Generate campaign strategies

## 3. Data Storage and Security

### 3.1 Local Storage
- **API keys** are stored in environment variables (`.env` file)
- **Meta access tokens** are stored in browser session storage only
- **No persistent server-side storage** of your data

### 3.2 Third-Party Services

#### OpenRouter / Kimi AI
- **Purpose:** AI text generation and image analysis
- **Data Sent:** Your prompts, product descriptions, ad copy, images
- **Privacy Policy:** https://openrouter.ai/privacy
- **Data Retention:** Per OpenRouter's policy

#### Meta (Facebook) Graph API
- **Purpose:** Read and manage your ad campaigns (optional)
- **Data Sent:** Access tokens, API requests
- **Privacy Policy:** https://www.facebook.com/privacy/policy/
- **Data Retention:** Per Meta's policy

### 3.3 Security Measures
- API keys stored in environment variables (not in code)
- HTTPS encryption for all API communications
- No server-side database (client-side only)
- Session-based storage for sensitive tokens
- Tokens cleared on browser close

## 4. Data Sharing and Disclosure

### 4.1 We DO NOT:
- ❌ Sell your data to third parties
- ❌ Share your data with advertisers
- ❌ Store your data on our servers
- ❌ Use your data for training AI models (beyond OpenRouter's usage)
- ❌ Share data between users

### 4.2 We DO:
- ✅ Send your inputs to OpenRouter/Kimi AI for processing
- ✅ Use Meta API to access YOUR ad accounts (with your permission)
- ✅ Store API keys locally in your browser/environment
- ✅ Process data client-side in your browser

### 4.3 Legal Disclosure
We may disclose information if required by law or to:
- Comply with legal processes
- Protect our rights and safety
- Prevent fraud or security issues

## 5. Your Rights and Choices

### 5.1 Data Access and Control
- **View:** All data is visible in the app interface
- **Delete:** Clear browser storage or delete `.env` file
- **Export:** Copy data from the app interface
- **Disconnect:** Remove Meta Ads connection anytime

### 5.2 API Key Management
- You control your OpenRouter API key
- You can revoke it anytime at https://openrouter.ai/
- Deleting `.env` file removes all API access

### 5.3 Meta Ads Connection
- You can disconnect Meta Ads anytime
- Tokens are session-based (cleared on browser close)
- Revoke app access at https://www.facebook.com/settings?tab=business_tools

## 6. Data Retention

### 6.1 Application Data
- **Session data:** Cleared when browser closes
- **Environment variables:** Persist until you delete them
- **No server storage:** We don't retain your data

### 6.2 Third-Party Retention
- **OpenRouter/Kimi AI:** Per their data retention policy
- **Meta Ads:** Per Meta's data retention policy

## 7. Children's Privacy

This app is not intended for users under 18 years of age. We do not knowingly collect information from children.

## 8. International Data Transfers

- **OpenRouter/Kimi AI:** May process data internationally
- **Meta Ads:** Processes data per Meta's global infrastructure
- **Your responsibility:** Ensure compliance with local data protection laws

## 9. Cookies and Tracking

### 9.1 We Use:
- **Session storage:** For temporary data during your session
- **Local storage:** For app preferences (optional)
- **No tracking cookies:** We don't track you across websites

### 9.2 Third-Party Cookies:
- OpenRouter and Meta may use their own cookies
- Refer to their privacy policies for details

## 10. Changes to This Policy

We may update this Privacy Policy periodically. Changes will be posted with a new "Last Updated" date.

**How we notify you:**
- Updated date at the top of this document
- Major changes will be highlighted in the app

## 11. Open Source and Transparency

This app is built with:
- **Frontend:** React (client-side only)
- **AI API:** OpenRouter (Kimi AI)
- **Ad Integration:** Meta Graph API (optional)
- **No backend server:** All processing in your browser

**Code transparency:**
- Source code is available for review
- No hidden data collection
- All API calls are visible in browser DevTools

## 12. Your Responsibilities

### 12.1 API Key Security
- Keep your OpenRouter API key confidential
- Don't share your `.env` file
- Revoke keys if compromised

### 12.2 Meta Ads Access
- Only connect accounts you own or have permission to access
- Follow Meta's Terms of Service
- Protect your access tokens

### 12.3 Data Accuracy
- Ensure data you input is accurate
- Don't input sensitive personal information
- Comply with advertising regulations

## 13. Compliance

### 13.1 GDPR (European Users)
If you're in the EU, you have rights under GDPR:
- **Right to access:** View your data
- **Right to deletion:** Delete your data
- **Right to portability:** Export your data
- **Right to object:** Stop processing

**How to exercise rights:**
- Delete `.env` file and clear browser storage
- Disconnect Meta Ads integration
- Revoke API keys

### 13.2 CCPA (California Users)
California residents have rights under CCPA:
- **Right to know:** What data we collect
- **Right to delete:** Request deletion
- **Right to opt-out:** Stop data sharing

**Note:** Since we don't store data server-side, most rights are automatically fulfilled.

## 14. Contact Information

For privacy-related questions or concerns:

**Email:** [Your Contact Email]  
**GitHub:** [Your GitHub Repository]  
**Documentation:** See README.md in project root

## 15. Specific Service Policies

### 15.1 OpenRouter / Kimi AI
- **Service:** AI text and image processing
- **Privacy Policy:** https://openrouter.ai/privacy
- **Data Usage:** Per OpenRouter's terms
- **Opt-out:** Don't use AI features or revoke API key

### 15.2 Meta Ads Integration
- **Service:** Ad campaign management (optional)
- **Privacy Policy:** https://www.facebook.com/privacy/policy/
- **Data Usage:** Per Meta's Marketing API terms
- **Opt-out:** Don't connect Meta Ads

## 16. Data Processing Summary

| Data Type | Where Stored | Who Processes | Retention |
|-----------|--------------|---------------|-----------|
| API Keys | `.env` file (local) | You | Until deleted |
| Meta Tokens | Browser session | You, Meta | Session only |
| Product Inputs | Not stored | OpenRouter/Kimi | Per their policy |
| Ad Images | Not stored | OpenRouter/Kimi | Per their policy |
| Campaign Data | Not stored | Meta | Per their policy |
| Metrics Input | Not stored | Browser only | Session only |

## 17. Security Best Practices

### 17.1 Recommendations
- ✅ Use strong, unique API keys
- ✅ Don't commit `.env` to version control
- ✅ Regularly rotate API keys
- ✅ Use short-lived Meta access tokens
- ✅ Review API usage on OpenRouter dashboard
- ✅ Monitor Meta Ads permissions

### 17.2 What We Do
- ✅ No server-side storage
- ✅ HTTPS for all API calls
- ✅ Session-based token storage
- ✅ No data persistence
- ✅ Client-side processing only

## 18. Disclaimer

This app is provided "as is" without warranties. You are responsible for:
- Compliance with advertising regulations
- Accuracy of data you input
- Security of your API keys
- Proper use of Meta Ads integration

## 19. Consent

By using this app, you consent to:
- Processing of your inputs by OpenRouter/Kimi AI
- Optional connection to Meta Ads (if you choose)
- Storage of API keys in your local environment
- Terms outlined in this Privacy Policy

**You can withdraw consent by:**
- Stopping use of the app
- Deleting your API keys
- Disconnecting Meta Ads
- Clearing browser storage

## 20. Updates and Notifications

**How we update this policy:**
- Post changes to this document
- Update "Last Updated" date
- Notify via app interface for major changes

**Your responsibility:**
- Review this policy periodically
- Check for updates before each use
- Contact us with questions

## 21. Data Deletion Instructions

Since this app stores all data locally in your browser and environment files, you have complete control over data deletion.

### 21.1 Delete All Local Data

**Step 1: Clear Browser Data**
```
1. Open your browser settings
2. Go to Privacy/Security settings
3. Clear browsing data:
   - ✅ Cookies and site data
   - ✅ Cached images and files
   - ✅ Local storage
4. Select "All time" as time range
5. Click "Clear data"
```

**Step 2: Delete API Keys**
```bash
# Delete the .env file
rm .env

# Or edit it and remove the key
nano .env
# Delete the VITE_OPENROUTER_API_KEY line
```

**Step 3: Revoke API Access**
```
1. Go to https://openrouter.ai/keys
2. Find your API key
3. Click "Revoke" or "Delete"
4. Confirm deletion
```

### 21.2 Delete Meta Ads Connection

**In the App:**
1. Go to **Integrations** tab
2. Click **Disconnect** button
3. Tokens are immediately cleared

**On Facebook:**
1. Go to https://www.facebook.com/settings?tab=business_tools
2. Find "AI Sales Agent" (or your app name)
3. Click "Remove"
4. Confirm removal

### 21.3 Delete Data from Third-Party Services

**OpenRouter/Kimi AI:**
- Contact: support@openrouter.ai
- Request: Deletion of your API request history
- Reference: Your API key or account email

**Meta Ads:**
- Your ad data remains in Meta's systems
- Follow Meta's data deletion process
- Visit: https://www.facebook.com/help/contact/

### 21.4 Complete Deletion Checklist

- [ ] Clear browser storage (cookies, cache, local storage)
- [ ] Delete `.env` file from project directory
- [ ] Revoke OpenRouter API key
- [ ] Disconnect Meta Ads integration
- [ ] Remove app access from Facebook settings
- [ ] Request data deletion from OpenRouter (optional)
- [ ] Uninstall/delete the app files (optional)

### 21.5 Automated Deletion Script

Create a file `delete-my-data.sh`:

```bash
#!/bin/bash

echo "🗑️  AI Sales Agent - Data Deletion Tool"
echo "========================================"
echo ""

# Check if .env exists
if [ -f .env ]; then
    echo "📄 Found .env file"
    read -p "Delete .env file? (y/n): " delete_env
    if [ "$delete_env" = "y" ]; then
        rm .env
        echo "✅ .env file deleted"
    fi
else
    echo "ℹ️  No .env file found"
fi

echo ""
echo "📋 Manual Steps Required:"
echo "1. Clear browser data (Settings > Privacy > Clear browsing data)"
echo "2. Revoke API key at https://openrouter.ai/keys"
echo "3. Remove Meta Ads connection at https://www.facebook.com/settings?tab=business_tools"
echo ""
echo "✅ Local data deletion complete!"
echo ""
echo "For complete deletion, follow the manual steps above."
```

Run it:
```bash
chmod +x delete-my-data.sh
./delete-my-data.sh
```

### 21.6 What Gets Deleted vs What Remains

| Data Type | Deleted | Remains |
|-----------|---------|---------|
| Browser session data | ✅ Cleared | - |
| API keys in .env | ✅ Deleted | - |
| Meta access tokens | ✅ Cleared | - |
| OpenRouter API history | - | ✅ (request deletion) |
| Meta ad campaign data | - | ✅ (in Meta's systems) |
| App source code | Optional | ✅ (unless deleted) |

### 21.7 Verification

**To verify deletion:**

1. **Check browser storage:**
   - Press F12 (DevTools)
   - Go to Application tab
   - Check Local Storage, Session Storage, Cookies
   - Should be empty for this app

2. **Check .env file:**
   ```bash
   cat .env
   # Should show "file not found" or empty
   ```

3. **Check Meta connection:**
   - Go to Integrations tab
   - Should show "Not connected"

4. **Check OpenRouter:**
   - Log in to OpenRouter dashboard
   - Verify API key is revoked

### 21.8 Data Deletion Timeline

| Action | Immediate Effect | Permanent Effect |
|--------|------------------|------------------|
| Clear browser | Instant | Permanent |
| Delete .env | Instant | Permanent |
| Disconnect Meta | Instant | Permanent |
| Revoke API key | Instant | Permanent |
| Request OpenRouter deletion | 1-2 days | 30 days |
| Request Meta deletion | Varies | Per Meta policy |

### 21.9 Contact for Data Deletion Assistance

If you need help deleting your data:

**Email:** [Your Support Email]  
**Subject:** "Data Deletion Request - AI Sales Agent"  
**Include:**
- Your OpenRouter account email (if applicable)
- Meta ad account ID (if connected)
- Specific data you want deleted

**Response time:** Within 48 hours

### 21.10 Automated Data Deletion (Future Feature)

We plan to add an in-app "Delete My Data" button that will:
- Clear all browser storage
- Disconnect Meta Ads
- Show instructions for API key revocation
- Generate a deletion confirmation report

---

## Summary (TL;DR)

✅ **We don't store your data** - Everything is client-side  
✅ **You control your API keys** - Stored locally by you  
✅ **Third-party processing** - OpenRouter/Kimi AI processes your inputs  
✅ **Optional Meta integration** - Only if you choose to connect  
✅ **No tracking** - We don't track you across websites  
✅ **Open source** - Code is transparent and reviewable  
✅ **Session-based** - Tokens cleared when browser closes  
✅ **Easy deletion** - Clear browser data + delete .env file  

**Questions?** Review the full policy above or contact us.

---

**Effective Date:** January 2025  
**Version:** 1.0  
**App Name:** AI Sales Agent  
**Type:** Marketing Automation Tool  
**Platform:** Web Application (React)
