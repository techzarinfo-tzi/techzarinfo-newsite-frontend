"use client";

import { useState } from "react";
import Image from "next/image";

// The post's cover image, shown whole (no cropping: many covers have text in them). Some uploads
// are missing; if the image fails to load the frame is removed instead of showing a broken image.
// next/image also reports a failure that happened before the page hydrated.
export default function PostHeroImage({ src, alt }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return (
    <div className="blog-rise mt-8 overflow-hidden rounded-2xl bg-[#e2f1ff] sm:mt-10" style={{ "--rise-delay": "0.2s" }}>
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={630}
        unoptimized
        preload
        sizes="(min-width: 1024px) 1024px, 100vw"
        onError={() => setFailed(true)}
        className="block h-auto w-full"
      />
    </div>
  );
}
