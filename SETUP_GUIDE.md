# 🚀 Quick Setup Guide - AI Mentor Chat

## Step 1: Add Environment Variables

### Option A: Automatic Setup (Recommended)
Run the setup script:
```bash
chmod +x setup-env.sh
./setup-env.sh
```

### Option B: Manual Setup
1. Open or create `.env.local` file in the project root
2. Add these lines:

```env
# AI Mentor Chat - n8n Webhook URLs
NEXT_PUBLIC_WEBHOOK_URL=https://n8n-ihbhyal9odxn.budi.sumopod.my.id/webhook/AI-Mentor
NEXT_PUBLIC_SUMMARY_URL=https://n8n-ihbhyal9odxn.budi.sumopod.my.id/webhook/summary
NEXT_PUBLIC_TTS_URL=https://n8n-ihbhyal9odxn.budi.sumopod.my.id/webhook/text-to-speech-voice-note
```

## Step 2: Restart Development Server

If your server is running, restart it:
```bash
# Stop the current server (Ctrl+C)
# Then start again:
npm run dev
```

## Step 3: Test the Chat

1. Navigate to `http://localhost:3000/chat`
2. Try sending a message
3. Test different methods (Journal Assistant, Feynman Method, etc.)
4. Try creating a summary
5. Try converting a message to voice

## Troubleshooting

### Environment variables not working?
- Make sure you restarted the dev server
- Check that `.env.local` exists in the project root
- Verify the variable names start with `NEXT_PUBLIC_`

### Chat not responding?
- Check browser console for errors
- Verify n8n webhooks are accessible
- Check network tab for failed requests

### Dependencies missing?
Run:
```bash
npm install zustand sonner
```

## Features Available

✅ Real-time chat with AI  
✅ Multiple learning methods  
✅ Create document summaries  
✅ Text-to-speech conversion  
✅ Session management  
✅ Dark mode support  
✅ Responsive design  

## Need Help?

Check the detailed documentation in:
- `CHAT_README.md` - Full implementation guide
- `techdoc-chat.md` - Technical specifications
- `ENV_SETUP.md` - Environment variables reference
