#!/usr/bin/env python3
"""
Check Facebook Access Token Permissions
and help get a new token with correct permissions
"""

import requests
import json

# Your current access token
ACCESS_TOKEN = "EAAVGouJbdigBRWcaZAQ8uUjiekNAixkSKgcUZAmJYo08ys9S6pWfSAa3nTG9ej1WLvS1ZBsRPU66EXqSKDpzwdn3dqlnI7y9ivWGYiMEZB3lgwTibQ2ZBYtRZBcctNADcINyu2fEiGgiKxZCBE5e4MYouc2dyF3Mje4Pazc3yASj2ICO3cyJK1b81HsBK17bfsrJ0fe0ARZASxh5LwiocukZC9ycyHtaRP1LUvyGAfU4SmggBWqJpKDeBeX6VLEdM1T8Dyct2HWarhK9VAUaupLogFNSR"

def check_token_info():
    """Check basic token information"""
    print("=" * 60)
    print("🔍 CHECKING TOKEN INFORMATION")
    print("=" * 60)
    
    url = f"https://graph.facebook.com/v19.0/me?access_token={ACCESS_TOKEN}"
    response = requests.get(url)
    
    if response.status_code == 200:
        data = response.json()
        print(f"✅ Token is valid!")
        print(f"   User: {data.get('name', 'Unknown')}")
        print(f"   ID: {data.get('id', 'Unknown')}")
    else:
        print(f"❌ Token is invalid or expired")
        print(f"   Error: {response.json()}")
        return False
    
    return True

def check_permissions():
    """Check what permissions the token has"""
    print("\n" + "=" * 60)
    print("🔐 CHECKING TOKEN PERMISSIONS")
    print("=" * 60)
    
    url = f"https://graph.facebook.com/v19.0/me/permissions?access_token={ACCESS_TOKEN}"
    response = requests.get(url)
    
    if response.status_code != 200:
        print(f"❌ Could not check permissions")
        print(f"   Error: {response.json()}")
        return False
    
    data = response.json()
    permissions = data.get('data', [])
    
    required_permissions = ['ads_read', 'ads_management', 'business_management']
    granted_permissions = [p['permission'] for p in permissions if p.get('status') == 'granted']
    
    print(f"\n📋 Granted Permissions ({len(granted_permissions)}):")
    for perm in granted_permissions:
        print(f"   ✅ {perm}")
    
    print(f"\n🎯 Required Permissions for Meta Ads:")
    missing = []
    for req in required_permissions:
        if req in granted_permissions:
            print(f"   ✅ {req} - GRANTED")
        else:
            print(f"   ❌ {req} - MISSING")
            missing.append(req)
    
    if missing:
        print(f"\n⚠️  MISSING PERMISSIONS: {', '.join(missing)}")
        print(f"\n   You need to generate a new token with these permissions.")
        return False
    else:
        print(f"\n✅ All required permissions are granted!")
        return True

def check_ad_accounts():
    """Check accessible ad accounts"""
    print("\n" + "=" * 60)
    print("💼 CHECKING AD ACCOUNTS")
    print("=" * 60)
    
    url = f"https://graph.facebook.com/v19.0/me/adaccounts?fields=id,name,account_status&access_token={ACCESS_TOKEN}"
    response = requests.get(url)
    
    if response.status_code != 200:
        print(f"❌ Could not fetch ad accounts")
        error = response.json()
        print(f"   Error: {error.get('error', {}).get('message', 'Unknown error')}")
        return False
    
    data = response.json()
    accounts = data.get('data', [])
    
    if not accounts:
        print("⚠️  No ad accounts found")
        print("   Make sure you have access to at least one ad account")
        return False
    
    print(f"\n📊 Found {len(accounts)} ad account(s):")
    for acc in accounts:
        status = "Active" if acc.get('account_status') == 1 else "Inactive"
        print(f"\n   Account: {acc.get('name', 'Unknown')}")
        print(f"   ID: {acc.get('id', 'Unknown')}")
        print(f"   Status: {status}")
    
    return True

def get_new_token_instructions():
    """Print instructions for getting a new token"""
    print("\n" + "=" * 60)
    print("🔧 HOW TO GET A NEW TOKEN WITH CORRECT PERMISSIONS")
    print("=" * 60)
    
    print("""
1. Go to Facebook Graph API Explorer:
   https://developers.facebook.com/tools/explorer/

2. Select your app (or create one):
   - Click "Meta App" dropdown in top right
   - Select your app

3. Generate Access Token:
   - Click "Generate Access Token" button
   - You'll be prompted to log in

4. Add Required Permissions:
   - Click "Add a Permission" or permissions dropdown
   - Search for and add:
     ✅ ads_read
     ✅ ads_management
     ✅ business_management

5. Generate Token:
   - Click "Generate Access Token" again
   - Approve all permissions when prompted
   - Copy the token (starts with EAAA...)

6. Get Long-Lived Token (60 days):
   - Use the token exchange endpoint
   - Or use the script below

7. Update your code:
   - Replace ACCESS_TOKEN in fbaccesstoken.py
   - Or add it to the app's Integrations tab
""")

def main():
    print("\n🚀 Facebook Access Token Checker\n")
    
    # Check token validity
    if not check_token_info():
        print("\n❌ Token is invalid. Please get a new token.")
        get_new_token_instructions()
        return
    
    # Check permissions
    has_permissions = check_permissions()
    
    # Check ad accounts
    has_accounts = check_ad_accounts()
    
    # Summary
    print("\n" + "=" * 60)
    print("📊 SUMMARY")
    print("=" * 60)
    
    if has_permissions and has_accounts:
        print("\n✅ Your token is ready to use!")
        print("\n   You can now:")
        print("   1. Copy this token to the app's Integrations tab")
        print("   2. Enter your Ad Account ID (format: act_123456789)")
        print("   3. Click 'Test Connection'")
        print("   4. Click 'Save & Connect'")
    else:
        print("\n❌ Your token needs to be updated")
        if not has_permissions:
            print("   - Missing required permissions")
        if not has_accounts:
            print("   - No ad accounts accessible")
        get_new_token_instructions()

if __name__ == "__main__":
    main()
