import { readJsonList, writeJsonList } from "./json-store";
import {
  freightEstimateLabel,
  isDomesticCourier,
  isIntlCarrier,
  isIntlRegion,
} from "./shipping";
import type {
  BookOrder,
  BookOrderPayMethod,
  BookShipScope,
} from "./types";

export type { BookOrder, BookOrderPayMethod };

const BLOB_PATH = "dushu/orders.json";
const LOCAL_FILE = "data/orders.json";
const MAX_NAME = 40;
const MAX_PHONE = 40;
const MAX_ADDRESS = 300;
const MAX_NOTE = 500;
const MAX_ITEMS = 500;

function clean(text: string, max: number): string {
  return text.replace(/\s+/g, " ").trim().slice(0, max);
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

/** YYYYMMDD-HHmmss-XXXX（本地时间） */
export function makeOrderNo(now = new Date()): string {
  const y = now.getFullYear();
  const mo = pad2(now.getMonth() + 1);
  const d = pad2(now.getDate());
  const h = pad2(now.getHours());
  const mi = pad2(now.getMinutes());
  const s = pad2(now.getSeconds());
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${y}${mo}${d}-${h}${mi}${s}-${suffix}`;
}

export function normalizeOrderNo(raw: string): string {
  return raw.replace(/\s+/g, "").trim().toUpperCase();
}

async function saveOrders(list: BookOrder[]): Promise<void> {
  await writeJsonList(BLOB_PATH, LOCAL_FILE, list.slice(0, MAX_ITEMS));
}

export async function listOrders(): Promise<BookOrder[]> {
  const data = await readJsonList<BookOrder>(BLOB_PATH, LOCAL_FILE);
  return data
    .slice()
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function getOrderByNo(orderNo: string): Promise<BookOrder | null> {
  const key = normalizeOrderNo(orderNo);
  if (!key) return null;
  const list = await listOrders();
  return (
    list.find((o) => normalizeOrderNo(o.orderNo || "") === key) || null
  );
}

export async function createPendingOrder(input: {
  payMethod: BookOrderPayMethod;
  currency: "CNY" | "USD";
  amount: number;
}): Promise<BookOrder> {
  if (
    input.payMethod !== "wechat" &&
    input.payMethod !== "alipay" &&
    input.payMethod !== "paypal"
  ) {
    throw new Error("INVALID_PAY_METHOD");
  }
  if (input.currency !== "CNY" && input.currency !== "USD") {
    throw new Error("INVALID_CURRENCY");
  }
  if (!(input.amount > 0)) throw new Error("INVALID_AMOUNT");

  const item: BookOrder = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    orderNo: makeOrderNo(),
    status: "pending",
    name: "",
    phone: "",
    address: "",
    note: "",
    payMethod: input.payMethod,
    currency: input.currency,
    amount: input.amount,
    createdAt: new Date().toISOString(),
  };

  const list = await listOrders();
  await saveOrders([item, ...list]);
  return item;
}

export async function completeOrderShipping(input: {
  orderNo: string;
  name: string;
  phone: string;
  address: string;
  note?: string;
  shipScope: BookShipScope;
  courier: string;
  destRegion?: string;
}): Promise<BookOrder> {
  const orderNo = normalizeOrderNo(input.orderNo);
  if (!orderNo) throw new Error("ORDER_NO_REQUIRED");

  const name = clean(input.name || "", MAX_NAME);
  const phone = clean(input.phone || "", MAX_PHONE);
  const address = clean(input.address || "", MAX_ADDRESS);
  const note = clean(input.note || "", MAX_NOTE);

  if (!name) throw new Error("NAME_REQUIRED");
  if (!phone) throw new Error("PHONE_REQUIRED");
  if (address.length < 4) throw new Error("ADDRESS_REQUIRED");

  const shipScope = input.shipScope;
  if (shipScope !== "domestic" && shipScope !== "international") {
    throw new Error("SHIP_SCOPE_REQUIRED");
  }

  let courier = clean(input.courier || "", 40);
  let destRegion: string | undefined;
  let freightEstimate: string | undefined;

  if (shipScope === "domestic") {
    if (!isDomesticCourier(courier)) throw new Error("COURIER_REQUIRED");
    freightEstimate = "domestic_actual";
  } else {
    if (!isIntlCarrier(courier)) throw new Error("COURIER_REQUIRED");
    const region = clean(input.destRegion || "", 40);
    if (!isIntlRegion(region)) throw new Error("REGION_REQUIRED");
    destRegion = region;
    freightEstimate = freightEstimateLabel(region, courier);
  }

  const list = await listOrders();
  const idx = list.findIndex(
    (o) => normalizeOrderNo(o.orderNo || "") === orderNo,
  );
  if (idx < 0) throw new Error("ORDER_NOT_FOUND");
  const existing = list[idx];
  if (existing.status !== "pending") throw new Error("ORDER_NOT_PENDING");

  const updated: BookOrder = {
    ...existing,
    status: "awaiting_ship",
    name,
    phone,
    address,
    note,
    shipScope,
    courier,
    destRegion,
    freightEstimate,
    completedAt: new Date().toISOString(),
  };
  list[idx] = updated;
  await saveOrders(list);
  return updated;
}

export function ordersViewKeyOk(key: string | null | undefined): boolean {
  const expected = process.env.ORDERS_VIEW_KEY?.trim();
  if (!expected) return false;
  return Boolean(key && key === expected);
}
