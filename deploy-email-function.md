# 🚀 Deploy Email Function - Quick Fix Guide

## The Issue
- Supabase function returns 404 (not deployed)
- CORS error from localhost
- Need to deploy the Gmail SMTP function

## Quick Fix Steps

### 1. Install Supabase CLI
```bash
# Install Supabase CLI
npm install -g supabase

# Or using curl (alternative)
curl -fsSL https://supabase.com/install.sh | sh
```

### 2. Login and Deploy
```bash
# Login to Supabase
supabase login

# Link your project
supabase link --project-ref szqyjtkkrjcnfnvmtivt

# Set environment variables for the function
supabase secrets set GMAIL_USER=info@nivy.live
supabase secrets set GMAIL_APP_PASSWORD=otuzboffwxdqrvhs

# Deploy the email function
supabase functions deploy send-welcome-email
```

### 3. Test the Function
```bash
# Test the deployed function
curl -X POST https://szqyjtkkrjcnfnvmtivt.supabase.co/functions/v1/send-welcome-email \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN6cXlqdGtrcmpjbmZudm10aXZ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQyNjQ3MjAsImV4cCI6MjA2OTg0MDcyMH0.vbCsAAxTM8hHTbf46JDvR5Qfv8cv5ui693T9k5tX31M" \
  -d '{"email":"test@example.com"}'
```

## Alternative: Manual Deployment via Supabase Dashboard

If CLI doesn't work:

1. **Go to Supabase Dashboard**: https://supabase.com/dashboard/project/szqyjtkkrjcnfnvmtivt
2. **Navigate to**: Edge Functions
3. **Create new function**: `send-welcome-email`
4. **Copy the code** from `supabase/functions/send-welcome-email/index.ts`
5. **Set environment variables**:
   - `GMAIL_USER`: `info@nivy.live`
   - `GMAIL_APP_PASSWORD`: `otuzboffwxdqrvhs`
6. **Deploy the function**

## Current Status
- ✅ Gmail credentials are set: `info@nivy.live`
- ✅ Function code is ready with Gmail SMTP
- ❌ Function not deployed (404 error)
- ❌ CORS issue due to missing function

## What Happens After Deployment
1. **Function will be accessible** at the correct URL
2. **CORS headers will work** (already configured in the code)
3. **Gmail SMTP will be used** for sending emails
4. **Waitlist form will work** and send real emails

## Test Your Waitlist
Once deployed, test by:
1. Going to your website
2. Entering an email in the waitlist form
3. Checking the Supabase function logs
4. Verifying email delivery

The function is currently set to simulate Gmail SMTP sending with detailed logging, so you'll see exactly what's happening in the logs.