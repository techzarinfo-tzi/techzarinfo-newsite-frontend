import "server-only";
import sanitizeHtml from "sanitize-html";

// Turns a stored blog post into what the post page renders: safe article HTML and its JSON-LD.
// Server only: sanitize-html is never sent to the browser.

// "message" is the article HTML. Most posts store it JSON-encoded (a quoted string starting with
// "<p>...); those are decoded, anything else is used as is.
export function decodeMessage(message) {
  const text = typeof message === "string" ? message.trim() : "";
  if (text.startsWith('"')) {
    try {
      const decoded = JSON.parse(text);
      if (typeof decoded === "string") return decoded;
    } catch {
      // Not valid JSON after all: fall through and use the text as stored
    }
  }
  return text;
}

const SANITIZE = {
  allowedTags: [
    "h2", "h3", "h4", "h5", "h6", "p", "br", "hr", "blockquote", "pre", "code",
    "strong", "b", "em", "i", "u", "s", "sub", "sup", "mark", "span",
    "ul", "ol", "li", "a", "img", "figure", "figcaption",
    "table", "caption", "colgroup", "col", "thead", "tbody", "tfoot", "tr", "th", "td",
  ],
  allowedAttributes: {
    a: ["href", "title", "target", "rel"],
    img: ["src", "alt", "title", "width", "height", "loading", "decoding"],
    th: ["colspan", "rowspan", "scope"],
    td: ["colspan", "rowspan"],
    col: ["span"],
    colgroup: ["span"],
    ol: ["start", "reversed", "type"],
  },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesByTag: { img: ["http", "https"] },
  allowProtocolRelative: false,
  transformTags: {
    // The page title is the only h1
    h1: "h2",
    // New-tab links can't reach back into this page
    a: (tagName, attribs) => ({
      tagName,
      attribs: attribs.target === "_blank" ? { ...attribs, rel: "noopener noreferrer" } : attribs,
    }),
    img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, loading: "lazy", decoding: "async" } }),
  },
};

// Wraps each outermost <table> in a scroll box, so a wide table scrolls inside itself instead of
// widening the page. Depth-counted, so a table inside another table stays inside it.
function wrapTables(html) {
  let out = "";
  let depth = 0;
  let last = 0;
  for (const match of html.matchAll(/<(\/?)table\b[^>]*>/gi)) {
    const closing = match[1] === "/";
    if (!closing && depth++ === 0) {
      out += html.slice(last, match.index) + '<div class="blog-table">';
      last = match.index;
    } else if (closing && depth > 0 && --depth === 0) {
      const end = match.index + match[0].length;
      out += html.slice(last, end) + "</div>";
      last = end;
    }
  }
  return out + html.slice(last);
}

// The article body as safe HTML: decoded, sanitized (headings, lists, tables, links and images
// kept; scripts, styles, event handlers and unknown attributes dropped) and tables wrapped.
// Empty paragraphs (<p>&nbsp;</p>) were typed as spacers, and are dropped: the stylesheet spaces
// headings and paragraphs, and the spacers would double the gaps.
export function postHtml(post) {
  const html = sanitizeHtml(decodeMessage(post.message), SANITIZE).replace(
    /<p>(?:\s|&nbsp;|&#160;| |<br\s*\/?>)*<\/p>/gi,
    ""
  );
  return wrapTables(html);
}

export function readingMinutes(html) {
  const words = sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} }).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

// Two mistakes that make many stored schemas invalid JSON, fixed only where they are unambiguous:
// line breaks typed inside a string (escaped), and curly quotes (“ ”) used in place of the quote
// marks that open or close a value. Everything else must already be valid.
function repairJson(text) {
  // Curly quotes right after a colon open the value; right before a comma, } or ] they close it
  let fixed = text.replace(/(:\s*)“/g, '$1"').replace(/”(\s*[,}\]])/g, '"$1');
  // Escape control characters inside strings
  let out = "";
  let inString = false;
  for (let i = 0; i < fixed.length; i++) {
    const ch = fixed[i];
    if (inString) {
      if (ch === "\\") {
        out += ch + (fixed[++i] ?? "");
        continue;
      }
      if (ch === '"') inString = false;
      else if (ch < " ") {
        out += ch === "\n" ? "\\n" : ch === "\r" ? "" : ch === "\t" ? "\\t" : "";
        continue;
      }
    } else if (ch === '"') inString = true;
    out += ch;
  }
  return out;
}

const parseJson = (text) => {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
};

// Valid JSON-LD: an object (or a list of objects) that says it uses schema.org
const isJsonLd = (data) => {
  const items = Array.isArray(data) ? data : [data];
  return (
    items.length > 0 &&
    items.every((item) => item && typeof item === "object" && !Array.isArray(item)) &&
    items.some((item) => /schema\.org/i.test(String(item["@context"] ?? "")) || Array.isArray(item["@graph"]))
  );
};

// "schema" holds one or more full <script type="application/ld+json"> tags written by hand. Only
// the JSON inside is kept, and only when it parses (after the repairs above) and is JSON-LD; an
// invalid schema is left out rather than sent to search engines broken.
export function postSchemas(post) {
  const raw = typeof post.schema === "string" ? post.schema : "";
  const scripts = [...raw.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)].map((m) => m[1]);
  // A schema saved without its script tag
  if (!scripts.length && /^\s*[[{]/.test(raw)) scripts.push(raw);
  return scripts
    .map((json) => {
      const text = json.trim();
      return parseJson(text) ?? parseJson(repairJson(text));
    })
    .filter((data) => data !== undefined && isJsonLd(data));
}

// JSON for a <script> tag, with "<" escaped so the data can never close the tag
export const jsonLdHtml = (data) => JSON.stringify(data).replace(/</g, "\\u003c");
