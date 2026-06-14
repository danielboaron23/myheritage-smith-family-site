import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AppImage as Image } from "@/components/ui/AppImage";
import { VersionSwitcher } from "@/components/ui/VersionSwitcher";
import { TributeGallery } from "@/components/sections/tribute/TributeGallery";
import { TributeFaq } from "@/components/sections/tribute/TributeFaq";
import { ChevronLeft } from "@/components/icons";

export const metadata: Metadata = {
  title: "Tribute Reel — MyHeritage",
  description:
    "Turn a loved one's photos into a moving video that celebrates them and brings their memories to life.",
};

// Hero band — bumblebee03 wash fading into white (Figma 0:19633).
const BAND_GRADIENT = "linear-gradient(180deg, #fffaeb 0%, #ffffff 100%)";

export default function TributeReelPage() {
  return (
    <>
      <Header activeNav="Photos" />

      {/* Hero — Figma "Landing page - V4.2" 0:19631 */}
      <section className="w-full" style={{ backgroundImage: BAND_GRADIENT }}>
        <div className="mx-auto max-w-[1152px] px-s4 pt-s5 lg:px-0">
          <Link
            href="/"
            className="inline-flex items-center gap-s1 text-p2 text-fg-60 hover:text-fg-100"
          >
            <ChevronLeft className="text-[14px]" />
            Back to home
          </Link>
        </div>

        <div className="mx-auto flex max-w-[1152px] flex-col items-center gap-s7 px-s4 pb-s7 pt-s5 lg:px-0">
          <div className="flex flex-col items-center gap-s5 text-center">
            <h1 className="text-[40px] font-bold leading-[44px] text-fg-100">Tribute Reel</h1>
            <p className="max-w-[716px] text-[22px] leading-[28px] tracking-[0.3px] text-fg-80">
              Turn a loved one’s photos into a moving video that celebrates them
              and brings their memories to life.
            </p>
            <Link
              href="/tribute-reel/create"
              className="inline-flex items-center rounded-pill bg-primary px-s6 py-s2 text-[18px] leading-[24px] tracking-[0.3px] text-primary-on transition-colors duration-[180ms] hover:bg-primary-hover"
            >
              Create Tribute Reel
            </Link>
          </div>

          {/* Hero video + source-photo collage (exact Figma artwork, 0:19642) */}
          <Image
            src="/assets/images/tribute/hero.png"
            alt="Tribute Reel video preview with the family photos it was created from"
            width={551}
            height={494}
            priority
            className="h-auto w-[551px] max-w-full"
          />
        </div>
      </section>

      <TributeGallery />
      <TributeFaq />

      <Footer />
      {/* Floating dev-only toggle; the page design itself is unchanged. */}
      <VersionSwitcher active="before" />
    </>
  );
}
