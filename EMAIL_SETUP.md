# 📧 Email Setup Guide - Gmail Workspace

This guide will help you set up welcome emails for your Nivy waitlist using Gmail Workspace for professional email delivery.

## 🚀 Quick Setup

### 1. Set Up Gmail Workspace
1. Go to [Google Workspace](https://workspace.google.com)
2. Set up your domain (e.g., `nivy.ai`) 
3. Create a business email account (e.g., `hello@nivy.ai`)
4. Verify domain ownership through DNS

### 2. Generate App-Specific Password
1. Go to your [Google Account settings](https://myaccount.google.com)
2. Navigate to Security → 2-Step Verification
3. Enable 2-Step Verification if not already enabled
4. Go to Security → App passwords
5. Generate a new app password for "Mail"
6. Copy the 16-character password (no spaces)

### 3. Configure Email Settings
Your Gmail Workspace account is now ready for sending emails through SMTP.

### 4. Set Environment Variables

#### For Local Development:
Add to your `.env` file:
```env
GMAIL_USER=hello@yourdomain.com
GMAIL_APP_PASSWORD=your_16_character_app_password
```

#### For Supabase Production:
1. Go to your Supabase project dashboard
2. Navigate to Settings → Edge Functions
3. Add environment variables:
   - Name: `GMAIL_USER`, Value: `hello@yourdomain.com`
   - Name: `GMAIL_APP_PASSWORD`, Value: `your_16_character_app_password`

### 5. Deploy the Function
```bash
# Install Supabase CLI if you haven't
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref your-project-ref

# Deploy the function
supabase functions deploy send-welcome-email
```

## 🧪 Testing

### Test Locally
```bash
# Start local Supabase
supabase start

# Serve the function locally with Gmail credentials
supabase functions serve send-welcome-email --env-file .env

# Test with curl
curl -X POST http://localhost:54321/functions/v1/send-welcome-email \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_SUPABASE_ANON_KEY" \
  -d '{"email":"test@example.com"}'
```

### Test in Production
1. Sign up on your live website
2. Check the Supabase logs: Project → Logs → Edge Functions
3. Check your email inbox

## 📧 Email Features

### What Users Receive:
- ✅ Professional welcome email with Nivy branding
- ✅ Clear next steps and expectations
- ✅ Mobile-responsive HTML design
- ✅ Unsubscribe information
- ✅ Branded "Visit Nivy" call-to-action

### Technical Features:
- ✅ Email validation
- ✅ Error handling and fallbacks
- ✅ Development mode (simulates emails without API key)
- ✅ Production logging
- ✅ CORS support
- ✅ TypeScript types

## 🔧 Customization

### Update Email Content
Edit `supabase/functions/send-welcome-email/index.ts`:
- Change the `from` address
- Modify the HTML template
- Update the subject line
- Add more personalization

### Update Sender Email
1. Use your verified Gmail Workspace email
2. The `from` field automatically uses your `GMAIL_USER`:
```typescript
From: Nivy <hello@yourdomain.com>
```

## 🚨 Troubleshooting

### Common Issues:

1. **"RESEND_API_KEY not found"**
   - Check environment variables are set correctly
   - For local: ensure `.env` file has the key
   - For production: check Supabase Edge Functions settings

2. **"Domain not verified"**
   - Use `noreply@resend.dev` for testing
   - Or verify your custom domain in Resend

3. **Emails not sending**
   - Check Supabase function logs
   - Verify API key is valid
   - Check Resend dashboard for delivery status

4. **Development Mode**
   - Without API key, emails are simulated (logged only)
   - This is perfect for development/testing

### Check Logs:
```bash
# Local logs
supabase functions logs send-welcome-email

# Production logs
# Go to Supabase Dashboard → Logs → Edge Functions
```

## 📊 Monitoring

### Resend Dashboard
- Track email delivery rates
- Monitor bounces and complaints
- View detailed logs

### Supabase Logs
- Function execution logs
- Error tracking
- Performance monitoring

## 🎯 Next Steps

1. **Set up your Resend account** ← Start here
2. **Add the API key to your environment**
3. **Deploy the function**
4. **Test with a real email**
5. **Monitor delivery in Resend dashboard**

Your welcome emails are now ready to delight your waitlist subscribers! 🎉