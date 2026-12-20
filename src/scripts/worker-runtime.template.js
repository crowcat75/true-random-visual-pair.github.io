const INDEX_HTML = /*__INDEX_HTML__*/;
const ARCHIVE = "https://archive.org";
const COMMONS = "https://commons.wikimedia.org/w/api.php";
const AGENT = "True-Random-Visual-Pair/0.6 (+https://true-random-visual-pair.cr0wc4t.chatgpt.site)";
const TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const ORDERS = ["identifier asc", "identifier desc", "publicdate desc", "date asc", "downloads desc", "title asc"];
const MAX_BYTES = 8_000_000;

function response(body, status = 200, headers = {}) {
  return new Response(body, { status, headers: { "X-Content-Type-Options": "nosniff", ...headers } });
}
function json(data, status = 200) {
  return response(JSON.stringify(data), status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
}
function plain(value) {
  return (Array.isArray(value) ? value.join(", ") : String(value ?? ""))
    .replace(/<[^>]*>/g, " ").replace(/&amp;/gi, "&").replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ").trim();
}
function safeUrl(value, host) {
  try {
    const url = new URL(String(value || ""));
    return url.protocol === "https:" &&
      (!host || (Array.isArray(host) ? host.includes(url.hostname) : url.hostname === host)) ? url.href : "";
  } catch { return ""; }
}
function random(values) { return values[Math.floor(Math.random() * values.length)]; }
function shuffle(values) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function failure(kind, step, status) {
  return Object.assign(new Error(kind), { kind, step, status });
}
async function fetchJson(url) {
  const commons = String(url).startsWith(COMMONS);
  const metadata = String(url).includes("/metadata/");
  const step = commons ? "Random file query" : metadata ? "Item metadata" : "Archive search";
  let result;
  try {
    result = await fetch(url, { headers: { Accept: "application/json", "User-Agent": AGENT }, signal: AbortSignal.timeout(12000) });
    const status = result.status;
    if (!result.ok) throw failure(status === 429 ? "Rate Limit" :
      [408, 504].includes(status) ? "Timeout" : "API Error", step, status);
    const data = await result.json();
    if (!data || typeof data !== "object" || Array.isArray(data) || data.error || data.errors) {
      throw failure(data?.error?.code === "ratelimited" ? "Rate Limit" : "API Error", step, status);
    }
    const valid = commons ? Array.isArray(data.query?.pages) || (!data.query && data.batchcomplete) :
      metadata ? data.metadata && Array.isArray(data.files) : Array.isArray(data.response?.docs);
    if (!valid) throw failure("API Error", step, status);
    return data;
  } catch (error) {
    if (error.kind) throw error;
    throw failure(error.name === "TimeoutError" ? "Timeout" :
      error instanceof SyntaxError ? "API Error" :
      error instanceof TypeError ? "Network Error" : "Unknown Error", step, result?.status);
  }
}
async function commonsCandidate() {
  const url = new URL(COMMONS);
  url.search = new URLSearchParams({ action: "query", generator: "random", grnnamespace: "6", grnlimit: "1",
    prop: "imageinfo", iiprop: "url|mime|extmetadata", iiurlwidth: "1024",
    format: "json", formatversion: "2", requestid: crypto.randomUUID() }).toString();
  const page = (await fetchJson(url))?.query?.pages?.[0];
  const info = page?.imageinfo?.[0];
  const mimeType = String(info?.mime || "").toLowerCase();
  const thumbnailUrl = safeUrl(info?.thumburl, ["upload.wikimedia.org", "thumb.wikimedia.org"]);
  const originalUrl = safeUrl(info?.url, "upload.wikimedia.org");
  if (!page?.pageid || !TYPES.has(mimeType) || !thumbnailUrl || !originalUrl) return null;
  const id = String(page.pageid), ext = info.extmetadata || {};
  return { itemId: id, dedupeKey: `commons:${id}`, idLabel: `PAGE ID ${id}`,
    sourceLabel: "Wikimedia Commons", fileName: String(page.title || "Untitled").replace(/^File:/i, ""),
    mimeType, thumbnailUrl, originalUrl,
    sourceUrl: safeUrl(info.descriptionurl, "commons.wikimedia.org") ||
      `https://commons.wikimedia.org/wiki/${encodeURIComponent(String(page.title || ""))}`,
    artist: plain(ext.Artist?.value) || "Unknown",
    licenseName: plain(ext.LicenseShortName?.value) || "Not specified — check source",
    licenseUrl: safeUrl(ext.LicenseUrl?.value) };
}
function validItem(value) { return /^[A-Za-z0-9._-]{1,200}$/.test(value); }
function validName(value) {
  return typeof value === "string" && value.length > 0 && value.length <= 400 &&
    !value.includes("\\") && !value.split("/").some(part => !part || part === "." || part === "..") &&
    /\.(?:jpe?g|png|webp)$/i.test(value);
}
function fileUrl(item, name) {
  return `${ARCHIVE}/download/${encodeURIComponent(item)}/${name.split("/").map(encodeURIComponent).join("/")}`;
}
function imageUrl(item, name) { return `/api/archive/image?${new URLSearchParams({ item, name })}`; }
function key(value) { return plain(value).toLowerCase().slice(0, 180); }
function keys(value) { return (Array.isArray(value) ? value : value ? [value] : []).map(key).filter(Boolean); }

async function archiveItem(item, avoid) {
  const data = await fetchJson(`${ARCHIVE}/metadata/${encodeURIComponent(item)}`);
  const m = data.metadata, collectionKey = keys(m.collection)[0] || "", creatorKey = key(m.creator);
  if (avoid.avoidCollections.has(collectionKey) || avoid.avoidCreators.has(creatorKey)) return null;
  const files = data.files.filter(f => validName(f?.name) && f.private !== "true" &&
    Number(f.size) > 0 && Number(f.size) <= MAX_BYTES);
  const regular = files.filter(f => !/^__ia_thumb/i.test(f.name));
  const originals = regular.filter(f => f.source === "original");
  const pool = originals.length ? originals : regular.length ? regular : files;
  if (!pool.length) return null;
  const selected = random(pool);
  const original = selected.source === "original" ? selected :
    data.files.find(f => f.name === selected.original && validName(f.name)) || selected;
  const thumbnail = files.find(f => f.original === original.name && /thumb/i.test(f.name) &&
    Number(f.size) <= 3_000_000) || selected;
  const licenseUrl = safeUrl(m.licenseurl), rights = plain(m.license || m.rights);
  return { itemId: item, dedupeKey: `archive:${item}/${selected.name}`, idLabel: `ITEM ${item}`,
    sourceLabel: "Internet Archive", collectionKey, creatorKey,
    fileName: selected.name,
    mimeType: /\.png$/i.test(thumbnail.name) ? "image/png" : /\.webp$/i.test(thumbnail.name) ? "image/webp" : "image/jpeg",
    thumbnailUrl: imageUrl(item, thumbnail.name), originalUrl: fileUrl(item, original.name),
    sourceUrl: `${ARCHIVE}/details/${encodeURIComponent(item)}`,
    artist: plain(m.creator) || "Unknown",
    licenseName: rights ? rights.slice(0, 400) : licenseUrl ? "See license" : "Not specified — check item",
    licenseUrl };
}
async function archiveCandidate(avoid) {
  const url = new URL("/advancedsearch.php", ARCHIVE);
  url.searchParams.set("q", "mediatype:image");
  url.searchParams.set("rows", "50");
  url.searchParams.set("page", String(1 + Math.floor(Math.random() * 40)));
  url.searchParams.set("output", "json");
  for (const field of ["identifier", "collection", "creator"]) url.searchParams.append("fl[]", field);
  url.searchParams.append("sort[]", random(ORDERS));
  const groups = new Map();
  for (const doc of shuffle((await fetchJson(url))?.response?.docs || [])) {
    const item = String(doc?.identifier || "");
    if (!validItem(item) || avoid.excludeItems.has(item)) continue;
    const collection = keys(doc.collection)[0] || "", creator = key(doc.creator);
    if ((collection && avoid.avoidCollections.has(collection)) || (creator && avoid.avoidCreators.has(creator))) continue;
    const group = collection || `item:${item}`;
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push(item);
  }
  // Rotate collections before trying another image in the same collection.
  let itemError;
  const batches = shuffle([...groups.values()]);
  for (let round = 0; round < 12; round++) {
    for (const batch of batches) {
      const item = batch.shift();
      if (!item) continue;
      try {
        const candidate = await archiveItem(item, avoid);
        if (candidate) return candidate;
      } catch (error) {
        if (error.kind === "Rate Limit") throw error;
        itemError = error;
      }
    }
  }
  if (itemError) throw itemError;
  return null;
}
async function draw(source, avoid) {
  let lastError;
  for (let i = 0; i < 6; i++) {
    try {
      const candidate = source === "archive" ? await archiveCandidate(avoid) : await commonsCandidate();
      if (candidate && !avoid.excludeKeys.has(candidate.dedupeKey)) return candidate;
    } catch (error) {
      if (error.kind === "Rate Limit") throw error;
      lastError = error;
    }
  }
  throw lastError || failure("No Results", "Candidate selection");
}
function querySet(url, name) {
  return new Set(url.searchParams.getAll(name).map(v => v.slice(0, 240)).filter(Boolean).slice(0, 12));
}
async function archiveImage(url) {
  const item = url.searchParams.get("item") || "", name = url.searchParams.get("name") || "";
  if (!validItem(item) || !validName(name)) return response("Invalid image", 400);
  try {
    const upstream = await fetch(fileUrl(item, name), {
      headers: { Accept: "image/jpeg,image/png,image/webp", "User-Agent": AGENT },
      signal: AbortSignal.timeout(15000),
    });
    if (!upstream.ok) return response("Image unavailable", 502);
    const type = (upstream.headers.get("content-type") || "").split(";", 1)[0].toLowerCase();
    const size = Number(upstream.headers.get("content-length") || 0);
    if (!TYPES.has(type) || size > MAX_BYTES) {
      upstream.body?.cancel();
      return response("Unsupported image", 502);
    }
    return response(upstream.body, 200, { "Content-Type": type,
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800" });
  } catch { return response("Image unavailable", 502); }
}
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method !== "GET") return response("Method Not Allowed", 405, { Allow: "GET" });
    if (url.pathname === "/api/archive/image") return archiveImage(url);
    if (url.pathname === "/api/draw") {
      const source = url.searchParams.get("source") === "archive" ? "archive" : "commons";
      try {
        return json({ image: await draw(source, {
          excludeKeys: querySet(url, "exclude"), excludeItems: querySet(url, "avoidItem"),
          avoidCollections: querySet(url, "avoidCollection"), avoidCreators: querySet(url, "avoidCreator"),
        }) });
      } catch (error) {
        console.error(`Draw ${source} failed: ${error?.message || error}`);
        return json({ error: error.kind || "Unknown Error", step: error.step || "Draw",
          status: error.status }, error.kind === "Rate Limit" ? 429 : 502);
      }
    }
    if (url.pathname !== "/" && url.pathname !== "/index.html") return response("Not Found", 404);
    return response(INDEX_HTML, 200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store",
      "Content-Security-Policy": "default-src 'self'; img-src 'self' data: https://upload.wikimedia.org https://thumb.wikimedia.org; connect-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'self' https://chatgpt.com https://*.chatgpt.com",
      "Referrer-Policy": "no-referrer" });
  },
};
