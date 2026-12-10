import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    brand: "ClarixForge Technologies",
    timestamp: new Date().toISOString(),
  });
}
