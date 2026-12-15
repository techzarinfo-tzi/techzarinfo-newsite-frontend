/* eslint-disable @next/next/no-img-element -- small static SVG icons and decorations (raster images use next/image) */
import Image from "next/image";
import Link from "next/link";

// One product in "Explore More Products": the screenshot on a pastel gradient frame, the name and
// an arrow. Corner brackets frame the card on hover / keyboard focus.
// `crop` (optional) positions an image whose framing differs from a plain cover fit.

const FRAME_GRADIENT =
  "linear-gradient(134.58deg, rgb(255,249,227) 0%, rgb(219,171,201) 37.452%, rgb(209,237,255) 70.164%, rgb(224,255,244) 98.608%)";

export default function ProductCard({ label, href, image, alt, crop }) {
  return (
    <li>
      <Link href={href} className="group flex flex-col gap-[20px] outline-none">
        <div className="relative aspect-[388/372] w-full" style={{ backgroundImage: FRAME_GRADIENT }}>
          <div className="absolute top-1/2 left-1/2 h-[97.85%] w-[97.42%] -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-[#fff5f5]">
            {crop ? (
              <Image
                src={image.src}
                alt={alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 1024px) 378px, (min-width: 640px) 50vw, 100vw"
                className="absolute max-w-none"
                style={crop}
              />
            ) : (
              <Image src={image.src} alt={alt} fill sizes="(min-width: 1024px) 378px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            )}
          </div>

          {/* Hover / focus corner brackets */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[6px] -right-[7px] -bottom-[8px] -left-[7px] flex justify-between opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <img src="/logistics/bracket-left.svg" alt="" width="12.5" height="387" className="h-full -scale-x-100" />
            <img src="/logistics/bracket-right.svg" alt="" width="12.5" height="387" className="h-full" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <h3 className="text-[22px] leading-normal font-medium text-black uppercase sm:text-[25px]">{label}</h3>
          <img
            src="/logistics/arrow-right-dark.svg"
            alt=""
            aria-hidden="true"
            width="23"
            height="23"
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </div>
      </Link>
    </li>
  );
}
