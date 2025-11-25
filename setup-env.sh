#!/bin/bash

# Setup script for AI Mentor Chat environment variables
# Run this script to automatically add environment variables to .env.local

ENV_FILE=".env.local"

echo "🚀 Setting up AI Mentor Chat environment variables..."

# Check if .env.local exists
if [ ! -f "$ENV_FILE" ]; then
    echo "📝 Creating .env.local file..."
    touch "$ENV_FILE"
fi

# Add n8n webhook URLs
echo "" >> "$ENV_FILE"
echo "# AI Mentor Chat - n8n Webhook URLs" >> "$ENV_FILE"
echo "NEXT_PUBLIC_WEBHOOK_URL=https://n8n-ihbhyal9odxn.budi.sumopod.my.id/webhook/AI-Mentor" >> "$ENV_FILE"
echo "NEXT_PUBLIC_SUMMARY_URL=https://n8n-ihbhyal9odxn.budi.sumopod.my.id/webhook/summary" >> "$ENV_FILE"
echo "NEXT_PUBLIC_TTS_URL=https://n8n-ihbhyal9odxn.budi.sumopod.my.id/webhook/text-to-speech-voice-note" >> "$ENV_FILE"

echo "✅ Environment variables added to $ENV_FILE"
echo ""
echo "⚠️  IMPORTANT: Restart your development server for changes to take effect!"
echo "   Run: npm run dev"
echo ""
