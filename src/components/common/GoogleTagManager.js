// Google Tag Manager, exactly as given by the SEO team (do not change it). Rendered inside <head>
// by the root layout (app/layout.js), so it is on every page.
const GTM_INIT = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`;

export default function GoogleTagManager() {
  return (
    <>
      <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-W78T82Q"></script>
      <script dangerouslySetInnerHTML={{ __html: GTM_INIT }} />
    </>
  );
}
