import { NextResponse } from "next/server";
import { getDashboardSummary } from "@/lib/queries";
import "@/lib/seed";

export async function GET() {
  try {
    const summary = getDashboardSummary();
    return NextResponse.json({ status: "ok", ...summary });
  } catch (e) {
    return NextResponse.json({ status: "error", error: String(e) }, { status: 500 });
  }
}
