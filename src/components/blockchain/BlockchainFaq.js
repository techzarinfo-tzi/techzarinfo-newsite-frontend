import Faq from "@/components/common/Faq";

// Questions and the first answer are from the FAQ design. TODO(content): answers 2-5 are drafts
// written from this page and the company knowledge base; replace with approved copy when available.
const items = [
  {
    q: "Which company is best for blockchain development?",
    a: "The best blockchain development partner is the one that understands the idea behind your project, not just the technology you need. At Techzarinfo, we take the time to understand your goals, challenges, and vision before shaping the right blockchain solution. We believe a great development journey starts with listening - and continues with building something you can genuinely be proud of.",
  },
  {
    q: "What are the top 10 blockchain companies?",
    a: "There are many blockchain companies with different strengths, so the “top” choice depends on what you actually want to build. Instead of choosing a company only because it appears on a list, look for experience, technical understanding, communication, and a willingness to work alongside your vision. Techzarinfo works with businesses looking to turn ambitious blockchain ideas into practical digital products and ecosystems.",
  },
  {
    q: "What is a blockchain development company?",
    a: (
      <>
        A{" "}
        <a
          href="https://www.techzarinfo.com/blogs/top-blockchain-app-development-companies"
          target="_blank"
          rel="noopener noreferrer"
        >
          blockchain development company
        </a>{" "}
        turns blockchain concepts into real, working products. This can include
        exchanges, wallets, smart contracts, DeFi platforms, Web3 applications,
        tokenization platforms, and enterprise blockchain solutions. More
        importantly, the right partner helps you understand what blockchain can
        genuinely do for your idea and guides you from the first conversation to
        a product that has a purpose.
      </>
    ),
  },
  {
    q: "How much does it cost to develop a blockchain app?",
    a: (
      <>
        The{" "}
        <a
          href="https://www.techzarinfo.com/blogs/how-much-does-blockchain-app-development-cost-in-india"
          target="_blank"
          rel="noopener noreferrer"
        >
          cost of blockchain app development
        </a>{" "}
        depends on what you want your application to achieve. Features,
        blockchain network, smart contracts, integrations, security, UI/UX,
        complexity, and customization all influence the investment. Rather than
        looking only at the price, start by understanding the product you want
        to create. That clarity helps you choose a development approach that
        makes sense for your vision and budget.
      </>
    ),
  },
  {
    q: "Can I create my own blockchain?",
    a: "Yes. You can build a custom blockchain or, more often, launch your own token, network, or application on an established platform such as Ethereum, Polygon, or Hyperledger. We help you choose the right approach for your goals, then design, build, and launch it.",
  },
];

export default function BlockchainFaq() {
  // Wrapper only carries the AI guide tour hook (the shared Faq component stays untouched)
  return (
    <div data-guide="bcFaq">
      <Faq items={items} />
    </div>
  );
}
