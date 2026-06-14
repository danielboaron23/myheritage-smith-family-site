import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { VersionSwitcher } from "@/components/ui/VersionSwitcher";
import { HeroCollage } from "@/components/sections/tribute-v2/TributeCollages";
import { TributeGallery } from "@/components/sections/tribute-v2/TributeGallery";
import { TributeFaq } from "@/components/sections/tribute-v2/TributeFaq";
import { ChevronLeft } from "@/components/icons";
import { asset } from "@/lib/asset";

/**
 * Tribute Reel V2 — independent working copy of /tribute-reel for design
 * iteration. Edit the components in components/sections/tribute-v2/* freely;
 * the original page ("before") stays untouched for comparison.
 */

export const metadata: Metadata = {
  title: "Tribute Reel V2 — MyHeritage",
  description:
    "Turn a loved one's photos into a moving video that celebrates them and brings their memories to life.",
};

// Video-headline glow (Figma hero text-shadow stack).
const HERO_HEADLINE_SHADOW =
  "0px 0px 4.1px rgba(0,0,0,0.39), 0px 0px 8.1px rgba(0,0,0,0.34), 0px 0px 10.8px rgba(0,0,0,0.2), 0px 0px 12.2px rgba(0,0,0,0.06)";

export default function TributeReelV2Page() {
  return (
    <>
      <Header activeNav="Photos" />

      {/* Hero — Figma "MacBook Pro 16' - 525" 6:8017 */}
      <section className="relative w-full">
        {/* Background: aged-paper texture (40%) under a bumblebee03→white
            wash with darken blending — exact layer stack from Figma. */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 overflow-hidden opacity-40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              src={asset("/assets/images/tribute/hero-texture.jpg")}
              className="absolute left-[-128.33%] top-[-139.88%] h-[255.34%] w-[249.38%] max-w-none"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#fffaeb] to-white mix-blend-darken" />
        </div>

        <div className="relative mx-auto max-w-[1152px] px-s4 pt-s5 lg:px-0">
          <Link
            href="/"
            className="inline-flex items-center gap-s1 text-p2 text-fg-60 hover:text-fg-100"
          >
            <ChevronLeft className="text-[14px]" />
            Back to home
          </Link>
        </div>

        <div className="relative mx-auto flex max-w-[1152px] flex-col items-center gap-s7 px-s4 pb-s7 pt-s5 lg:px-0">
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

          {/* Hero video + source-photo collage (exact Figma artwork, 6:8043)
              flanked by the sparkle clusters (6:8060). */}
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              aria-hidden
              src={asset("/assets/images/tribute/star-left.svg")}
              className="absolute left-[-85px] top-[50px] h-[58px] w-[47px]"
              style={{ transform: "rotate(180deg) scaleY(-1)" }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              aria-hidden
              src={asset("/assets/images/tribute/star-right.svg")}
              className="absolute right-[-85px] top-[192px] h-[58px] w-[47px]"
            />
            <div className="flex flex-col items-center gap-[24px]">
              {/* Video player — Higgsfield/Seedance 2.0 cinematic memory,
                  16:9 so it fills the whole player with no side bars. */}
              <div className="relative h-[309px] w-[550px] max-w-full overflow-hidden rounded-r6 bg-black">
                <video
                  src={asset("/assets/images/tribute/hero-video.mp4")}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 size-full object-cover"
                  aria-label="Tribute Reel video of Roberta, animated from her photo"
                />
                <p
                  className="absolute bottom-[16px] left-0 right-0 text-center text-[24px] font-bold leading-[35px] tracking-[0.33px] text-fg-on"
                  style={{ textShadow: HERO_HEADLINE_SHADOW }}
                >
                  Video Headline
                </p>
                <div className="absolute bottom-[16px] right-[16px] flex size-[46px] items-center justify-center rounded-[22px] bg-black/30 text-[16px] font-bold tracking-[0.45px] text-fg-on">
                  AI
                </div>
              </div>
              {/* Source-photo collage — rebuilt in code (Figma 0:19648) with a
                  transparent background so the band texture shows through */}
              <HeroCollage />
            </div>
          </div>
        </div>
      </section>

      <TributeGallery />
      <TributeFaq />

      <Footer />
      <VersionSwitcher active="after" />
    </>
  );
}
