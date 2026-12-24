/** 三册套装参考计费重量（可改区间表时按此假设） */
export const PACKAGE_WEIGHT_KG = 2;

export type ShipScope = "domestic" | "international";

export type DomesticCourierId = "sf" | "jd" | "ems";

export type IntlCarrierId = "fedex" | "dhl";

export type CourierId = DomesticCourierId | IntlCarrierId;

export type IntlRegionId =
  | "east_asia"
  | "se_asia"
  | "north_america"
  | "europe"
  | "oceania"
  | "other";

export type RateRange = {
  min: number;
  max: number;
  currency: "USD";
};

export const DOMESTIC_COURIERS: DomesticCourierId[] = ["sf", "jd", "ems"];

export const INTL_CARRIERS: IntlCarrierId[] = ["fedex", "dhl"];

export const INTL_REGIONS: IntlRegionId[] = [
  "east_asia",
  "se_asia",
  "north_america",
  "europe",
  "oceania",
  "other",
];

/** 约 2kg、自中国寄出的参考零售区间（可按实际改数字） */
export const INTL_RATES: Record<
  IntlRegionId,
  Record<IntlCarrierId, RateRange>
> = {
  east_asia: {
    fedex: { min: 28, max: 48, currency: "USD" },
    dhl: { min: 26, max: 45, currency: "USD" },
  },
  se_asia: {
    fedex: { min: 32, max: 58, currency: "USD" },
    dhl: { min: 30, max: 55, currency: "USD" },
  },
  north_america: {
    fedex: { min: 48, max: 88, currency: "USD" },
    dhl: { min: 45, max: 85, currency: "USD" },
  },
  europe: {
    fedex: { min: 52, max: 95, currency: "USD" },
    dhl: { min: 50, max: 92, currency: "USD" },
  },
  oceania: {
    fedex: { min: 42, max: 78, currency: "USD" },
    dhl: { min: 40, max: 75, currency: "USD" },
  },
  other: {
    fedex: { min: 55, max: 120, currency: "USD" },
    dhl: { min: 52, max: 115, currency: "USD" },
  },
};

export function isDomesticCourier(id: string): id is DomesticCourierId {
  return (DOMESTIC_COURIERS as string[]).includes(id);
}

export function isIntlCarrier(id: string): id is IntlCarrierId {
  return (INTL_CARRIERS as string[]).includes(id);
}

export function isIntlRegion(id: string): id is IntlRegionId {
  return (INTL_REGIONS as string[]).includes(id);
}

export function formatRateRange(range: RateRange): string {
  return `$${range.min}–$${range.max}`;
}

export function estimateIntl(
  region: IntlRegionId,
  carrier: IntlCarrierId,
): RateRange {
  return INTL_RATES[region][carrier];
}

export function freightEstimateLabel(
  region: IntlRegionId,
  carrier: IntlCarrierId,
): string {
  const range = estimateIntl(region, carrier);
  return `${carrier.toUpperCase()} · ${region} · ~${PACKAGE_WEIGHT_KG}kg · ${formatRateRange(range)}`;
}
