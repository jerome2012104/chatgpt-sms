import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "Audio generation is not enabled yet. Configure a supported TTS model and private audio delivery first." },
    { status: 501 }
  );
}
