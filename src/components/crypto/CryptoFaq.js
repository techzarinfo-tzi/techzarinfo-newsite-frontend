import Faq from "@/components/common/Faq";

// TODO(content): there is no approved FAQ copy for this page yet. These questions and answers are
// drafts built only from this page's own sections (What Is, Services, Features, Revenue, Roadmap);
// replace with approved copy when available.
const items = [
  {
    q: "What is cryptocurrency exchange development?",
    a: (
      <>
        <a
          href="https://www.techzarinfo.com/blogs/crypto-exchange-development-surging-among-cryptopreneurs"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cryptocurrency exchange development
        </a>{" "}
        is about turning your idea of a digital trading marketplace into a platform people can confidently use. It brings together essential components such as trading engines, wallets, order books, liquidity, security, and admin controls. Whether you dream of a centralized, decentralized, or hybrid exchange, the right technology can give that idea a place to begin.
      </>
    ),
  },
  {
    q: "How much does it cost to develop a cryptocurrency exchange?",
    a: (
      <>
        There is no single price for every exchange because{" "}
        <a
          href="https://www.techzarinfo.com/blogs/crypto-exchange-software-development-cost-usa"
          target="_blank"
          rel="noopener noreferrer"
        >
          crypto exchange software development cost
        </a>{" "}
        depends on what you want to create. Your exchange model, trading features, wallets, security, integrations, liquidity, and level of customization all influence the investment. More than choosing the lowest cost, it is about investing wisely in the platform your vision truly needs.
      </>
    ),
  },
  {
    q: "How to choose the best crypto exchange development company?",
    a: (
      <>
        Choosing a{" "}
        <a
          href="https://www.techzarinfo.com/blogs/how-to-choose-best-crypto-exchange-software-development-company"
          target="_blank"
          rel="noopener noreferrer"
        >
          crypto exchange development company
        </a>{" "}
        is more than comparing portfolios and prices - it is about finding someone who understands what you are trying to build. Look for a partner who listens to your idea, explains the technology clearly, and stays involved throughout development. The right team should feel like a partner in your journey, not simply a vendor delivering a product.
      </>
    ),
  },
  {
    q: "Can I create my own crypto exchange?",
    a: (
      <>
        Yes, you can{" "}
        <a
          href="https://www.techzarinfo.com/blogs/how-to-build-crypto-exchange-software-2025-guide-for-cryptopreneurs-india"
          target="_blank"
          rel="noopener noreferrer"
        >
          create your own crypto exchange
        </a>{" "}
        and shape it around your business vision. You can choose the exchange model, trading features, supported assets, user experience, and other functionality based on your goals. TechZarInfo can help you take that first idea and turn it into a cryptocurrency exchange that feels truly yours.
      </>
    ),
  },
  {
    q: "How can I build a crypto exchange app?",
    a: (
      <>
        <a
          href="https://www.techzarinfo.com/blogs/crypto-exchange-mobile-app-development-2025-technical-factors-guide"
          target="_blank"
          rel="noopener noreferrer"
        >
          Crypto exchange app development
        </a>{" "}
        starts with understanding what you want your users to experience. From intuitive trading and secure wallets to liquidity, asset management, and essential security features, every part should have a purpose. Start with your vision, define what your users need, and build the technology around it—so your app becomes more than another trading platform.
      </>
    ),
  },
];

// The shared FAQ accordion (as on the ERP page), with this page's questions
export default function CryptoFaq() {
  // Wrapper only carries the AI guide tour hook (the shared Faq component stays untouched)
  return (
    <div data-guide="cryptoFaq">
      <Faq title="Frequently Asked Questions" items={items} />
    </div>
  );
}
