"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "@/components/icons";
import { asset } from "@/lib/asset";
import {
  BettyCollage,
  ChananCollage,
  GalCollage,
  RoiCollage,
  RussCollage,
} from "./TributeCollages";

/** Layered glow behind the video headline (Figma text-shadow stack). */
const HEADLINE_SHADOW =
  "0px 0px 3.7px rgba(0,0,0,0.39), 0px 0px 7.4px rgba(0,0,0,0.34), 0px 0px 9.9px rgba(0,0,0,0.2), 0px 0px 11.1px rgba(0,0,0,0.06)";

const ITEMS = [
  { name: "Russ", poster: "poster-russ.png", Collage: RussCollage },
  { name: "Roi", poster: "poster-roi.png", Collage: RoiCollage },
  { name: "Chanan", poster: "poster-chanan.png", Collage: ChananCollage },
  { name: "Betty", poster: "poster-betty.png", Collage: BettyCollage },
  { name: "Gal", poster: "poster-gal.png", Collage: GalCollage },
];

/**
 * Gallery — Figma 0:19666. Dark band with one tribute video per slide
 * (poster frame + the source-photo collage strip), prev/next arrows and dots.
 */
export function TributeGallery() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i + ITEMS.length - 1) % ITEMS.length);
  const next = () => setIndex((i) => (i + 1) % ITEMS.length);

  return (
    <section id="gallery" className="w-full bg-fg-80 py-s7">
      <h2 className="text-center text-[48px] font-bold leading-[52px] text-fg-on">
        Gallery
      </h2>

      <div className="relative mx-auto mt-s10 w-full max-w-[956px]">
        {/* Slider viewport — one tribute per slide */}
        <div className="mx-auto w-full max-w-[500px] overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {ITEMS.map(({ name, poster, Collage }) => (
              <div key={name} className="flex w-full shrink-0 flex-col items-center gap-s6">
                <div className="relative h-[281px] w-full overflow-hidden rounded-r6 bg-black">
                  <img
                    alt={`${name}'s Tribute Reel`}
                    src={asset(`/assets/images/tribute/${poster}`)}
                    className="absolute inset-0 size-full object-cover"
                  />
                  <p
                    className="absolute bottom-s3 left-0 right-0 text-center text-[22px] font-bold leading-[32px] tracking-[0.3px] text-fg-on"
                    style={{ textShadow: HEADLINE_SHADOW }}
                  >
                    Video Headline
                  </p>
                  <div className="absolute bottom-s4 right-s4 flex size-[42px] items-center justify-center rounded-[20px] bg-black/30 text-[15px] font-bold tracking-[0.4px] text-fg-on">
                    AI
                  </div>
                </div>
                <div className="flex h-[114px] items-center justify-center">
                  <Collage />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Prev / next — white round buttons, centered on the video */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous tribute"
          className="absolute left-0 top-[112px] flex size-[56px] cursor-pointer items-center justify-center rounded-full bg-surface text-fg-80 shadow-depth-02 transition-transform hover:scale-105"
        >
          <ChevronLeft className="text-[20px]" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next tribute"
          className="absolute right-0 top-[112px] flex size-[56px] cursor-pointer items-center justify-center rounded-full bg-surface text-fg-80 shadow-depth-02 transition-transform hover:scale-105"
        >
          <ChevronRight className="text-[20px]" />
        </button>
      </div>

      {/* Dots */}
      <div className="mt-s10 flex items-center justify-center gap-s2">
        {ITEMS.map(({ name }, i) => (
          <button
            key={name}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to tribute ${i + 1}`}
            className={
              i === index
                ? "h-[10px] w-[22px] cursor-pointer rounded-full bg-fg-on transition-all"
                : "size-[10px] cursor-pointer rounded-full bg-fg-on/40 transition-all hover:bg-fg-on/60"
            }
          />
        ))}
      </div>
    </section>
  );
}
