"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createCrestRenderer } from "@/components/culture/crestRenderer";
import { optimisedSrcSet, optimisedUrl } from "@/lib/imageUrl";

// The Culture page's photo gallery: a pinned stage where the photos rise in slanted columns and,
// as they pass over a hidden arch, lift towards you and bend like sheets of paper, catching the
// light and casting a softer shadow the higher they lift (crestRenderer.js, WebGL). Scrolling
// glides with a little inertia, and the arch swells while you scroll fast.
//
//   Columns  3 on wide screens, 2 on tablets, 1 on phones (photos fill most of the width).
//   Section  as tall as the stream needs: the stage stays pinned while every photo rises through
//            it, then the page carries on.
//
// Loading, so the page stays quick with many albums:
//   - An album shows light placeholders (the photos' shapes, nothing downloaded) until it comes
//     within about a screen of view. Then, where the stage can run (WebGL, no reduced motion), its
//     stage starts and loads its photos at the size they are drawn; elsewhere it shows a plain grid
//     of lazily loaded, responsive <img>s (also the no-JS view).
//   - While the stage is live, screen readers get the photos as a list of described images, which
//     downloads nothing.
// Images go through the Next.js image optimiser (lib/imageUrl.js); if that fails for a photo, its
// original file is used.
//
// title (optional): the album's heading. While the stage is live it stays pinned at the top of
// the screen as the album's photos rise; otherwise it sits above the photos. The Culture page
// renders one gallery per album (app/culture/page.js).
const BACKGROUND = "#e9ecf1";
const GRID_SIZES = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

// Whether this device can run the stage: WebGL and no reduced-motion preference (checked once)
let stageSupport;
function canUseStage() {
  if (stageSupport !== undefined) return stageSupport;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl");
    stageSupport = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    stageSupport = false;
  }
  return stageSupport;
}

const aspectOf = (photo) => (photo.width > 0 && photo.height > 0 ? `${photo.width} / ${photo.height}` : "4 / 5");

// If the optimiser can't serve a photo, show the original instead
const showOriginal = (e, src) => {
  const img = e.currentTarget;
  if (img.dataset.original) return;
  img.dataset.original = "1";
  img.removeAttribute("srcset");
  img.src = src;
};

function GridImage({ photo, withFallback = true }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- responsive optimiser URLs built here (lib/imageUrl.js)
    <img
      src={optimisedUrl(photo.src, 828)}
      srcSet={optimisedSrcSet(photo.src)}
      sizes={GRID_SIZES}
      width={photo.width || undefined}
      height={photo.height || undefined}
      alt={photo.title}
      loading="lazy"
      decoding="async"
      onError={withFallback ? (e) => showOriginal(e, photo.src) : undefined}
      className="h-auto w-full rounded-[2%] shadow-[0_18px_40px_-18px_rgba(15,23,42,0.35)]"
    />
  );
}

export default function CultureGallery({ photos, title }) {
  const headingId = useId();
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  // "pending": placeholders until the stage starts; "live": the stage; "grid": the plain grid
  const [mode, setMode] = useState("pending");

  useEffect(() => {
    if (!photos.length) return;

    let renderer = null;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onReduced = () => {
      if (!reduced.matches) return;
      renderer?.destroy();
      renderer = null;
      setMode("grid");
    };
    reduced.addEventListener("change", onReduced);

    // Once the album is within about a screen of view: start the stage, or show the plain grid
    // where the stage can't run
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || renderer) return;
        io.disconnect();
        if (!canUseStage()) {
          setMode("grid");
          return;
        }
        renderer = createCrestRenderer({
          canvas: canvasRef.current,
          track: trackRef.current,
          stage: stageRef.current,
          photos,
          background: BACKGROUND,
        });
        setMode(renderer ? "live" : "grid");
      },
      { rootMargin: "100% 0px 100% 0px" }
    );
    io.observe(trackRef.current);

    return () => {
      io.disconnect();
      reduced.removeEventListener("change", onReduced);
      renderer?.destroy();
    };
  }, [photos]);

  if (!photos.length) {
    return (
      <section className="grid min-h-[70svh] place-items-center px-4 pt-28 pb-16" style={{ background: BACKGROUND }}>
        <p className="text-center text-[15px] text-[#5b6472]">Photos from life at Techzarinfo are coming soon.</p>
      </section>
    );
  }

  const live = mode === "live";
  const count = `${photos.length} ${photos.length === 1 ? "photo" : "photos"}`;
  const heading = title && (
    <h2 id={headingId} className="text-[26px] font-semibold leading-tight tracking-tight text-[#002461] sm:text-[32px] lg:text-[36px]">
      {title}
      <span className="mt-1 block text-[13px] font-medium tracking-normal text-[#5b6472] sm:text-[14px]">{count}</span>
    </h2>
  );
  const gridClass = `mx-auto max-w-[1200px] columns-1 gap-6 px-6 pb-20 sm:columns-2 sm:px-8 lg:columns-3 lg:gap-8 ${title ? "pt-8" : "pt-28 lg:pt-36"}`;

  return (
    <section
      ref={trackRef}
      aria-label={title ? undefined : "Photos from life at Techzarinfo"}
      aria-labelledby={title ? headingId : undefined}
      data-guide="culturePhotos"
      className="relative"
      style={{ background: BACKGROUND }}
    >
      {/* The WebGL stage, pinned while the photos rise through it, with the album title pinned on top */}
      <div ref={stageRef} className={live ? "sticky top-0 h-svh overflow-hidden" : "hidden"}>
        <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
        {live && heading && (
          <div
            className="pointer-events-none absolute inset-x-0 top-0 px-6 pt-[96px] pb-10 text-center sm:pt-[112px]"
            style={{ background: `linear-gradient(180deg, ${BACKGROUND} 55%, rgb(233 236 241 / 0))` }}
          >
            {heading}
          </div>
        )}
      </div>

      {/* Without the stage, the album title sits above its photos */}
      {!live && heading && <div className="px-6 pt-24 pb-2 text-center sm:pt-28">{heading}</div>}

      {live && (
        // The photos for screen readers while the stage shows them (nothing to download)
        <ul className="sr-only">
          {photos.map((photo) => (
            <li key={photo.id}>
              <span role="img" aria-label={photo.title} />
            </li>
          ))}
        </ul>
      )}

      {mode === "grid" && (
        <ul className={gridClass}>
          {photos.map((photo) => (
            <li key={photo.id} className="mb-6 break-inside-avoid lg:mb-8">
              <GridImage photo={photo} />
            </li>
          ))}
        </ul>
      )}

      {mode === "pending" && (
        <>
          {/* Placeholders in the photos' shapes until the stage starts (nothing downloaded) */}
          <ul className={`cg-placeholders ${gridClass}`} aria-hidden="true">
            {photos.map((photo) => (
              <li key={photo.id} className="mb-6 break-inside-avoid lg:mb-8">
                <div className="w-full rounded-[2%] bg-[#dfe3ea]" style={{ aspectRatio: aspectOf(photo) }} />
              </li>
            ))}
          </ul>
          {/* Without JavaScript the placeholders would stay, so they're hidden and the real grid given */}
          <noscript>
            <style>{`.cg-placeholders { display: none; }`}</style>
            <ul className={gridClass}>
              {photos.map((photo) => (
                <li key={photo.id} className="mb-6 break-inside-avoid lg:mb-8">
                  <GridImage photo={photo} withFallback={false} />
                </li>
              ))}
            </ul>
          </noscript>
        </>
      )}
    </section>
  );
}
