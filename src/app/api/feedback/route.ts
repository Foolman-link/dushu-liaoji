import { NextResponse } from "next/server";
import { addFeedback, listFeedback } from "@/lib/feedback";

export const runtime = "nodejs";

export async function GET() {
  const items = await listFeedback();
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      contact?: string;
      message?: string;
    };
    const item = await addFeedback({
      name: body.name,
      contact: body.contact,
      message: body.message || "",
    });
    return NextResponse.json({ ok: true, item });
  } catch (err) {
    const code = err instanceof Error ? err.message : "UNKNOWN";
    if (code === "MESSAGE_TOO_SHORT") {
      return NextResponse.json(
        { ok: false, error: "message_too_short" },
        { status: 400 },
      );
    }
    return NextResponse.json({ ok: false, error: "server_error" }, { status: 500 });
  }
}
