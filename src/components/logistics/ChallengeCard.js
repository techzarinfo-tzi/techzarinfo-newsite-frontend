/* eslint-disable @next/next/no-img-element -- small static SVG icons and decorations (raster images use next/image) */
import Image from "next/image";
import SolutionPill from "./SolutionPill";

// One problem → solution card in the "Challenges & Solutions" grid.
//   FeaturedChallengeCard: the tall card (photo with a dark corner glow and a bottom fade)
//   ChallengeCard: the short cards (photo on the right, black fade from the left). Each photo is
//   framed differently, so its offset/size and the fade width come from the data.

const cardBase = "relative overflow-hidden rounded-[10px] border border-[#ffdecf]";

export function FeaturedChallengeCard({ title, solution, image, alt }) {
  return (
    <article className={`${cardBase} h-[494px] bg-white`}>
      <Image
        src={image}
        alt={alt}
        width={458}
        height={501}
        sizes="(min-width: 1024px) 458px, 100vw"
        className="absolute top-[-2px] left-[-68px] h-[501px] w-[458px] max-w-none object-cover max-lg:left-0 max-lg:w-full"
      />
      {/* Dark blurred ellipse behind the title, top-left */}
      <img
        src="/logistics/card-glow.svg"
        alt=""
        aria-hidden="true"
        width="589"
        height="520"
        className="pointer-events-none absolute top-[-195px] left-[-272px] max-w-none"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[179px] bg-linear-to-b from-transparent to-black" />

      <h3 className="absolute top-[29px] left-[23px] w-[330px] max-w-[calc(100%-30px)] text-[30px] leading-[1.04] font-medium tracking-[-0.03em] text-white sm:text-[35px]">
        {title}
      </h3>
      <div className="absolute top-[314px] left-[23px] flex w-[249px] flex-col items-start gap-[13px]">
        <SolutionPill size="lg" />
        <p className="text-[25px] leading-[1.04] tracking-[-0.03em] text-white">{solution}</p>
      </div>
    </article>
  );
}

export default function ChallengeCard({ title, solution, image, alt, photo, fade, titleWidth = 219, solutionWidth = 229 }) {
  return (
    <article className={`${cardBase} h-[239px] bg-black`}>
      <Image
        src={image}
        alt={alt}
        width={photo.width}
        height={photo.height}
        sizes="480px"
        className="absolute top-[-1px] max-w-none object-cover"
        style={{ left: photo.left, width: photo.width, height: photo.height }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 bg-linear-to-r from-black to-transparent"
        style={{ left: fade.left, width: fade.width }}
      />

      <h3
        className="absolute top-[29px] left-[23px] text-[25px] leading-[1.04] font-medium tracking-[-0.03em] text-white"
        style={{ width: titleWidth }}
      >
        {title}
      </h3>
      <div className="absolute top-[143.78px] left-[23px] flex flex-col items-start gap-[9.763px]">
        <SolutionPill size="sm" />
        <p className="text-[19px] leading-[1.04] tracking-[-0.03em] text-white" style={{ width: solutionWidth }}>
          {solution}
        </p>
      </div>
    </article>
  );
}
