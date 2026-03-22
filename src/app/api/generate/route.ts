import { NextRequest, NextResponse } from "next/server";
import { generatePitchDeck } from "@/lib/deepseek";

export async function POST(req: NextRequest) {
  try {
    const { companyName, problem, solution, marketSize, businessModel, team, fundingAsk } = await req.json();
    if (!companyName) return NextResponse.json({ error: "Company name is required." }, { status: 400 });
    const result = await generatePitchDeck({ companyName, problem: problem || "Not specified", solution: solution || "Not specified", marketSize: marketSize || "Not specified", businessModel: businessModel || "Not specified", team: team || "Not specified", fundingAsk: fundingAsk || "Not specified" });
    return NextResponse.json({ result });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Failed" }, { status: 500 });
  }
}
