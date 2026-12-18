import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error: "Media uploads are not enabled yet.",
      nextStep: "Configure private object storage and signed upload URLs before accepting files."
    },
    { status: 501 }
  );
}
