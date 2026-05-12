"use client";

import { useEffect, useRef, useState } from "react";
import { CbtInsightPanel } from "@/components/cbt-insight-panel";
import { EmotionForm } from "@/components/emotion-form";
import {
  buildCbtGuidance,
  type CbtGuidance,
  type EmotionPayload,
} from "@/lib/cbt-guidance";

export default function HomePage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [guidance, setGuidance] = useState<CbtGuidance | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const insightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!guidance) return;
    setStatusMsg("引导已生成，页面已为你滚动到下方。");
    const clearStatus = window.setTimeout(() => setStatusMsg(null), 5000);
    let innerRaf = 0;
    const outerRaf = requestAnimationFrame(() => {
      innerRaf = requestAnimationFrame(() => {
        insightRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    });
    return () => {
      cancelAnimationFrame(outerRaf);
      cancelAnimationFrame(innerRaf);
      window.clearTimeout(clearStatus);
    };
  }, [guidance]);

  const handleAnalyze = (payload: EmotionPayload) => {
    setIsAnalyzing(true);
    setGuidance(null);
    setStatusMsg(null);
    window.setTimeout(() => {
      setGuidance(buildCbtGuidance(payload));
      setIsAnalyzing(false);
    }, 400);
  };

  const handleReset = () => {
    setGuidance(null);
    setStatusMsg(null);
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-start px-6 pt-10 pb-24 sm:pt-14">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-accent/20 to-transparent pointer-events-none" />

      <div className="w-full max-w-lg relative z-10">
        <header className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
            <LeafIcon className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-2xl font-medium text-foreground mb-2 text-balance">
            今日心情
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto">
            分清「外界客观发生了什么」和「中界里加戏、灾难化的推断」，会更理解自己的情绪，也更容易与它共处。
          </p>
        </header>

        <EmotionForm onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />

        {statusMsg ? (
          <p
            className="mt-4 rounded-xl border border-primary/25 bg-primary/[0.07] px-3 py-2 text-center text-xs text-foreground"
            role="status"
            aria-live="polite"
          >
            {statusMsg}
          </p>
        ) : null}

        {guidance ? (
          <div ref={insightRef} className="scroll-mt-6">
            <CbtInsightPanel guidance={guidance} onReset={handleReset} />
          </div>
        ) : null}

        <footer className="mt-12 text-center space-y-2">
          <p className="text-xs text-muted-foreground/60">
            每一次记录，都是与自己的对话
          </p>
          <p className="text-[11px] text-muted-foreground/50 leading-relaxed max-w-sm mx-auto">
            引导文案由本地规则生成，不能替代持证心理咨询或医疗；若你感到难以承受，请向身边信任的人或专业机构求助。
          </p>
        </footer>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-accent/10 to-transparent pointer-events-none" />
    </main>
  );
}

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}
