import { NextResponse } from "next/server";
import { createPendingOrder } from "@/lib/orders";
import type { BookOrderPayMethod } from "@/lib/types";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      payMethod?: BookOrderPayMethod;
      currency?: "CNY" | "USD";
      amount?: number;
    };

    const item = await createPendingOrder({
      payMethod: body.payMethod as BookOrderPayMethod,
      currency: body.currency as "CNY" | "USD",
      amount: typeof body.amount === "number" ? body.amount : 0,
    });

    return NextResponse.json({
      ok: true,
      orderNo: item.orderNo,
      item,
    });
  } catch (err) {
    const code = err instanceof Error ? err.message : "UNKNOWN";
    if (
      code === "INVALID_PAY_METHOD" ||
      code === "INVALID_CURRENCY" ||
      code === "INVALID_AMOUNT"
    ) {
      return NextResponse.json({ ok: false, error: code.toLowerCase() }, { status: 400 });
    }
    return NextResponse.json({ ok: false, error: "server_error" }, { status: 500 });
  }
}
