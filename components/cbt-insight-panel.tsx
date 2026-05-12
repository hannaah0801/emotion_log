"use client";

import type { CbtGuidance } from "@/lib/cbt-guidance";

interface CbtInsightPanelProps {
  guidance: CbtGuidance;
  onReset: () => void;
}

export function CbtInsightPanel({ guidance, onReset }: CbtInsightPanelProps) {
  return (
    <section
      className="mt-8 rounded-2xl border border-border/70 bg-card/90 px-4 py-5 sm:px-5 sm:py-6"
      aria-label="心理引导"
    >
      <div className="mb-4 flex justify-end">
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
        >
          重新记录
        </button>
      </div>

      <div className="space-y-4 text-sm leading-relaxed text-foreground/90">
        <p>{guidance.p1}</p>
        <p className="whitespace-pre-wrap text-muted-foreground">{guidance.p2}</p>
        <div>
          <p className="mb-2 text-foreground">也许还有这些客观视角可以参考：</p>
          <ul className="list-disc space-y-1.5 pl-4 text-muted-foreground marker:text-primary/60">
            {guidance.bullets.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-5 text-[11px] leading-relaxed text-muted-foreground/70">
        本地规则生成，非医疗或咨询；长期困扰请寻求专业支持。
      </p>
    </section>
  );
}
