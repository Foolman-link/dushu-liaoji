"use client";

import { useMemo, useState } from "react";
import {
  DOMESTIC_COURIERS,
  INTL_CARRIERS,
  INTL_REGIONS,
  PACKAGE_WEIGHT_KG,
  estimateIntl,
  formatRateRange,
  type DomesticCourierId,
  type IntlCarrierId,
  type IntlRegionId,
  type ShipScope,
} from "@/lib/shipping";
import type { BookOrderPayMethod } from "@/lib/types";
import { useI18n } from "@/lib/i18n/LocaleProvider";
import type { MessageKey } from "@/lib/i18n/messages";

const COURIER_LABEL: Record<string, MessageKey> = {
  sf: "courierSf",
  jd: "courierJd",
  ems: "courierEms",
  fedex: "courierFedex",
  dhl: "courierDhl",
};

const REGION_LABEL: Record<IntlRegionId, MessageKey> = {
  east_asia: "regionEastAsia",
  se_asia: "regionSeAsia",
  north_america: "regionNorthAmerica",
  europe: "regionEurope",
  oceania: "regionOceania",
  other: "regionOther",
};

export function BookShippingForm({
  orderNo,
  payMethod: _payMethod,
  currency: _currency,
  onSubmitted,
}: {
  orderNo: string;
  payMethod: BookOrderPayMethod;
  currency: "CNY" | "USD";
  onSubmitted?: () => void;
}) {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [shipScope, setShipScope] = useState<ShipScope>("domestic");
  const [domesticCourier, setDomesticCourier] =
    useState<DomesticCourierId>("sf");
  const [intlCarrier, setIntlCarrier] = useState<IntlCarrierId>("dhl");
  const [destRegion, setDestRegion] = useState<IntlRegionId>("east_asia");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [ok, setOk] = useState(false);

  const intlEstimate = useMemo(() => {
    if (shipScope !== "international") return null;
    return estimateIntl(destRegion, intlCarrier);
  }, [shipScope, destRegion, intlCarrier]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setOk(false);
    if (!name.trim() || !phone.trim() || address.trim().length < 4) {
      setError(t("shipValidation"));
      return;
    }
    setSending(true);
    try {
      const courier =
        shipScope === "domestic" ? domesticCourier : intlCarrier;
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderNo,
          name,
          phone,
          address,
          note,
          shipScope,
          courier,
          destRegion: shipScope === "international" ? destRegion : undefined,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        if (
          data.error === "name_required" ||
          data.error === "phone_required" ||
          data.error === "address_required"
        ) {
          setError(t("shipValidation"));
        } else if (
          data.error === "courier_required" ||
          data.error === "region_required" ||
          data.error === "ship_scope_required"
        ) {
          setError(t("shipCourierValidation"));
        } else if (
          data.error === "order_no_required" ||
          data.error === "order_not_found" ||
          data.error === "order_not_pending"
        ) {
          setError(t("bookOrderNoInvalid"));
        } else {
          setError(t("shipFail"));
        }
        return;
      }
      setOk(true);
      setName("");
      setPhone("");
      setAddress("");
      setNote("");
      onSubmitted?.();
    } catch {
      setError(t("shipFail"));
    } finally {
      setSending(false);
    }
  }

  if (ok) {
    return (
      <div className="rounded-xl border border-moss/30 bg-moss/5 px-4 py-3 text-sm text-moss">
        <p>{t("shipSuccess")}</p>
        <p className="mt-1 font-mono text-xs">
          {t("bookOrderNoLabel")} {orderNo}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3 text-left">
      <p className="text-sm leading-relaxed text-ink-soft">{t("shipLead")}</p>

      <div>
        <p className="text-sm text-ink-soft">{t("shipScopeLabel")}</p>
        <div className="mt-2 flex gap-2">
          <button
            type="button"
            onClick={() => setShipScope("domestic")}
            className={`flex-1 rounded-lg border px-3 py-2 text-sm ${
              shipScope === "domestic"
                ? "border-moss bg-moss/10"
                : "border-line"
            }`}
          >
            {t("shipDomestic")}
          </button>
          <button
            type="button"
            onClick={() => setShipScope("international")}
            className={`flex-1 rounded-lg border px-3 py-2 text-sm ${
              shipScope === "international"
                ? "border-moss bg-moss/10"
                : "border-line"
            }`}
          >
            {t("shipInternational")}
          </button>
        </div>
      </div>

      {shipScope === "domestic" ? (
        <div>
          <p className="text-sm text-ink-soft">{t("shipDomesticCourier")}</p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {DOMESTIC_COURIERS.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setDomesticCourier(id)}
                className={`rounded-lg border px-2 py-2 text-sm ${
                  domesticCourier === id
                    ? "border-moss bg-moss/10"
                    : "border-line"
                }`}
              >
                {t(COURIER_LABEL[id])}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-ink-soft">{t("shipDomesticHint")}</p>
        </div>
      ) : (
        <div className="space-y-3">
          <div>
            <p className="text-sm text-ink-soft">{t("shipIntlCarrier")}</p>
            <div className="mt-2 flex gap-2">
              {INTL_CARRIERS.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setIntlCarrier(id)}
                  className={`flex-1 rounded-lg border px-3 py-2 text-sm ${
                    intlCarrier === id
                      ? "border-moss bg-moss/10"
                      : "border-line"
                  }`}
                >
                  {t(COURIER_LABEL[id])}
                </button>
              ))}
            </div>
          </div>
          <label className="block text-sm">
            <span className="text-ink-soft">{t("shipDestRegion")}</span>
            <select
              value={destRegion}
              onChange={(e) => setDestRegion(e.target.value as IntlRegionId)}
              className="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2 text-ink"
            >
              {INTL_REGIONS.map((id) => (
                <option key={id} value={id}>
                  {t(REGION_LABEL[id])}
                </option>
              ))}
            </select>
          </label>
          {intlEstimate ? (
            <div className="rounded-xl border border-line bg-bg px-3 py-3 text-sm">
              <p className="text-ink-soft">{t("shipFreightEstimate")}</p>
              <p className="mt-1 text-lg text-cinnabar">
                {formatRateRange(intlEstimate)}
              </p>
              <p className="mt-1 text-xs text-ink-soft">
                {t("shipFreightDisclaimer").replace(
                  "{kg}",
                  String(PACKAGE_WEIGHT_KG),
                )}
              </p>
            </div>
          ) : null}
        </div>
      )}

      <label className="block text-sm">
        <span className="text-ink-soft">{t("shipName")}</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2 text-ink"
          autoComplete="name"
          required
        />
      </label>

      <label className="block text-sm">
        <span className="text-ink-soft">{t("shipPhone")}</span>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2 text-ink"
          autoComplete="tel"
          required
        />
      </label>

      <label className="block text-sm">
        <span className="text-ink-soft">
          {shipScope === "international"
            ? t("shipAddressIntl")
            : t("shipAddress")}
        </span>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          rows={3}
          className="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2 text-ink"
          autoComplete="street-address"
          placeholder={
            shipScope === "international" ? t("shipAddressIntlPh") : undefined
          }
          required
        />
      </label>

      <label className="block text-sm">
        <span className="text-ink-soft">{t("shipNote")}</span>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={2}
          className="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2 text-ink"
          placeholder={t("shipNotePh")}
        />
      </label>

      {error ? (
        <p className="rounded-lg border border-cinnabar/30 bg-cinnabar/5 px-3 py-2 text-sm text-cinnabar">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={sending}
        className="w-full rounded-xl bg-cinnabar px-4 py-3 text-paper disabled:opacity-60"
      >
        {sending ? t("shipSending") : t("shipSubmit")}
      </button>
    </form>
  );
}
