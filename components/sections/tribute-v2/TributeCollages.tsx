/* eslint-disable @next/next/no-img-element */
import { asset } from "@/lib/asset";

/**
 * Tribute Reel gallery collage strips — exact ports of the Figma artwork
 * (nodes 0:19675 / 0:19692 / 0:19709 / 0:19726 / 0:19743). Each strip is a
 * fixed-size canvas of absolutely-positioned, rotated family photos. The
 * source nodes use video fills / broken render bounds and cannot be exported
 * as flat images, so the composition is rebuilt in code from the original
 * photo assets in /assets/images/tribute.
 */

const IMG = "/assets/images/tribute";

/** Polaroid-stack drop shadow used by most photos in the Figma file. */
const STACK_SHADOW =
  "0px 12.111px 7.267px 0px rgba(0,0,0,0.05), 0px 4.844px 4.844px 0px rgba(0,0,0,0.09), 0px 1.211px 2.422px 0px rgba(0,0,0,0.1)";

interface PhotoProps {
  src: string;
  /** Size of the photo box, px. */
  w: number;
  h: number;
  /** Position of the box center inside the strip, px. */
  cx: number;
  cy: number;
  rotate?: number;
  flipY?: boolean;
  shadow?: boolean;
  blend?: "multiply" | "luminosity" | "darken" | "color-burn";
  /** Cropped fill: percentage-based inner <img> geometry from Figma. */
  crop?: { w: string; h: string; left: string; top: string };
  rounded?: number;
}

function Photo({ src, w, h, cx, cy, rotate = 0, flipY, shadow = true, blend, crop, rounded }: PhotoProps) {
  const img = crop ? (
    <img
      alt=""
      src={asset(`${IMG}/${src}`)}
      className="absolute max-w-none"
      style={{ width: crop.w, height: crop.h, left: crop.left, top: crop.top }}
    />
  ) : (
    <img
      alt=""
      src={asset(`${IMG}/${src}`)}
      className="absolute inset-0 size-full max-w-none object-cover object-bottom"
    />
  );

  return (
    <div
      className="absolute flex items-center justify-center"
      style={{ left: cx - w / 2, top: cy - h / 2, width: w, height: h }}
    >
      <div
        className="relative shrink-0 overflow-hidden"
        style={{
          width: w,
          height: h,
          transform: `rotate(${rotate}deg)${flipY ? " scaleY(-1)" : ""}`,
          boxShadow: shadow ? STACK_SHADOW : undefined,
          mixBlendMode: blend,
          borderRadius: rounded,
        }}
      >
        {img}
      </div>
    </div>
  );
}

/** Each strip is 436×114 in layout terms (the photos intentionally overflow). */
function Strip({ children, opacity }: { children: React.ReactNode; opacity?: number }) {
  return (
    <div className="relative h-[114px] w-[436px] shrink-0" style={{ opacity }}>
      {children}
    </div>
  );
}

export function RussCollage() {
  return (
    <Strip>
      <Photo src="edzn7.png" w={166} h={115} cx={307} cy={51} rotate={0.86} crop={{ w: "80.89%", h: "89.9%", left: "9.21%", top: "5.05%" }} />
      <Photo src="grace-55.png" w={120} h={86} cx={307} cy={51} rotate={-0.13} blend="multiply" shadow={false} />
      <Photo src="edzn6.png" w={157} h={109} cx={128} cy={52} />
      <Photo src="grace-2.png" w={115} h={86} cx={127} cy={52} rotate={-0.09} shadow={false} crop={{ w: "100.1%", h: "250.15%", left: "-0.07%", top: "-37.27%" }} />
      <Photo src="edzn8.png" w={107} h={81} cx={218} cy={61} rotate={90} />
      <Photo src="edzn9.png" w={94} h={86} cx={385} cy={66} rotate={-175.75} flipY />
      <Photo src="edzn10.png" w={93} h={89} cx={52} cy={66} rotate={-5.29} />
      <Photo src="vector-4.png" w={88} h={78} cx={53} cy={67} shadow={false} />
      <Photo src="grace-4.png" w={69} h={92} cx={217} cy={60} rotate={-0.39} rounded={2} shadow={false} crop={{ w: "135.56%", h: "102%", left: "-16.91%", top: "-1.26%" }} />
      <Photo src="vector-5.png" w={87} h={80} cx={383} cy={66} shadow={false} />
    </Strip>
  );
}

export function RoiCollage() {
  return (
    <Strip>
      <Photo src="edzn8.png" w={149} h={99} cx={218} cy={46} />
      <Photo src="young-couple-03.png" w={128} h={84} cx={217} cy={46} rounded={4} shadow={false} crop={{ w: "118.97%", h: "240.82%", left: "-1.59%", top: "-44.43%" }} />
      <Photo src="edzn11.png" w={132} h={98} cx={319} cy={57} rotate={3.96} />
      <Photo src="edzn12.png" w={134} h={104} cx={110} cy={57} rotate={-3.93} />
      <Photo src="young-couple-02.png" w={115} h={79} cx={108} cy={57} rotate={-4.51} shadow={false} crop={{ w: "120.58%", h: "233.18%", left: "-0.34%", top: "-8.45%" }} />
      <Photo src="edzn13.png" w={88} h={84} cx={46} cy={49} rotate={175.94} flipY />
      <Photo src="vector-2.png" w={79} h={81} cx={47} cy={49} shadow={false} />
      <Photo src="army-04.png" w={114} h={81} cx={318} cy={57} rotate={3.65} blend="multiply" shadow={false} />
      <Photo src="edzn10.png" w={93} h={89} cx={384} cy={45} rotate={5.59} />
      <Photo src="vector-3.png" w={90} h={81} cx={384} cy={47} shadow={false} />
    </Strip>
  );
}

export function ChananCollage() {
  return (
    <Strip>
      <Photo src="edzn1.png" w={157} h={109} cx={297} cy={57} rotate={6.07} />
      <Photo src="image-5.png" w={114} h={86} cx={296} cy={57} rotate={6.14} shadow={false} />
      <Photo src="edzn14.png" w={166} h={115} cx={133} cy={57} rotate={-1.75} />
      <Photo src="image-3.png" w={117} h={85} cx={133} cy={57} rotate={-2.58} blend="color-burn" shadow={false} />
      <Photo src="edzn15.png" w={94} h={98} cx={218} cy={65} />
      <Photo src="edzn16.png" w={86} h={103} cx={47} cy={58} rotate={-9.96} crop={{ w: "100.17%", h: "100.05%", left: "-0.09%", top: "0%" }} />
      <Photo src="edzn5.png" w={81} h={97} cx={391} cy={59} rotate={7.02} />
      <Photo src="image-2.png" w={71} h={87} cx={47} cy={58} rotate={-10.58} blend="luminosity" shadow={false} />
      <Photo src="vector-6.png" w={77} h={77} cx={218} cy={66} shadow={false} />
      <Photo src="image-6.png" w={72} h={87} cx={390} cy={59} rotate={7.13} blend="luminosity" shadow={false} crop={{ w: "135.05%", h: "171.75%", left: "-34.18%", top: "-0.38%" }} />
    </Strip>
  );
}

export function BettyCollage() {
  return (
    <Strip>
      <Photo src="edzn7.png" w={166} h={115} cx={307} cy={51} rotate={0.86} crop={{ w: "80.89%", h: "89.9%", left: "9.21%", top: "5.05%" }} />
      <Photo src="betty-1924.png" w={119} h={84} cx={308} cy={51} blend="luminosity" shadow={false} />
      <Photo src="edzn6.png" w={157} h={109} cx={128} cy={52} />
      <Photo src="betty-1928.png" w={115} h={86} cx={128} cy={52} shadow={false} />
      <Photo src="edzn17.png" w={107} h={81} cx={218} cy={61} rotate={90} />
      <Photo src="edzn18.png" w={94} h={86} cx={385} cy={66} rotate={-175.75} flipY />
      <Photo src="edzn10.png" w={93} h={89} cx={52} cy={66} rotate={-5.29} />
      <Photo src="vector-7.png" w={89} h={78} cx={53} cy={68} shadow={false} />
      <Photo src="austin-1928.png" w={67} h={90} cx={218} cy={60} rounded={2} blend="luminosity" shadow={false} />
      <Photo src="vector-9.png" w={87} h={80} cx={383} cy={66} shadow={false} />
    </Strip>
  );
}

/**
 * Hero collage — Figma 0:19648 (479.6×128). Same composition as the strip
 * baked into hero.png, but with a transparent background so the hero band's
 * paper texture shows through.
 */
export function HeroCollage() {
  return (
    <div className="relative h-[128px] w-[480px] shrink-0">
      <Photo src="edzn3.png" w={183} h={127} cx={147} cy={62} rotate={-1.75} />
      <Photo src="edith-1922.png" w={127} h={93} cx={147} cy={63} rotate={-1.87} blend="darken" shadow={false} crop={{ w: "104.17%", h: "224.69%", left: "-2.51%", top: "-5.08%" }} />
      <Photo src="edzn1.png" w={173} h={120} cx={326} cy={62} rotate={6.07} />
      <Photo src="image-5-hero.png" w={125} h={95} cx={325} cy={62} rotate={6.14} blend="luminosity" shadow={false} />
      <Photo src="edzn2.png" w={104} h={108} cx={240} cy={71} />
      <Photo src="edzn4.png" w={95} h={113} cx={52} cy={64} rotate={-9.96} />
      <Photo src="edzn5.png" w={89} h={107} cx={430} cy={65} rotate={7.02} />
      <Photo src="photo-screenshot.png" w={77} h={95} cx={51} cy={64} rotate={-10.52} shadow={false} />
      <Photo src="vector-8.png" w={86} h={86} cx={240} cy={72} shadow={false} />
      <Photo src="mom-bicycle.png" w={79} h={96} cx={428} cy={65} rotate={7.37} shadow={false} />
    </div>
  );
}

export function GalCollage() {
  return (
    <Strip opacity={0.9}>
      <Photo src="edzn19.png" w={132} h={98} cx={299} cy={57} rotate={3.96} />
      <Photo src="sibling-wedding-04.png" w={114} h={81} cx={298} cy={57} rotate={3.49} shadow={false} />
      <Photo src="edzn20.png" w={133} h={104} cx={136} cy={58} rotate={-3.93} crop={{ w: "204.65%", h: "195.58%", left: "-100%", top: "-96.12%" }} />
      <Photo src="teenager-02.png" w={117} h={79} cx={134} cy={58} rotate={-5.02} blend="darken" shadow={false} crop={{ w: "100.04%", h: "223.68%", left: "-0.02%", top: "-44.21%" }} />
      <Photo src="edzn5.png" w={81} h={97} cx={218} cy={59} />
      <Photo src="edzn21.png" w={94} h={98} cx={388} cy={48} crop={{ w: "100.17%", h: "115.79%", left: "-0.09%", top: "0%" }} />
      <Photo src="edzn16.png" w={96} h={96} cx={49} cy={51} crop={{ w: "100.17%", h: "100.05%", left: "-0.09%", top: "0%" }} />
      <Photo src="childhood-01.png" w={65} h={91} cx={46} cy={50} shadow={false} crop={{ w: "102.31%", h: "109.89%", left: "-2.29%", top: "6.92%" }} />
      <Photo src="wedding-03.png" w={73} h={88} cx={216} cy={60} blend="multiply" shadow={false} crop={{ w: "196.75%", h: "100.44%", left: "-49.94%", top: "-0.4%" }} />
      <Photo src="party-05.png" w={77} h={78} cx={388} cy={49} blend="multiply" shadow={false} />
    </Strip>
  );
}
