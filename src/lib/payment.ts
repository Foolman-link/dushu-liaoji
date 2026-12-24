export const PRICE = {
  CNY: 64,
  USD: 9,
} as const;

/** 正体字竖排《桂林古本伤寒杂病论》上中下全三册（不包邮） */
export const BOOK_PRICE = {
  CNY: 99,
  USD: 15,
} as const;

/**
 * 问诊 / 查方 / 外治内容付费墙。
 * false = 暂不收费，内容全开；仅购书保留收款。需要时改回 true。
 */
export const GUIDE_PAYWALL_ENABLED = false;

export type PayMethod = "wechat" | "alipay" | "card_usd";
export type PayProduct = "unlock" | "book";

const KEY = "dushu-liaoji-unlocked";

export const QR_SRC: Record<"wechat" | "alipay", string> = {
  wechat: "/images/pay/wechat.png",
  alipay: "/images/pay/alipay.jpg",
};

export function getPayPalUrl(product: PayProduct): string | null {
  const url =
    product === "unlock"
      ? process.env.NEXT_PUBLIC_PAYPAL_UNLOCK_URL
      : process.env.NEXT_PUBLIC_PAYPAL_BOOK_URL;
  const trimmed = url?.trim();
  return trimmed ? trimmed : null;
}

export function isUnlocked(): boolean {
  if (!GUIDE_PAYWALL_ENABLED) return true;
  if (typeof window === "undefined") return false;
  return window.sessionStorage.getItem(KEY) === "1";
}

export function unlockSession() {
  window.sessionStorage.setItem(KEY, "1");
}

export function lockSession() {
  window.sessionStorage.removeItem(KEY);
}
