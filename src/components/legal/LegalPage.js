// Shared layout for the Privacy Policy and Terms and Conditions pages (text in config/legal.js).
// The banner matches the Careers banner (same page frame under the fixed navbar, sky-blue card,
// heading colour #002461); the text below is a single readable column.
export default function LegalPage({ title, sections }) {
  return (
    <>
      <section className="bg-white px-4 pt-28 sm:px-6 lg:px-8 lg:pt-32">
        <div className="relative isolate mx-auto flex min-h-[clamp(8rem,18vw,16rem)] max-w-7xl items-center justify-center overflow-hidden rounded-2xl bg-[#e2f1ff] px-6 py-10">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 45% 70% at 30% 0%, #b3d8f8 0%, transparent 70%), radial-gradient(ellipse 40% 90% at 0% 60%, #c6e7fa 0%, transparent 75%), linear-gradient(90deg, #cbe6fc 0%, #e2f1ff 50%, #f3f9ff 100%)",
            }}
          />
          <h1 className="blog-rise text-center text-[28px] text-balance font-medium leading-[1.2] tracking-tight text-[#002461] sm:text-[36px] lg:text-[clamp(40px,3.35vw,52px)]">
            {title}
          </h1>
        </div>
      </section>

      <section className="bg-white px-4 section-y sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-10">
          {sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-[20px] font-semibold leading-snug text-[#002461] sm:text-[22px]">{s.heading}</h2>
              <div className="mt-3 space-y-3 text-[15px] leading-[1.75] text-[#002148]/80 sm:text-[16px]">
                {s.body?.map((p, i) => (
                  <p key={i}>
                    {p}
                    {s.email && i === s.body.length - 1 && (
                      <>
                        <a href={`mailto:${s.email}`} className="font-medium text-[#0A50A5] underline underline-offset-2">
                          {s.email}
                        </a>
                        .
                      </>
                    )}
                  </p>
                ))}
                {s.intro && <p className="font-medium text-[#002461]">{s.intro}</p>}
                {s.list && (
                  <ul className="list-disc space-y-1.5 pl-5 marker:text-[#0A50A5]">
                    {s.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {s.outro && <p>{s.outro}</p>}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
