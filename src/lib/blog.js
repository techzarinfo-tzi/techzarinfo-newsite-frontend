// Blog posts come from the website backend (../backend). Set NEXT_PUBLIC_API_URL in .env to its
// public address; images are loaded by the browser from its /uploads folder, so it must be public.
export const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/$/, "");

// Cache tag on every blog fetch. The backend calls /api/revalidate with it when an admin
// creates, edits or deletes a post, so the change shows on the next page load; the revalidate
// times stay as a fallback.
export const POSTS_TAG = "posts";

const POST_LIMIT = 100; // the backend's largest page
const MAX_PAGES = 50; // safety stop: up to 5,000 posts

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

// A few posts store the category as the text "undefined"; treat those as having none
export const postType = (post) => {
    const type = (post.type || "").trim();
    return type === "undefined" || type === "null" ? "" : type;
};

// Uploads are stored without an extension; the backend sends the right Content-Type
export const postImage = (post) => (post.image ? `${apiUrl}/uploads/${encodeURIComponent(post.image)}` : "");

// Only the fields the listing renders, so the client grid isn't sent each post's full body.
export const toCard = (post) => ({
    id: post._id,
    title: post.title,
    slug: post.slug,
    excerpt: post.meta_description,
    // Some stored categories end in a stray line break, which would list e.g. "Digital Banking" twice
    type: postType(post),
    image: postImage(post),
    date: post.createdAt ? dateFormat.format(new Date(post.createdAt)) : "",
    // Published time in ms. createdAt is set once on publish; updatedAt changes on every edit.
    publishedAt: post.createdAt ? Date.parse(post.createdAt) || 0 : 0,
});

// Every post, newest first, read from the backend's paged list (it has no total count, so pages
// are read until a short one). This uses /get-post/:limit/:page/all rather than
// /get-post/:limit&:page: on the live API the latter returns other pages' posts when requests
// overlap, and the cache refreshes all pages at once. Each page response is cached for 5 minutes.
// Duplicates are dropped in case a post is published between two page reads. An unreachable backend renders an empty
// (or partial) listing instead of failing the page.
// toItem picks the fields to keep from each post (the listing's card fields by default).
export async function getPosts(toItem = toCard) {
    const posts = new Map();
    const readPage = async(page, live) => {
        const res = await fetch(
            `${apiUrl}/get-post/${POST_LIMIT}/${page}/all`,
            live ? { cache: "no-store" } : { next: { revalidate: 300, tags: [POSTS_TAG] } }
        );
        if (!res.ok) return null;
        const data = await res.json();
        return Array.isArray(data) ? data : null;
    };
    // A page that is mostly posts already read is a bad copy (the live API once answered page 4 with
    // page 1, and the cache kept it), which would silently drop a whole page of posts: read it again
    // live. A small overlap is normal when a post is published between two reads.
    const isRepeat = (data) => data.filter((post) => posts.has(post._id)).length > data.length / 2;
    try {
        for (let page = 1; page <= MAX_PAGES; page++) {
            let data = await readPage(page, false);
            if (data && page > 1 && isRepeat(data)) data = await readPage(page, true);
            if (!data) break;
            data.forEach((post) => posts.has(post._id) || posts.set(post._id, toItem(post)));
            if (data.length < POST_LIMIT) break;
        }
    } catch {
        // Keep whatever was read before the failure
    }
    return [...posts.values()];
}

// A post's path. A few stored slugs contain "?" (two end in one), which would otherwise start a
// query string and lose the end of the slug, so it is encoded, along with "#", "%" and spaces.
// Every other character (&, :, commas, brackets) is left as is, so the URLs match the ones the
// live site has indexed.
export const postPath = (slug) => `/blogs/${String(slug).replace(/[?#%\s]/g, encodeURIComponent)}`;
export const postHref = (post) => postPath(post.slug);

// One post by its slug, cached for 5 minutes like the listing. Returns null only when the backend
// says the post does not exist (404). Anything else that fails (rate limit, server error, network)
// throws, so a temporary API problem is never cached as a missing page.
export async function getPost(slug) {
    const res = await fetch(`${apiUrl}/get-post/${encodeURIComponent(slug)}`, { next: { revalidate: 300, tags: [POSTS_TAG] } });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`Blog post "${slug}" could not be loaded: HTTP ${res.status}`);
    const post = await res.json();
    if (post && !Array.isArray(post) && post.slug === slug) return post;
    // Not a post: the slug collided with another backend route. Slugs with "&" are read as
    // /get-post/:limit&:page (the "%26" is decoded before the backend sees it), which answers 200
    // with a validation error, and /get-post/Home answers with a list. Those posts are found in the
    // paged listing instead.
    return findInListing(slug);
}

// The post with this slug from the paged listing (the same requests, and so the same cache, as
// getPosts). Unlike getPosts it throws when a page can't be read, so a failure is never taken to
// mean the post doesn't exist.
async function findInListing(slug) {
    for (let page = 1; page <= MAX_PAGES; page++) {
        const res = await fetch(`${apiUrl}/get-post/${POST_LIMIT}/${page}/all`, { next: { revalidate: 300, tags: [POSTS_TAG] } });
        if (!res.ok) throw new Error(`Blog listing page ${page} could not be loaded: HTTP ${res.status}`);
        const data = await res.json();
        if (!Array.isArray(data)) throw new Error(`Blog listing page ${page} was not a list of posts`);
        const post = data.find((item) => item.slug === slug);
        if (post) return post;
        if (data.length < POST_LIMIT) return null;
    }
    return null;
}

// Up to `count` other posts for the end of a post: the newest in its category, topped up with the
// newest posts overall when the category is small. A failure here only drops the section; it never
// fails the page.
export async function getRelatedPosts(post, count = 3) {
    const read = async (type) => {
        try {
            const res = await fetch(`${apiUrl}/get-post/${count + 1}/1/${encodeURIComponent(type)}`, {
                next: { revalidate: 300, tags: [POSTS_TAG] },
            });
            const data = res.ok ? await res.json() : [];
            return Array.isArray(data) ? data : [];
        } catch {
            return [];
        }
    };
    // The category exactly as stored (some end in a line break), so the backend matches it
    const type = postType(post) ? post.type : "";
    const related = new Map();
    const add = (list) => list.forEach((p) => p._id !== post._id && related.size < count && related.set(p._id, toCard(p)));
    if (type) add(await read(type));
    if (related.size < count) add(await read("all"));
    return [...related.values()];
}

// Titles are stored in lowercase. This shows them in title case: every word capitalised except
// short joining words (unless first, last or after a colon), with acronyms and brand names
// spelled the way they are written.
const SMALL_WORDS = new Set(
    "a an and as at but by for from in into like nor of on onto or over per so than the to up via vs with yet".split(" ")
);
const SPELLINGS = Object.fromEntries(
    (
        "AB AI API APIs AR AML AWS B2B B2C BNB BNPL BPO BSC BTC CEX CMMS CMS CRM CRMs CRO CSS DAO DAOs DCA DEX DRM ERC ERP ERPs " +
        "ESS ETH EVM FAQ FAQs FCA FMCG FMS GDPR GPS HR HRMS HTML HTX ICO IDO IEO IL IT JS KPI KPIs KYC LLM LLMs LMS MERN MEXC ML " +
        "MLM MSME MSMEs MVP NFC NFT NFTs OKX OTT P2P PHP POS PPC PWA QR ROI SaaS SDK SEM SEO SMS SMM STO TMS UAE UI UK USA USDT " +
        "UX VR WMS iOS iPhone iPad IoT DeFi CeFi dApp dApps dYdX Web3 ChatGPT OpenAI WordPress WooCommerce YouTube LinkedIn TikTok " +
        "WhatsApp PayPal MetaMask KuCoin PancakeSwap OpenSea CoinSwitch NOWPayments LocalBitcoins eBay DoorDash " +
        "JavaScript TypeScript NativeScript AngularJS"
    )
        .split(" ")
        .map((word) => [word.toLowerCase(), word])
);
// "it" is usually the pronoun ("is it worth it"), so only the IT industry spelling is skipped
delete SPELLINGS.it;

export function formatTitle(text) {
    const value = String(text || "").replace(/\s+/g, " ").trim();
    // Words, keeping "node.js", "what's" and "2.0" whole; hyphenated parts are words of their own
    const words = [...value.matchAll(/[\p{L}\p{N}]+(?:[.'’][\p{L}\p{N}]+)*/gu)];
    let out = "";
    let last = 0;
    words.forEach((match, i) => {
        const word = match[0];
        const before = value.slice(last, match.index);
        const lower = word.toLowerCase();
        // A new phrase starts at the beginning and after : ? ! – — or an opening bracket
        const startsPhrase = i === 0 || /([:?!–—(\[]|\s-)\s*$/.test(before);
        const isLast = i === words.length - 1;
        let cased;
        if (/[A-Z]/.test(word)) cased = word; // already cased by whoever wrote it
        else if (lower === "us" && /\bthe\s+$/i.test(before)) cased = "US"; // "in the US", not "us"
        else if (SPELLINGS[lower]) cased = SPELLINGS[lower];
        else if (SMALL_WORDS.has(lower) && !startsPhrase && !isLast && !/-$/.test(before)) cased = lower;
        else cased = lower.charAt(0).toUpperCase() + lower.slice(1);
        out += before + cased;
        last = match.index + word.length;
    });
    return out + value.slice(last);
}

// Latest Blogs covers the newest post's publish day and the 9 days before it, so the range follows
// the data rather than today's date.
export const LATEST_WINDOW_DAYS = 10;

export function latestWindow(posts) {
    const dated = posts.filter((post) => post.publishedAt > 0);
    if (!dated.length) return [];
    const newest = Math.max(...dated.map((post) => post.publishedAt));
    const day = new Date(newest);
    const from = Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate() - (LATEST_WINDOW_DAYS - 1));
    return dated
        .filter((post) => post.publishedAt >= from && post.publishedAt <= newest)
        .sort((a, b) => b.publishedAt - a.publishedAt);
}

// The blog grid shows this many cards a page: whole rows at 1, 2 and 3 columns.
export const GRID_PAGE_SIZE = 12;

// One page of the grid for the given URL params. An unknown category falls back to all posts and
// the page number is kept within range, so a stale or hand-edited link still shows something.
export function gridPage(posts, { category, page } = {}) {
    const categories = [...new Set(posts.map((post) => post.type).filter(Boolean))].sort();
    const active = categories.includes(category) ? category : "";
    // Newest published first. Sorted here rather than trusting the API's order (newest database id),
    // which only matches the publish date while posts are never imported or back-dated. Ties fall
    // back to the id, so the order, and with it every page, is the same on every load.
    const matching = (active ? posts.filter((post) => post.type === active) : [...posts]).sort(
        (a, b) => b.publishedAt - a.publishedAt || (a.id < b.id ? 1 : a.id > b.id ? -1 : 0)
    );
    const totalPages = Math.max(1, Math.ceil(matching.length / GRID_PAGE_SIZE));
    const current = Math.min(Math.max(parseInt(page, 10) || 1, 1), totalPages);
    return {
        posts: matching.slice((current - 1) * GRID_PAGE_SIZE, current * GRID_PAGE_SIZE),
        categories,
        category: active,
        page: current,
        totalPages,
    };
}