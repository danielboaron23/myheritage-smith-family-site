"use client";

import { useState } from "react";

interface FaqItem {
  q: string;
  a: string[];
}

// Questions verbatim from the Figma page (0:19765). Only the first answer is
// spelled out in the design; the rest get short prototype copy.
const FAQ: FaqItem[] = [
  {
    q: "MyHeritage In Color™ looks like magic. How does it work?",
    a: [
      "The technologies for automatically colorizing photos and for restoring the colors in faded photos were licensed exclusively by MyHeritage from DeOldify, created by deep learning experts Jason Antic and Dana Kelley.",
      "Jason and Dana developed and enhanced the colorization model over a period of two years, and it is still being perfected constantly. They invented an original approach of colorizing black and white photos automatically using machine learning algorithms that have exceptional attention to small details — the devil is in the details and their model nails them perfectly. The model was trained using millions of real photos and has developed an understanding of our world and its colors. The results are breathtaking indeed.",
      "Jason and Dana then developed color restoration technology that accurately restores the colors in faded color photos. This is ideal for reviving photos that were taken in color in the 1950’s through the 1990’s, printed and stored in albums, and then faded over the years. In contrast to colorization, which uses artificial intelligence to give its best guess as to the colors in the photos, this technology restores the authentic colors of the photo and sharpens the photos in the process.",
    ],
  },
  {
    q: "Is this really the best technology in the world for colorizing black and white photos?",
    a: ["We believe so. The underlying models are constantly refined and benchmarked, and the results speak for themselves."],
  },
  {
    q: "Are some photos on MyHeritage colorized or restored manually by humans?",
    a: ["No. All colorization and color restoration on MyHeritage is fully automatic."],
  },
  {
    q: "How does MyHeritage decide if my photo should be colorized or have its colors restored?",
    a: ["MyHeritage automatically detects whether a photo is black and white or a faded color photo, and applies the appropriate technology."],
  },
  {
    q: "Are the colors authentic?",
    a: ["Colorized photos are a simulation of what the photo may have looked like in color. Color restoration, on the other hand, recovers the authentic colors that faded over time."],
  },
  {
    q: "How long does it take to colorize or restore the colors in a photo?",
    a: ["Just a few seconds per photo."],
  },
  {
    q: "When I use MyHeritage In Color™, do the new photos replace my original photos?",
    a: ["No. The original photo is always preserved, and the new version is saved alongside it."],
  },
  {
    q: "I already have many photos on MyHeritage. Can I use MyHeritage In Color™ on them?",
    a: ["Yes. You can apply it to any photo already in your family site."],
  },
  {
    q: "I previously colorized a photo that was originally taken in color. Can I restore its colors?",
    a: ["Yes. Simply choose the color restoration option for that photo."],
  },
  {
    q: "Can I also use MyHeritage In Color™ on old photos that have sepia or yellowish colors?",
    a: ["Yes. Sepia and yellowed photos are treated as black and white photos and can be colorized."],
  },
  {
    q: "My old family photos are in physical albums. How can I scan them in order to use MyHeritage In Color™?",
    a: ["Use the free MyHeritage mobile app to scan photos directly from your albums."],
  },
  {
    q: "How much does it cost to use MyHeritage In Color™?",
    a: ["Several photos can be processed for free. Unlimited use requires a Complete subscription."],
  },
  {
    q: "I noticed that sometimes a colorized photo may have small areas where the colors seem off or inconsistent. What is causing this?",
    a: ["The model occasionally has lower confidence in some regions of a photo, which may result in muted or inconsistent colors there."],
  },
  {
    q: "Why doesn’t my colorized or color-restored photo appear in My Photos?",
    a: ["The new version is attached to the original photo. Open the original photo to view it."],
  },
  {
    q: "Why do the colorized photos have a palette icon in the bottom left corner?",
    a: ["The palette icon distinguishes colorized photos from photos that were originally taken in color, to preserve historical accuracy."],
  },
  {
    q: "Can I colorize old family videos in my possession such as those taken with 8 mm films?",
    a: ["Not at the moment — currently only photos are supported."],
  },
];

function MarkIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
      className="shrink-0"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      {!open && <line x1="12" y1="5" x2="12" y2="19" />}
    </svg>
  );
}

/** FAQ — Figma 0:19765. Single-open accordion; first question open by default. */
export function TributeFaq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="w-full bg-surface">
      <div className="mx-auto max-w-[1140px] px-s4 py-s10 lg:px-0">
        <h2 className="py-[10px] text-[48px] font-bold leading-[52px] text-fg-100">FAQ</h2>

        <div className="flex flex-col">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="pb-[10px] pt-[25px]">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center gap-[10px] text-left text-fg-60 hover:text-fg-80"
                >
                  <MarkIcon open={isOpen} />
                  <span className="text-[22px] font-medium leading-[28px]">{item.q}</span>
                </button>
                {isOpen && (
                  <div className="mt-s5 flex flex-col gap-[27px] pl-[34px]">
                    {item.a.map((p) => (
                      <p key={p.slice(0, 40)} className="text-[18px] leading-[27px] text-fg-60">
                        {p}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
