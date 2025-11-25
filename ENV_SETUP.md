# Environment Variables for Chat Integration

Add these variables to your `.env.local` file:

```env
# n8n Webhook URLs
NEXT_PUBLIC_WEBHOOK_URL=https://n8n-ihbhyal9odxn.budi.sumopod.my.id/webhook/AI-Mentor
NEXT_PUBLIC_SUMMARY_URL=https://n8n-ihbhyal9odxn.budi.sumopod.my.id/webhook/summary
NEXT_PUBLIC_TTS_URL=https://n8n-ihbhyal9odxn.budi.sumopod.my.id/webhook/text-to-speech-voice-note
```

## Usage

These environment variables are used by the chat application to communicate with n8n workflows:

- `NEXT_PUBLIC_WEBHOOK_URL`: Main chat endpoint for AI responses
- `NEXT_PUBLIC_SUMMARY_URL`: Endpoint to create document summaries
- `NEXT_PUBLIC_TTS_URL`: Endpoint to convert text messages to voice notes

Make sure to restart your development server after adding these variables.
