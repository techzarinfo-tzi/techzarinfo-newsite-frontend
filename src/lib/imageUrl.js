// URLs for the Next.js image optimiser (/_next/image), for images drawn outside next/image (the
// Culture gallery's WebGL stage, which loads photos itself). The optimiser resizes them and serves
// WebP/AVIF, and caches the result.
//
// Widths must be in the optimiser's allowed sizes (Next's default deviceSizes) and the quality in
// its allowed qualities (default: 75 only). Remote images (the backend's uploads) must be allowed
// by images.remotePatterns in next.config.mjs.

export const IMAGE_WIDTHS = [640, 750, 828, 1080, 1200, 1920];
const QUALITY = 75;

/** The optimiser URL for `src` (a /public path or an allowed remote URL) at `width` px. */
export const optimisedUrl = (src, width) => `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${QUALITY}`;

/** The smallest allowed width that is at least `px` (the largest one past that). */
export const pickWidth = (px) => IMAGE_WIDTHS.find((w) => w >= px) ?? IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];

/** srcset over the allowed widths, for a plain <img>. */
export const optimisedSrcSet = (src) => IMAGE_WIDTHS.map((w) => `${optimisedUrl(src, w)} ${w}w`).join(", ");
