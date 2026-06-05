import { NextResponse } from "next/server";
import { quoteCorridor } from "@/corridor-engine/fx-quote";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json({
    status: "quoted",
    corridor: String(body.corridor || "SGD-PHPC"),
    quote: quoteCorridor({
      sourceAmount: Number(body.sourceAmount || 420),
      fxRate: Number(body.fxRate || 42.1),
      platformFeeBps: Number(body.platformFeeBps || 55),
      partnerFee: Number(body.partnerFee || 18),
    }),
  });
}
