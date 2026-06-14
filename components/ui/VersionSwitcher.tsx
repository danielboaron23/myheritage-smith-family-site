import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * Floating Before/After switcher for design iterations. "Before" is the
 * original page, "After" is the working copy being iterated on.
 */
export function VersionSwitcher({ active }: { active: "before" | "after" }) {
  const pill = "rounded-pill px-s4 py-s1 text-p2 transition-colors";
  return (
    <div className="fixed bottom-s5 right-s5 z-50 flex items-center gap-s1 rounded-pill border border-border bg-surface p-s1 shadow-depth-03">
      <Link
        href="/tribute-reel"
        className={cn(
          pill,
          active === "before"
            ? "bg-fg-80 text-fg-on"
            : "text-fg-60 hover:bg-rowhover hover:text-fg-100",
        )}
      >
        Before
      </Link>
      <Link
        href="/tribute-reel-v2"
        className={cn(
          pill,
          active === "after"
            ? "bg-primary text-primary-on"
            : "text-fg-60 hover:bg-rowhover hover:text-fg-100",
        )}
      >
        After
      </Link>
    </div>
  );
}
