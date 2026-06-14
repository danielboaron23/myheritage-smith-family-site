import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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

/**
 * FAQ — shadcn accordion adapted to the page: each question is its own
 * rounded card with air between them, rotating orange chevrons, smooth
 * open/close, first question open.
 */
export function TributeFaq() {
  return (
    <section className="w-full bg-surface">
      <div className="mx-auto w-full max-w-[896px] space-y-10 px-s4 py-s13">
        <div className="space-y-3 text-center">
          <h2 className="text-[44px] font-bold leading-[52px] text-fg-100">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto max-w-2xl text-[18px] leading-[28px] text-fg-60">
            Here are some common questions about Tribute Reel and MyHeritage In
            Color™. If you don’t find the answer you’re looking for, feel free
            to reach out.
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          className="w-full space-y-4"
        >
          {FAQ.map((item, i) => (
            <AccordionItem
              value={`item-${i}`}
              key={item.q}
              className="rounded-r6 border border-border bg-surface px-s5 shadow-depth-02 transition-shadow data-[state=open]:shadow-depth-03"
            >
              <AccordionTrigger className="gap-s4 py-s5 text-[18px] leading-[26px] text-fg-80 hover:text-fg-100">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="space-y-4 pb-s5 pr-s7">
                {item.a.map((p) => (
                  <p key={p.slice(0, 40)} className="text-[16px] leading-[26px] text-fg-60">
                    {p}
                  </p>
                ))}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <p className="text-center text-[16px] text-fg-60">
          Can’t find what you’re looking for? Contact our{" "}
          <a href="#" className="text-link hover:underline">
            customer support team
          </a>
        </p>
      </div>
    </section>
  );
}
