"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Loader2 } from "lucide-react";
import type { EmotionPayload } from "@/lib/cbt-guidance";

interface EmotionFormProps {
  onAnalyze: (payload: EmotionPayload) => void;
  isAnalyzing: boolean;
}

export function EmotionForm({ onAnalyze, isAnalyzing }: EmotionFormProps) {
  const [event, setEvent] = useState("");
  const [body, setBody] = useState("");
  const [thought, setThought] = useState("");

  const isFormValid = event.trim() || body.trim() || thought.trim();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      const payload: EmotionPayload = {
        event: event.trim(),
        body: body.trim(),
        thought: thought.trim(),
      };
      onAnalyze(payload);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <InputSection
        label="今天发生了什么"
        sublabel="尽量只写可观察的事实：谁、何时、何地、说了什么、做了什么"
        placeholder="例如：今天开会时，领导批评了我的方案..."
        value={event}
        onChange={setEvent}
        icon={<SunIcon />}
      />

      <InputSection
        label="你的身体有什么感觉"
        sublabel="命名感受即可，不必解释对错"
        placeholder="例如：胸口有点闷，肩膀紧绷..."
        value={body}
        onChange={setBody}
        icon={<HeartIcon />}
      />

      <InputSection
        label="你的脑海里闪过了什么想法"
        sublabel="这里多是中界的「推断/读心/预言」：先写下来，再和外界事实对照"
        placeholder="例如：我觉得自己不够好，总是做不好事情..."
        value={thought}
        onChange={setThought}
        icon={<CloudIcon />}
      />

      <button
        type="submit"
        disabled={!isFormValid || isAnalyzing}
        className="w-full mt-8 py-4 px-6 rounded-2xl bg-primary text-primary-foreground font-medium text-base
                   transition-all duration-300 ease-out
                   hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20
                   active:scale-[0.98]
                   disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none disabled:hover:bg-primary
                   flex items-center justify-center gap-2"
      >
        {isAnalyzing ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>正在整理思绪…</span>
          </>
        ) : (
          <span>生成心理引导</span>
        )}
      </button>
    </form>
  );
}

interface InputSectionProps {
  label: string;
  sublabel: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  icon: ReactNode;
}

function InputSection({
  label,
  sublabel,
  placeholder,
  value,
  onChange,
  icon,
}: InputSectionProps) {
  return (
    <div className="group">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-primary/70 transition-colors group-focus-within:text-primary">
          {icon}
        </span>
        <div>
          <label className="text-sm font-medium text-foreground block">
            {label}
          </label>
          <span className="text-xs text-muted-foreground">{sublabel}</span>
        </div>
      </div>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="w-full px-4 py-3 rounded-xl bg-card border border-border
                   text-foreground placeholder:text-muted-foreground/50
                   text-sm leading-relaxed resize-none
                   transition-all duration-200 ease-out
                   focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50
                   hover:border-primary/30"
      />
    </div>
  );
}

function SunIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
    >
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </svg>
  );
}
