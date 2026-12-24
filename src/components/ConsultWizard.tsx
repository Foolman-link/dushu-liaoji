"use client";

import {
  EMPTY_ANSWERS,
  TEN_QUESTIONS,
  type QuestionDef,
} from "@/lib/questionnaire";
import type { ConsultAnswers, SystemId } from "@/lib/types";
import { useI18n } from "@/lib/i18n/LocaleProvider";
import { optionLabel, questionUi, systemUi } from "@/lib/i18n/labels";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

function visibleQuestions(answers: ConsultAnswers): QuestionDef[] {
  return TEN_QUESTIONS.filter((q) => !q.showIf || q.showIf(answers));
}

const SYSTEM_IDS: SystemId[] = [
  "taiyang",
  "yangming",
  "shaoyang",
  "taiyin",
  "shaoyin",
  "jueyin",
  "other_wenre",
  "other_special",
];

export function ConsultWizard() {
  const { t, locale } = useI18n();
  const router = useRouter();
  const [step, setStep] = useState<"system" | "ask">("system");
  const [answers, setAnswers] = useState<ConsultAnswers>(EMPTY_ANSWERS);
  const [qIndex, setQIndex] = useState(0);

  const questions = useMemo(() => visibleQuestions(answers), [answers]);
  const current = questions[qIndex];

  function selectSystem(id: SystemId) {
    setAnswers((a) => ({ ...a, system: id }));
    setStep("ask");
    setQIndex(0);
  }

  function setSingle(key: keyof ConsultAnswers, value: string) {
    setAnswers((a) => ({ ...a, [key]: value }));
  }

  function toggleMulti(key: "oldDisease" | "externalNeeds", value: string) {
    setAnswers((a) => {
      const list = a[key];
      const next = list.includes(value)
        ? list.filter((x) => x !== value)
        : [...list.filter((x) => x !== "暂不需要" && x !== "无明显"), value];
      if (value === "暂不需要" || value === "无明显") return { ...a, [key]: [value] };
      return { ...a, [key]: next };
    });
  }

  function canNext(): boolean {
    if (!current) return false;
    if (current.kind === "text") return true;
    if (current.kind === "boolean-pair") return true;
    if (current.kind === "multi") {
      const key = current.id as "oldDisease" | "externalNeeds";
      return answers[key].length > 0;
    }
    if (current.id === "breastSide") return !!answers.breastSide;
    const val = answers[current.id as keyof ConsultAnswers];
    return val !== null && val !== "" && val !== undefined;
  }

  function goNext() {
    if (qIndex < questions.length - 1) {
      setQIndex((i) => i + 1);
      return;
    }
    sessionStorage.setItem("dushu-liaoji-answers", JSON.stringify(answers));
    router.push("/result");
  }

  function goBack() {
    if (step === "ask" && qIndex === 0) {
      setStep("system");
      return;
    }
    if (qIndex > 0) setQIndex((i) => i - 1);
  }

  const qUi = current ? questionUi(String(current.id), locale) : null;

  return (
    <div className="animate-rise mx-auto w-full max-w-2xl">
      {step === "system" && (
        <section>
          <p className="mb-2 text-sm tracking-[0.25em] text-gold">{t("consultStep1")}</p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl leading-tight">
            {t("consultStep1Title")}
          </h2>
          <p className="mt-2 text-ink-soft">{t("consultStep1Lead")}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {SYSTEM_IDS.map((id) => {
              const ui = systemUi(id, locale);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => selectSystem(id)}
                  className="rounded-2xl border border-line bg-paper/90 p-4 text-left transition hover:border-cinnabar hover:shadow-md"
                >
                  <div className="text-lg text-ink">{ui.label}</div>
                  <div className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {ui.hint}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {step === "ask" && current && qUi && (
        <section>
          <div className="mb-4 flex items-center justify-between text-sm text-ink-soft">
            <span>
              {t("consultProgress")} · {qIndex + 1}/{questions.length}
            </span>
            <span>
              {answers.system ? systemUi(answers.system, locale).label : ""}
            </span>
          </div>
          <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-line">
            <div
              className="h-full bg-cinnabar transition-all"
              style={{ width: `${((qIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl">
            {qUi.title}
          </h2>
          {qUi.subtitle && <p className="mt-2 text-ink-soft">{qUi.subtitle}</p>}

          <div className="mt-6 space-y-3">
            {current.kind === "single" &&
              current.options?.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    setSingle(current.id as keyof ConsultAnswers, opt.value)
                  }
                  className={`block w-full rounded-xl border px-4 py-3 text-left ${
                    answers[current.id as keyof ConsultAnswers] === opt.value
                      ? "border-cinnabar bg-cinnabar/10"
                      : "border-line bg-paper"
                  }`}
                >
                  {optionLabel(opt.value, locale)}
                </button>
              ))}

            {current.kind === "multi" &&
              current.options?.map((opt) => {
                const key = current.id as "oldDisease" | "externalNeeds";
                const active = answers[key].includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => toggleMulti(key, opt.value)}
                    className={`block w-full rounded-xl border px-4 py-3 text-left ${
                      active
                        ? "border-cinnabar bg-cinnabar/10"
                        : "border-line bg-paper"
                    }`}
                  >
                    {optionLabel(opt.value, locale)}
                  </button>
                );
              })}

            {current.kind === "text" && (
              <textarea
                className="min-h-28 w-full rounded-xl border border-line bg-paper p-3 outline-none focus:border-cinnabar"
                placeholder={t("consultMedicinePlaceholder")}
                value={answers.medicine}
                onChange={(e) =>
                  setAnswers((a) => ({ ...a, medicine: e.target.value }))
                }
              />
            )}

            {current.kind === "boolean-pair" && (
              <div className="space-y-3">
                <label className="flex items-center gap-3 rounded-xl border border-line bg-paper px-4 py-3">
                  <input
                    type="checkbox"
                    checked={answers.virusThroat}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        virusThroat: e.target.checked,
                      }))
                    }
                  />
                  {t("consultVirusThroat")}
                </label>
                <label className="flex items-center gap-3 rounded-xl border border-line bg-paper px-4 py-3">
                  <input
                    type="checkbox"
                    checked={answers.bodyPainSevere}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        bodyPainSevere: e.target.checked,
                      }))
                    }
                  />
                  {t("consultBodyPain")}
                </label>
              </div>
            )}
          </div>

          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={goBack}
              className="rounded-xl border border-line px-5 py-3 text-ink-soft"
            >
              {t("consultBack")}
            </button>
            <button
              type="button"
              disabled={!canNext()}
              onClick={goNext}
              className="flex-1 rounded-xl bg-ink px-5 py-3 text-paper disabled:opacity-40"
            >
              {qIndex === questions.length - 1 ? t("consultSubmit") : t("consultNext")}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
