"use client";

import Link from "next/link";

import FrameSequence, { type Chapter } from "@/components/FrameSequence";
import { DiamondRule } from "@/components/Logo";

/**
 * The opening film.
 *
 * Five chapters keyed to points in the push-in. The dwell remap inside
 * FrameSequence slows the camera at each centre, so the copy has room to be
 * read without the visitor having to stop scrolling.
 *
 * The footage travels from earrings to necklace to bracelet to ring and then
 * draws back to a full portrait. Its backdrop is a pale taupe in some frames,
 * a deep burgundy dress in others and bare skin in the rest, so type set
 * straight onto the picture cannot hold contrast all the way through (measured:
 * wine type passed 4.5:1 on barely 1-60% of the copy area depending on the
 * chapter). The copy therefore sits on a plum glass pane — see `glass-copy` in
 * globals.css — which keeps ivory type above 6:1 on every frame while the
 * picture still glows through it. The pane sits in the right-hand column,
 * clear of the jewellery, which is framed near the centre.
 */

const CHAPTERS: Chapter[] = [
  {
    center: 0.04,
    label: "Bangkok · 1993",
    heading: "Everyday Luxury.\nTimeless Brilliance.",
    body: "Fine natural diamond jewellery, handcrafted since 1993.",
  },
  {
    center: 0.3,
    label: "The House Standard",
    heading: "Natural stones.\nNothing below VS.",
    body: "Every piece is set in 18-karat gold with natural diamonds of G colour or higher and VS clarity or above. Never laboratory-grown, and no second tier.",
  },
  {
    center: 0.56,
    label: "The Speciality",
    heading: "The illusion\nsetting.",
    body: "A mirror-finished plate, cut by hand, that carries the spread of a far larger solitaire. It is the work this house has been known for since the beginning.",
  },
  {
    center: 0.8,
    label: "Made For You",
    heading: "Adjusted to\nyour hand.",
    body: "Sizing, metal, silhouette, stone. Every piece leaves the atelier made to one person's specification.",
  },
  {
    center: 0.97,
    label: "The Collections",
    heading: "Begin here.",
    body: "Rings, earrings, necklaces, bracelets and gifting.",
  },
];

export default function HomeHero({ poster, frameCount }: { poster?: string; frameCount: number }) {
  return (
    <FrameSequence
      frameCount={frameCount}
      chapters={CHAPTERS}
      poster={poster}
      scrollHeightVh={720}
      navTone="light"
    >
      {({ progress, index, chapter }) => (
        <>
          {/* A soft shade behind the site header so its ivory type holds on the
              palest frames. Only the top band, and faint — the picture below
              it is untouched. */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-32 bg-gradient-to-b from-ink/45 to-transparent" />

          {/* Copy column. Keyed on the chapter so React remounts it and the
              entry animation replays on every change. */}
          <div className="pointer-events-none absolute inset-0 z-40 flex items-end pb-16 md:items-center md:pb-0">
            <div className="shell flex w-full md:justify-end">
              <div
                key={index}
                className="glass-copy drift-in w-full max-w-[31rem] px-5 py-6 text-ivory md:px-9 md:py-10"
              >
                <p className="hero-label mb-4 text-gold md:mb-5">{chapter.label}</p>

                <h1 className="hero-heading whitespace-pre-line text-ivory">{chapter.heading}</h1>

                <p className="hero-body mt-5 text-ivory/90 md:mt-6">{chapter.body}</p>

                {index === CHAPTERS.length - 1 && (
                  <div className="pointer-events-auto mt-8 flex flex-wrap gap-4">
                    <Link href="/collections" className="btn-gold">
                      View the collections
                    </Link>
                    <Link href="/custom" className="btn-outline text-ivory">
                      Commission a piece
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Chapter rail, held in a glass capsule so it reads as a control
              floating over the film rather than marks burned into it. */}
          <div className="glass-light glass-r pointer-events-none absolute left-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-4 px-5 py-6 lg:flex xl:left-10">
            {CHAPTERS.map((item, i) => (
              <div key={item.label} className="flex items-center gap-3">
                <span
                  className={`block h-px transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    i === index ? "w-10 bg-plum" : "w-4 bg-plum/45"
                  }`}
                />
                <span
                  className={`label whitespace-nowrap transition-all duration-700 ${
                    i === index ? "font-semibold text-plum" : "text-plum/75"
                  }`}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Progress hairline */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-px bg-ivory/25">
            <div
              className="h-full origin-left bg-gold"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>

          {/* Scroll invitation, fading out as soon as the visitor moves. */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-8 z-40 flex justify-center transition-opacity duration-700"
            style={{ opacity: progress < 0.03 ? 1 : 0 }}
          >
            <span className="glass-light flex items-center gap-3 rounded-full px-5 py-2.5">
              <DiamondRule className="h-3 w-16 text-plum/80" />
              <span className="label text-plum">Scroll</span>
            </span>
          </div>
        </>
      )}
    </FrameSequence>
  );
}
