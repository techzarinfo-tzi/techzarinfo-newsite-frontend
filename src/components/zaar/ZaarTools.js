import Image from "next/image";

// "Our Zaar App Development Tools & Technologies": heading and paragraph on the left, the tools
// illustration (a browser window of HTML, CSS, JavaScript, PHP, MySQL and CodeIgniter tiles) on the
// right. The artwork is a 2x WEBP of the supplied public/product/Zaar/TOOLS.svg (which wraps a
// large PNG). It floats gently (the site's erp-float keyframes; off with reduced motion); the
// section rises in with the page's RevealEach. Below lg the illustration moves under the text.
export default function ZaarTools() {
  return (
    <section data-guide="zaarTools" className="overflow-hidden bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto grid max-w-[1215px] items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-12">
        <div>
          <h2 className="max-w-[620px] text-[28px] font-semibold leading-[1.25] tracking-tight text-balance text-[#002461] sm:text-[34px] lg:text-[40px]">
            Our Zaar App Development Tools &amp; Technologies
          </h2>
          <p className="mt-4 max-w-[640px] text-[15px] leading-relaxed text-[#002461] sm:text-base lg:mt-6 lg:text-lg">
            Our Zaar app development team leverages modern technologies and industry-leading tools to
            create powerful, secure, and scalable applications. From intuitive user interfaces to
            high-performance backends, we carefully select the right technology stack to match your
            business requirements, enhance functionality, and deliver seamless user experiences.
          </p>
        </div>

        <div className="mx-auto w-full max-w-[560px] lg:max-w-none">
          <Image
            src="/product/Zaar/tools.webp"
            alt="Technologies we use: HTML, CSS, JavaScript, PHP, MySQL and CodeIgniter"
            width={1314}
            height={998}
            sizes="(min-width: 1024px) 560px, 92vw"
            className="h-auto w-full motion-safe:animate-[erp-float_5s_ease-in-out_infinite]"
          />
        </div>
      </div>
    </section>
  );
}
