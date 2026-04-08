import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET() {
  try {
    const row = db.prepare("SELECT COUNT(*) as count FROM agents").get() as { count: number };
    return NextResponse.json({
      status: "ok",
      agents: row.count,
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    return NextResponse.json({ status: "error", error: String(e) }, { status: 500 });
  }
}
