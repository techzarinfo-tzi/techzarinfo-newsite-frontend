// Pages of the previous techzarinfo.com that don't exist on this site, sent to the closest page
// here so their Google results and shared links keep working. They are temporary (307) for now: if
// a page is rebuilt here, just remove its line. Once the list is final, set PERMANENT to true.
const PERMANENT = false;

const LEGACY_PAGES = {
  "/corporate-learning-management-system": [
    "/best-lms-provider-in-uk",
    "/custom-lms-development-company-in-bangalore",
    "/custom-lms-development-company-in-chennai",
    "/custom-lms-development-company-in-dubai",
    "/custom-lms-development-company-in-india",
    "/custom-lms-development-company-in-uae",
    "/custom-lms-development-company-in-usa",
  ],
  "/blockchain-app-development-services": ["/blockchain-app-development-services-usa"],
  "/cryptocurrency-exchange-development-company": ["/cryptocurrency-exchange-development-company-usa"],
  "/custom-crm-solutions": [
    "/crm-development-company-in-dubai",
    "/crm-development-company-in-malaysia",
    "/crm-development-company-in-singapore",
  ],
  "/ecommerce-website-development-company-in-india": [
    "/ecommerce-website-development-company-in-bangalore",
    "/ecommerce-website-development-company-in-chennai",
    "/ecommerce-website-development-company-in-dubai",
    "/ecommerce-website-development-company-in-dubai-uae",
    "/ecommerce-website-development-company-in-guindy-chennai",
    "/ecommerce-website-development-company-in-omr-chennai",
    "/ecommerce-website-development-company-in-trichy",
    "/ecommerce-website-development-company-in-uae",
    "/ecommerce-website-development-company-kl-malaysia",
  ],
  "/erp-software-development": [
    "/enterprisesSoftwareApplication",
    "/erp-software-company-in-bangalore",
    "/erp-software-company-in-india",
    "/erp-software-in-chennai",
    "/erp-software-in-dubai",
    "/erp-software-in-dubai-uae",
    "/erp-software-in-uae",
    "/smarterpapplication",
  ],
  "/mobile-app-development-company": [
    "/mobile-app-development-company-in-bangalore",
    "/mobile-app-development-company-in-chennai",
    "/mobile-app-development-company-in-chicago",
    "/mobile-app-development-company-in-dubai",
    "/mobile-app-development-company-in-india",
    "/mobile-app-development-company-in-kl-malaysia",
    "/mobile-app-development-company-in-miami",
    "/mobile-app-development-company-in-newyork",
    "/mobile-app-development-company-in-singapore",
    "/mobile-app-development-company-in-trichy",
  ],
  "/web-development-company-in-chennai": [
    "/saas-product-development-india",
    "/website-development-company-in-bangalore",
    "/website-development-company-in-chennai",
    "/website-development-company-in-chicago",
    "/website-development-company-in-dubai",
    "/website-development-company-in-india",
    "/website-development-company-in-kl-malaysia",
    "/website-development-company-in-miami",
    "/website-development-company-in-newyork",
    "/website-development-company-in-singapore",
    "/website-development-company-in-trichy",
  ],
  "/artificial-intelligence": ["/business-automation-solutions", "/robotics-process-automation"],
  "/industries": ["/digital-transformation-consulting-services", "/internet-of-things"],
  "/": ["/services"],
};

export const legacyRedirects = Object.entries(LEGACY_PAGES).flatMap(([destination, sources]) =>
  sources.map((source) => ({ source, destination, permanent: PERMANENT }))
);
