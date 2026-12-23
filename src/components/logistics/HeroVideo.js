"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// The hero's background video (muted, looping), kept light on the page:
//   - The poster (the video's first frame, optimised by next/image and preloaded) shows at once, so
//     the hero never waits on the video; the video fades in over it once it is actually playing.
//   - With reduced motion turned on, the video doesn't play and the poster stays.
//   - It pauses while the hero is scrolled out of view, and plays again when it comes back.
export default function HeroVideo({ src, poster, alt, className = "" }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;

    const update = () => {
      if (visible && !reduced.matches) video.play().catch(() => {});
      else video.pause();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    io.observe(video);
    reduced.addEventListener("change", update);
    update();

    return () => {
      io.disconnect();
      reduced.removeEventListener("change", update);
    };
  }, []);

  return (
    <>
      <Image src={poster} alt={alt} fill preload sizes="100vw" className={className} />
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"} ${className}`}
      />
    </>
  );
}
