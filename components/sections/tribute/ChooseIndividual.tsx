"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { ChevronLeft, ChevronRight, CloseIcon, ImageIcon } from "@/components/icons";

/**
 * "Choose individual" step — Figma "Choose individual - MH users 03" (0:19873).
 * Pick whose Tribute Reel to create: a suggested-people carousel + a free-text
 * name field. Rebuilt in code against the MH design tokens (app/globals.css).
 */

interface Person {
  id: string;
  name: string;
  relation: string;
  years: string;
  photos: number;
  img: string;
}

const PEOPLE: Person[] = [
  {
    id: "yerik",
    name: "Yerik Mueller",
    relation: "Cousin",
    years: "1955 - 2025",
    photos: 3,
    img: "/assets/images/tribute/choose/yerik.png",
  },
  {
    id: "elowen",
    name: "Elowen Silas",
    relation: "Grandfather",
    years: "1955 - 2025",
    photos: 3,
    img: "/assets/images/tribute/choose/elowen.png",
  },
  {
    id: "eleanor",
    name: "Eleanor Vance",
    relation: "Cousin",
    years: "1955 - 2025",
    photos: 3,
    img: "/assets/images/tribute/choose/eleanor.png",
  },
  {
    id: "hazel",
    name: "Hazel Skye",
    relation: "Great Aunt",
    years: "1955 - 2025",
    photos: 3,
    img: "/assets/images/tribute/choose/hazel.png",
  },
];

// Hero band — bumblebee03 wash fading into white (matches the page gradient).
const BAND_GRADIENT = "linear-gradient(180deg, #fffaeb 0%, #ffffff 100%)";

export function ChooseIndividual() {
  const [selected, setSelected] = useState<string | null>(null);
  const [name, setName] = useState("Abraham Aron");
  const scroller = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) =>
    scroller.current?.scrollBy({ left: dir * 228, behavior: "smooth" });

  return (
    <section
      className="min-h-[calc(100vh-110px)] w-full"
      style={{ backgroundImage: BAND_GRADIENT }}
    >
      <div className="mx-auto flex max-w-[932px] flex-col gap-s9 px-s4 pb-s12 pt-s5 lg:px-0">
        {/* Heading block ----------------------------------------------------- */}
        <div className="flex flex-col gap-s5">
          <Link
            href="/tribute-reel"
            className="inline-flex items-center gap-s1 self-start py-[2px] text-t8 text-fg-80 hover:text-fg-100"
          >
            <ChevronLeft className="text-[12px]" />
            Back
          </Link>

          <div className="flex flex-col gap-s5">
            <h1 className="text-[40px] font-bold leading-[44px] text-fg-100">
              Tribute Reel
            </h1>
            <p className="text-t6 text-fg-100">
              Whose Tribute Reel would you like to create?
            </p>
          </div>
        </div>

        {/* Suggested + name -------------------------------------------------- */}
        <div className="flex flex-col gap-s9">
          {/* SUGGESTED FOR YOU carousel ------------------------------------- */}
          <div className="flex flex-col gap-s4">
            <p className="text-caps1 uppercase text-fg-60">Suggested for you</p>

            <div className="relative">
              <div
                ref={scroller}
                className="no-scrollbar flex snap-x gap-s4 overflow-x-auto scroll-smooth pb-s2"
              >
                {PEOPLE.map((p) => {
                  const isSelected = selected === p.id;
                  return (
                    <article
                      key={p.id}
                      className="flex w-[212px] shrink-0 snap-start flex-col gap-s4 rounded-r5 bg-white p-s4 drop-shadow-[0px_10px_10px_rgba(0,0,0,0.05)]"
                    >
                      <button
                        type="button"
                        onClick={() => setSelected(isSelected ? null : p.id)}
                        aria-pressed={isSelected}
                        className="group relative flex size-[180px] flex-col items-start justify-between overflow-hidden p-s2 text-left"
                      >
                        <img
                          src={asset(p.img)}
                          alt={`${p.name}`}
                          className="absolute inset-0 size-full object-cover"
                        />
                        {/* Selection checkbox — visible when hovered or chosen */}
                        <span
                          className={`relative z-10 flex size-[22px] items-center justify-center rounded-full border-2 transition-opacity ${
                            isSelected
                              ? "border-white bg-primary opacity-100"
                              : "border-white bg-black/20 opacity-0 group-hover:opacity-100"
                          }`}
                          aria-hidden
                        >
                          {isSelected && (
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                              <path
                                d="M5 12l4.5 4.5L19 7"
                                stroke="#fff"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </span>
                        {/* Photo-count badge */}
                        <span className="relative z-10 inline-flex items-center gap-s2 rounded-r4 bg-black/80 px-s2 py-s1">
                          <ImageIcon className="size-5 text-white" />
                          <span className="text-caps3 uppercase text-white">
                            {p.photos} photos
                          </span>
                        </span>
                      </button>

                      <div className="flex w-[162px] flex-col gap-s1">
                        <p className="text-t7 font-bold text-fg-100">{p.name}</p>
                        <p className="text-p3 text-fg-60">
                          {p.relation}
                          <br />
                          {p.years}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Right fade — mirrors the Figma gradient mask */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 right-0 w-[81px] bg-gradient-to-r from-transparent to-[#fffaf0]"
              />

              {/* Prev / next — white round buttons centered on the photo row */}
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                aria-label="Scroll to previous suggestions"
                className="absolute left-0 top-[106px] flex size-[56px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-fg-80 shadow-depth-04 transition-transform hover:scale-105"
              >
                <ChevronLeft className="text-[20px]" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                aria-label="Scroll to more suggestions"
                className="absolute right-0 top-[106px] flex size-[56px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-fg-80 shadow-depth-06 transition-transform hover:scale-105"
              >
                <ChevronRight className="text-[20px]" />
              </button>
            </div>
          </div>

          {/* OR ENTER ANY NAME --------------------------------------------- */}
          <div className="flex flex-col gap-s4">
            <p className="text-caps1 uppercase text-fg-60">or enter any name</p>

            <div className="flex flex-wrap items-center gap-s6">
              {/* Name field with avatar + clear */}
              <div className="relative h-[50px] w-[528px] max-w-full rounded-[4px] border border-border-strong bg-white">
                <img
                  src={asset("/assets/images/tribute/choose/abraham.png")}
                  alt=""
                  className="absolute left-[12px] top-1/2 size-[32px] -translate-y-1/2 rounded-full object-cover"
                />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter a name"
                  aria-label="Enter any name"
                  className="absolute inset-y-0 left-[56px] right-[44px] bg-transparent text-t8 font-medium text-fg-80 outline-none placeholder:text-fg-40"
                />
                {name && (
                  <button
                    type="button"
                    onClick={() => setName("")}
                    aria-label="Clear name"
                    className="absolute right-[16px] top-1/2 flex size-[20px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-grey-200 text-fg-60 hover:bg-grey-300"
                  >
                    <CloseIcon className="size-3" />
                  </button>
                )}
              </div>

              {/* Get started */}
              <button
                type="button"
                className="inline-flex items-center rounded-pill bg-primary px-s6 py-s2 text-t7 text-primary-on transition-colors duration-[180ms] hover:bg-primary-hover"
              >
                Get started
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
