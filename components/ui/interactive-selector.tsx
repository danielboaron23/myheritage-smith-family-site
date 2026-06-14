"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface SelectorOption {
  title: string;
  description: string;
  /** Background image URL (already base-path resolved). */
  image: string;
  icon: ReactNode;
}

interface InteractiveSelectorProps {
  options: SelectorOption[];
  /** Controlled active panel index. */
  activeIndex: number;
  onChange: (index: number) => void;
  className?: string;
}

/**
 * Expanding-panels selector: the active option grows to fill most of the row
 * while the others collapse to slivers. Panels stagger-reveal on mount.
 * Adapted to the project's tokens (rounded-r6, fg-on text, 700ms easing).
 */
export function InteractiveSelector({
  options,
  activeIndex,
  onChange,
  className,
}: InteractiveSelectorProps) {
  const [revealed, setRevealed] = useState<number[]>([]);

  useEffect(() => {
    const timers = options.map((_, i) =>
      setTimeout(() => setRevealed((prev) => [...prev, i]), 180 * i),
    );
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.length]);

  return (
    <div className={cn("flex h-[480px] w-full items-stretch gap-s2 overflow-hidden", className)}>
      {options.map((option, index) => {
        const active = activeIndex === index;
        return (
          <button
            key={option.title}
            type="button"
            onClick={() => onChange(index)}
            aria-pressed={active}
            aria-label={`${option.title} — ${option.description}`}
            className={cn(
              "group relative flex cursor-pointer flex-col justify-end overflow-hidden rounded-r6 border-2 transition-all duration-700 ease-in-out",
              active ? "border-fg-on/90" : "border-fg-on/10 hover:border-fg-on/40",
            )}
            style={{
              backgroundColor: "#18181b",
              backfaceVisibility: "hidden",
              opacity: revealed.includes(index) ? 1 : 0,
              transform: revealed.includes(index) ? "translateX(0)" : "translateX(-60px)",
              boxShadow: active
                ? "0 20px 60px rgba(0,0,0,0.50)"
                : "0 10px 30px rgba(0,0,0,0.30)",
              flex: active ? "6 1 0%" : "1 1 0%",
              zIndex: active ? 10 : 1,
              willChange: "flex-grow, box-shadow",
            }}
          >
            {/* Poster — dimmed + desaturated while collapsed so the open
                panel is unmistakably the active one */}
            <div
              className={cn(
                "absolute inset-0 bg-cover bg-center transition-[filter] duration-700 ease-in-out",
                active
                  ? "brightness-100 saturate-100"
                  : "brightness-[0.45] saturate-[0.6] group-hover:brightness-[0.65]",
              )}
              style={{ backgroundImage: `url('${option.image}')` }}
            />

            {/* Bottom gradient so the label stays readable */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[140px] bg-gradient-to-t from-black/85 to-transparent transition-opacity duration-700"
              style={{ opacity: active ? 1 : 0.35 }}
            />

            {/* Icon badge + title/description; badge centers itself when collapsed */}
            <div
              className={cn(
                "pointer-events-none absolute bottom-s5 left-0 right-0 z-[2] flex h-12 items-center gap-s3 transition-all duration-700",
                active ? "justify-start px-s5" : "justify-center px-0",
              )}
            >
              <div className="flex size-[48px] shrink-0 items-center justify-center rounded-full border-2 border-fg-on/25 bg-black/60 shadow-md backdrop-blur-[10px]">
                {option.icon}
              </div>
              <div
                className={cn("whitespace-pre text-left text-fg-on", !active && "hidden")}
              >
                <div
                  className="text-[24px] font-bold leading-[30px] transition-all duration-700 ease-in-out"
                  style={{
                    opacity: active ? 1 : 0,
                    transform: active ? "translateX(0)" : "translateX(25px)",
                  }}
                >
                  {option.title}
                </div>
                <div
                  className="text-[15px] leading-[22px] text-fg-on/75 transition-all duration-700 ease-in-out"
                  style={{
                    opacity: active ? 1 : 0,
                    transform: active ? "translateX(0)" : "translateX(25px)",
                  }}
                >
                  {option.description}
                </div>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
