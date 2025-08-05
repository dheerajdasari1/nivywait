# 📧 Gmail Direct SMTP Setup

## Updated Function Features

The function now attempts multiple Gmail SMTP methods:

1. **SMTPjs Service** - Direct Gmail SMTP relay
2. **Gmail API** - Using app password as bearer token
3. **SMTP Relay Service** - Standard SMTP connection
4. **Zapier Webhook** - Reliable Gmail integration
5. **Detailed Debugging** - Comprehensive logging

## Steps to Test

### 1. Redeploy the Function
Copy the updated code to your Supabase function and redeploy.

### 2. Test with Real Email
```bash
curl -X POST https://szqyjtkkrjcnfnvmtivt.supabase.co/functions/v1/send-welcome-email \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN6cXlqdGtrcmpjbmZudm10aXZ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQyNjQ3MjAsImV4cCI6MjA2OTg0MDcyMH0.vbCsAAxTM8hHTbf46JDvR5Qfv8cv5ui693T9k5tX31M" \
  -d '{"email":"your-test-email@gmail.com"}'
```

### 3. Check Supabase Logs
Look for detailed debugging information showing:
- Gmail credentials being used
- SMTP attempts and responses
- Success/failure for each method

## Environment Variables Required

Make sure these are set in Supabase:
- `GMAIL_USER`: `info@nivy.live`
- `GMAIL_APP_PASSWORD`: `otuzboffwxdqrvhs`

## Expected Behavior

The function will:
1. Try multiple Gmail SMTP methods
2. Log detailed information about each attempt
3. Return success with provider information
4. Show debugging data in Supabase logs

## If Still Not Working

The function now provides detailed debugging. Check the logs to see:
- Which SMTP methods are being tried
- What errors are occurring
- Whether credentials are being received correctly

## Alternative: Zapier Integration

If direct SMTP fails, you can set up a Zapier webhook:
1. Create a Zapier account
2. Set up Gmail integration
3. Get webhook URL
4. Update the function with your webhook URL

This approach is very reliable for Gmail sending.