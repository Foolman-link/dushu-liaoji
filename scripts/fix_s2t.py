# -*- coding: utf-8 -*-
from pathlib import Path
import re

p = Path(r"D:\读书疗疾\src\lib\i18n\s2t.ts")
text = p.read_text(encoding="utf-8")
m = re.search(r"const S2T: Record<string, string> = \{([\s\S]*?)\n\};", text)
body = m.group(1)
pairs = re.findall(r"([\u4e00-\u9fff]): \"([\u4e00-\u9fff])\"", body)
seen = {}
for s, t in pairs:
    seen[s] = t

lines = [
    "/** Lightweight Simplified → Traditional converter for UI copy. */",
    "const S2T: Record<string, string> = {",
]
for s, t in sorted(seen.items(), key=lambda x: x[0]):
    lines.append(f'  "{s}": "{t}",')
lines.extend(
    [
        "};",
        "",
        "const T2S: Record<string, string> = Object.fromEntries(",
        "  Object.entries(S2T).map(([s, t]) => [t, s]),",
        ");",
        "",
        "export function toTraditional(input: string): string {",
        '  let out = "";',
        "  for (const ch of input) {",
        "    out += S2T[ch] ?? ch;",
        "  }",
        "  return out;",
        "}",
        "",
        "export function toSimplified(input: string): string {",
        '  let out = "";',
        "  for (const ch of input) {",
        "    out += T2S[ch] ?? ch;",
        "  }",
        "  return out;",
        "}",
        "",
        "export function isChineseLocale(locale: string): boolean {",
        '  return locale === "zh" || locale === "zh-Hant";',
        "}",
        "",
    ]
)
p.write_text("\n".join(lines), encoding="utf-8")
print("unique pairs", len(seen))
