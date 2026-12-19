import { NextRequest, NextResponse } from "next/server";
import { env, allowedNumbers } from "@/lib/env";
import { createReply } from "@/lib/openai";
import { saveMessage } from "@/lib/db";
import { sendSms, validTwilioRequest } from "@/lib/twilio";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const params: Record<string, string> = {};
  form.forEach((value, key) => (params[key] = String(value)));

  const signature = request.headers.get("x-twilio-signature") ?? "";
  const url = `${env().APP_BASE_URL}/api/sms/incoming`;

  if (!signature || !validTwilioRequest(url, signature, params)) {
    return new NextResponse("Invalid signature", { status: 403 });
  }

  const from = params.From;
  const body = (params.Body ?? "").trim();
  const messageSid = params.MessageSid;

  if (!from || !allowedNumbers().has(from)) {
    // Do not reveal whether the number is registered.
    return new NextResponse("", { status: 204 });
  }

  if (!body) {
    await sendSms(from, "Ich habe keine Textnachricht erhalten. Medien-Uploads werden noch eingerichtet.");
    return new NextResponse("", { status: 204 });
  }

  await saveMessage({
    phone: from,
    direction: "inbound",
    body,
    providerMessageId: messageSid
  });

  const reply = await createReply(body);
  const sent = await sendSms(from, reply);

  await saveMessage({
    phone: from,
    direction: "outbound",
    body: reply,
    providerMessageId: sent.sid,
    status: sent.status
  });

  return new NextResponse("", { status: 204 });
}
