import { NextResponse } from "next/server";
import {
  completeOrderShipping,
  listOrders,
  ordersViewKeyOk,
} from "@/lib/orders";
import type { BookShipScope } from "@/lib/types";

export const runtime = "nodejs";

function readKey(req: Request): string | null {
  const url = new URL(req.url);
  const fromQuery = url.searchParams.get("key");
  if (fromQuery) return fromQuery;
  const auth = req.headers.get("authorization");
  if (auth?.toLowerCase().startsWith("bearer ")) {
    return auth.slice(7).trim();
  }
  return null;
}

export async function GET(req: Request) {
  if (!ordersViewKeyOk(readKey(req))) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  const items = await listOrders();
  return NextResponse.json({ ok: true, items });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      orderNo?: string;
      name?: string;
      phone?: string;
      address?: string;
      note?: string;
      shipScope?: BookShipScope;
      courier?: string;
      destRegion?: string;
    };

    const item = await completeOrderShipping({
      orderNo: body.orderNo || "",
      name: body.name || "",
      phone: body.phone || "",
      address: body.address || "",
      note: body.note,
      shipScope: body.shipScope as BookShipScope,
      courier: body.courier || "",
      destRegion: body.destRegion,
    });
    return NextResponse.json({ ok: true, item });
  } catch (err) {
    const code = err instanceof Error ? err.message : "UNKNOWN";
    if (
      code === "NAME_REQUIRED" ||
      code === "PHONE_REQUIRED" ||
      code === "ADDRESS_REQUIRED" ||
      code === "SHIP_SCOPE_REQUIRED" ||
      code === "COURIER_REQUIRED" ||
      code === "REGION_REQUIRED" ||
      code === "ORDER_NO_REQUIRED" ||
      code === "ORDER_NOT_FOUND" ||
      code === "ORDER_NOT_PENDING"
    ) {
      return NextResponse.json({ ok: false, error: code.toLowerCase() }, { status: 400 });
    }
    return NextResponse.json({ ok: false, error: "server_error" }, { status: 500 });
  }
}
