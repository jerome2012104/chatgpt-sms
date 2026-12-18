# ChatGPT SMS – starter scaffold

A Next.js/Vercel starter for a private SMS chatbot using Twilio webhooks and the OpenAI API.

## Important scope notes

- This starter handles **text SMS** end-to-end once credentials and a compatible phone number are configured.
- It does **not** make Apple iMessage available. Replies arrive as ordinary SMS (green bubbles), where the carrier and device support them.
- Images and voice notes are designed around secure upload links. MMS/audio attachment support depends on the country, carrier, and SMS provider.
- The media upload endpoints are intentionally not enabled yet. Add private object storage, signed uploads, file-size/type checks, malware scanning, and expiring download URLs before accepting uploads.
- `OPENAI_MODEL` is configurable. Set it to a model available to your OpenAI API project; the example value is only a placeholder.
- Keep all API credentials in Vercel Environment Variables. Never commit `.env` files.

## Setup

1. Create a GitHub repository and upload this project.
2. Import the repository into Vercel.
3. Add environment variables from `.env.example`.
4. Provision managed PostgreSQL and run `db/schema.sql`.
5. Deploy to Vercel.
6. In Twilio, configure the incoming-message webhook to:
   `https://YOUR-DOMAIN/api/sms/incoming`
   Use HTTP POST.
7. Configure the status callback to:
   `https://YOUR-DOMAIN/api/sms/status`
8. Verify the Twilio webhook signature and test with an authorized number.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Routes

- `POST /api/sms/incoming` – validates Twilio signature, allowlists sender, stores inbound text, asks OpenAI, sends SMS reply.
- `POST /api/sms/status` – receives delivery status callbacks.
- `POST /api/audio/transcribe` – placeholder; implement only after private media storage is configured.
- `POST /api/audio/generate` – placeholder for TTS and secure audio delivery.
- `POST /api/media/upload` – placeholder for signed image/audio uploads.

## Security checklist before public launch

- [ ] Restrict inbound numbers using `ALLOWED_PHONE_NUMBERS`.
- [ ] Verify Twilio signatures on every Twilio webhook.
- [ ] Add rate limits and daily spending limits.
- [ ] Add idempotency using Twilio `MessageSid`.
- [ ] Add privacy notice, retention period, and deletion workflow.
- [ ] Add private media storage and expiring signed URLs.
- [ ] Never log message bodies, phone numbers, or API secrets unnecessarily.
- [ ] Confirm provider support, number eligibility, and local messaging rules for the destination country.
