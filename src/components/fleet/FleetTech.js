import { Fragment } from "react";
import Image from "next/image";
import { AngularLogo, AwsWordmark, FlutterLogo, GoogleMapsLogo, MySqlLogo, NodeWordmark, PostgresLogo, PythonLogo } from "./TechLogos";

// "Technology we use": the stack as pale-blue pills (logo + name), centred in rows of five, four
// and three as in the design; on narrower screens the rows wrap. Logos reuse the site's existing
// files where there is one (React, MongoDB, Laravel); the rest are inline (TechLogos.js).
// Node.js and AWS are wordmarks, so their pills have no separate name.
const file = (src) => <Image src={src} alt="" width={24} height={24} className="size-[22px] object-contain" />;
const inline = (Logo) => <Logo className="size-[22px]" />;

const ROWS = [
  [
    { name: "React", logo: file("/service/crypto/technologies/react.svg") },
    { name: "Angular", logo: inline(AngularLogo) },
    { name: "Node.js", wordmark: <NodeWordmark /> },
    { name: "Python", logo: inline(PythonLogo) },
    { name: "Laravel", logo: file(encodeURI("/product/ERP/utilize/laravel 1.webp")) },
  ],
  [
    { name: "PostgreSQL", logo: inline(PostgresLogo) },
    { name: "MongoDB", logo: file("/service/website-page/technologies/mongodb.svg") },
    { name: "AWS", wordmark: <AwsWordmark /> },
    { name: "Google Maps API", logo: inline(GoogleMapsLogo) },
  ],
  [
    { name: "Flutter", logo: inline(FlutterLogo) },
    { name: "React Native", logo: file("/service/crypto/technologies/react.svg") },
    { name: "MySQL", logo: inline(MySqlLogo) },
  ],
];

export default function FleetTech() {
  return (
    <section data-guide="fleetTech" aria-labelledby="fleet-tech-title" className="bg-white px-4 section-y sm:px-6 lg:px-8">
      <h2
        id="fleet-tech-title"
        className="text-center text-[28px] font-medium leading-[1.25] tracking-tight text-[#002461] sm:text-[34px] lg:text-[40px]"
      >
        Technology we use
      </h2>

      <ul className="mx-auto mt-10 flex max-w-[860px] flex-wrap justify-center gap-x-4 gap-y-4 sm:mt-14 sm:gap-y-5 lg:gap-y-0">
        {ROWS.map((row, r) => (
          <Fragment key={r}>
            {/* Row break from lg, where the list has no row gap: the break's height is the gap */}
            {r > 0 && <li aria-hidden="true" className="hidden h-4 basis-full lg:block" />}
            {row.map(({ name, logo, wordmark }) => (
              <li
                key={name}
                className="flex h-[54px] items-center gap-3 rounded-full border border-white bg-linear-to-br from-white to-[#e9f1ff] px-6 text-[16px] font-semibold text-[#0d1f4d] shadow-[0_10px_24px_-12px_rgba(40,80,170,0.4),inset_0_1px_0_#fff] transition-[translate,box-shadow] duration-300 sm:h-[58px] sm:px-8 [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-[0_16px_30px_-12px_rgba(40,80,170,0.5),inset_0_1px_0_#fff] motion-reduce:transition-none"
              >
                {wordmark ?? (
                  <>
                    {logo}
                    {name}
                  </>
                )}
              </li>
            ))}
          </Fragment>
        ))}
      </ul>
    </section>
  );
}
