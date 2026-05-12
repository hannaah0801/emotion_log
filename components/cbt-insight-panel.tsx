"use client";

import type { ReactNode } from "react";
import type { CbtGuidance } from "@/lib/cbt-guidance";

interface CbtInsightPanelProps {
  guidance: CbtGuidance;
  onReset: () => void;
}

export function CbtInsightPanel({ guidance, onReset }: CbtInsightPanelProps) {
  return (
    <section
      className="mt-10 space-y-6 rounded-2xl border-2 border-primary/25 bg-card p-5 sm:p-6 shadow-md ring-1 ring-primary/10"
      aria-labelledby="cbt-insight-heading"
    >
      <div className="flex items-start justify-between gap-3 border-b border-border/60 pb-4">
        <div>
          <h2
            id="cbt-insight-heading"
            className="text-base font-medium text-foreground"
          >
            给你的心理引导
          </h2>
          <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
            外界（可核对事实）· 中界（加戏/灾难化）· 与情绪共处；仅供自我觉察辅助。
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="shrink-0 rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
        >
          重新记录
        </button>
      </div>

      <InsightBlock title="温和接纳与共情" body={guidance.empathy} accent />

      <div className="grid gap-4">
        <InsightBlock title={guidance.externalTitle} body={guidance.externalBody} />
        <div className="rounded-xl border border-border/80 bg-muted/30 px-4 py-4">
          <h3 className="text-sm font-medium text-foreground mb-2">
            {guidance.middleTitle}
          </h3>
          {guidance.middleTags.length > 0 ? (
            <ul className="mb-3 flex flex-wrap gap-2">
              {guidance.middleTags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-secondary/80 px-2.5 py-1 text-[11px] text-muted-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
          <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap">
            {guidance.middleBody}
          </p>
        </div>
        <InsightBlock
          title={guidance.bodyBridgeTitle}
          body={guidance.bodyBridgeBody}
        />
      </div>

      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">
          {guidance.alternativesTitle}
        </h3>
        <ul className="space-y-3 text-sm leading-relaxed text-foreground/90">
          {guidance.alternatives.map((item, i) => (
            <li
              key={i}
              className="flex gap-3 rounded-xl bg-secondary/40 px-3 py-3 border border-border/50"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-medium text-primary">
                {i + 1}
              </span>
              <span className="text-muted-foreground [&_strong]:font-medium [&_strong]:text-foreground">
                {renderBoldSegments(item)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <InsightBlock title={guidance.coexistTitle} body={guidance.coexistBody} accent />

      <p className="text-xs leading-relaxed text-muted-foreground border-t border-border/60 pt-4">
        {guidance.closing}
      </p>
    </section>
  );
}

function InsightBlock({
  title,
  body,
  accent,
}: {
  title: string;
  body: string;
  accent?: boolean;
}) {
  return (
    <div
      className={
        accent
          ? "rounded-xl border border-primary/20 bg-primary/[0.06] px-4 py-4"
          : "rounded-xl border border-border/70 bg-background/60 px-4 py-4"
      }
    >
      <h3 className="text-sm font-medium text-foreground mb-2">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap">
        {body}
      </p>
    </div>
  );
}

function renderBoldSegments(text: string): ReactNode {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  if (parts.length === 1) return text;
  return (
    <>
      {parts.map((chunk, i) =>
        i % 2 === 1 ? (
          <strong key={i}>{chunk}</strong>
        ) : chunk ? (
          <span key={i}>{chunk}</span>
        ) : null
      )}
    </>
  );
}
