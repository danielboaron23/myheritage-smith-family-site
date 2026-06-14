"use client";

import { useState } from "react";
import { FaFilm, FaHeart, FaPhotoVideo, FaStar, FaVideo } from "react-icons/fa";
import { InteractiveSelector, type SelectorOption } from "@/components/ui/interactive-selector";
import { cn } from "@/lib/cn";
import { asset } from "@/lib/asset";
import {
  BettyCollage,
  ChananCollage,
  GalCollage,
  RoiCollage,
  RussCollage,
} from "./TributeCollages";

const ITEMS = [
  { name: "Russ", poster: "poster-russ.png", icon: <FaFilm size={20} className="text-fg-on" />, Collage: RussCollage },
  { name: "Roi", poster: "poster-roi.png", icon: <FaVideo size={20} className="text-fg-on" />, Collage: RoiCollage },
  { name: "Chanan", poster: "poster-chanan.png", icon: <FaPhotoVideo size={20} className="text-fg-on" />, Collage: ChananCollage },
  { name: "Betty", poster: "poster-betty.png", icon: <FaHeart size={20} className="text-fg-on" />, Collage: BettyCollage },
  { name: "Gal", poster: "poster-gal.png", icon: <FaStar size={20} className="text-fg-on" />, Collage: GalCollage },
];

const OPTIONS: SelectorOption[] = ITEMS.map(({ name, poster, icon }) => ({
  title: name,
  description: "Tribute Reel",
  image: asset(`/assets/images/tribute/${poster}`),
  icon,
}));

/**
 * Gallery — dark full-bleed band with an expanding-panels selector: the
 * active tribute grows to fill the row, the rest collapse to slivers.
 * The active tribute's source-photo collage crossfades in below.
 */
export function TributeGallery() {
  const [index, setIndex] = useState(2);

  return (
    <section id="gallery" className="w-full overflow-hidden bg-fg-80 py-s7">
      <h2 className="text-center text-[48px] font-bold leading-[52px] text-fg-on">
        Gallery
      </h2>

      <div className="mx-auto mt-s10 w-full max-w-[1200px] px-s4 lg:px-0">
        <InteractiveSelector options={OPTIONS} activeIndex={index} onChange={setIndex} />
      </div>

      {/* Source photos of the selected tribute */}
      <div className="relative mx-auto mt-s8 h-[114px] w-[436px] max-w-full">
        {ITEMS.map(({ name, Collage }, i) => (
          <div
            key={name}
            aria-hidden={i !== index}
            className={cn(
              "absolute inset-0 flex items-center justify-center transition-opacity duration-500",
              i === index ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <Collage />
          </div>
        ))}
      </div>
    </section>
  );
}
