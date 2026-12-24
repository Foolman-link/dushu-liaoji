"use client";

import { FormulaLilifaAside } from "@/components/FormulaLilifaAside";
import { FormulaResultCard } from "@/components/FormulaResultCard";
import type { FormulaHit } from "@/lib/types";

type Props = {
  formula: FormulaHit;
  dense?: boolean;
  fullText?: boolean;
};

/** 查方结果：左侧／上方古本条文，旁边本方理法分析 */
export function FormulaWithLilifa({ formula, dense, fullText }: Props) {
  const fang = formula.formulaSimplified || formula.formula;
  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] lg:items-start">
      <FormulaResultCard formula={formula} dense={dense} fullText={fullText} />
      <FormulaLilifaAside formulaName={fang} />
    </div>
  );
}
