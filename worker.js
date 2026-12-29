/**
 * Podcast RSS – Universal Audio Downloader
 * Cloudflare Worker CORS Proxy
 *
 * - Επιτρέπει το fetch RSS feeds και MP3/Audio streams χωρίς CORS errors.
 * - Περιλαμβάνει βασική προστασία κατά της κατάχρησης (only http/https, origin check, rate limit).
 */

const ALLOWED_ORIGINS = [
  "*", // Άλλαξέ το στο GitHub Pages URL σου π.χ. "https://<username>.github.io" για μέγιστη ασφάλεια
];

// Προαιρετικό όριο μεγέθους (π.χ. 250MB ανά αρχείο) για προστασία bandwidth
const MAX_CONTENT_LENGTH = 250 * 1024 * 1024;

// --- ΗΜΕΡΗΣΙΟ & ΩΡΙΑΙΟ ΟΡΙΟ (RATE LIMIT) ---
// Προστατεύει το κοινό quota (100.000/ημέρα) του Cloudflare λογαριασμού σου
const DAILY_LIMIT_PER_IP = 300;   // Μέγιστος αριθμός requests ανά χρήστη/IP την ημέρα
const GLOBAL_DAILY_LIMIT = 20000; // Μέγιστο σύνολο requests την ημέρα για ΟΛΗ την εφαρμογή
const ipHits = new Map();
let globalHits = { day: new Date().toISOString().slice(0, 10), count: 0 };

function checkRateLimit(request) {
  const today = new Date().toISOString().slice(0, 10);
  if (globalHits.day !== today) {
    globalHits = { day: today, count: 0 };
    ipHits.clear();
  }

  if (globalHits.count >= GLOBAL_DAILY_LIMIT) {
    return { allowed: false, reason: "Daily app limit reached. Try again tomorrow." };
  }

  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const current = ipHits.get(ip) || 0;
  if (current >= DAILY_LIMIT_PER_IP) {
    return { allowed: false, reason: `Daily limit per user (${DAILY_LIMIT_PER_IP} requests) reached.` };
  }

  ipHits.set(ip, current + 1);
  globalHits.count += 1;
  return { allowed: true };
}

export default {
  async fetch(request, env) {
    // Handle CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405, headers: corsHeaders(request) });
    }

    // Έλεγχος rate limit πριν από κάθε upstream fetch
    const rate = checkRateLimit(request);
    if (!rate.allowed) {
      return jsonResponse({ error: rate.reason }, 429, request);
    }

    const reqUrl = new URL(request.url);
    const targetUrl = reqUrl.searchParams.get("url");

    if (!targetUrl) {
      return jsonResponse({ error: "Missing ?url= parameter" }, 400, request);
    }

    let parsedTarget;
    try {
      parsedTarget = new URL(targetUrl);
      if (parsedTarget.protocol !== "http:" && parsedTarget.protocol !== "https:") {
        throw new Error("Invalid protocol");
      }
    } catch {
      return jsonResponse({ error: "Invalid target URL" }, 400, request);
    }

    try {
      const upstream = await fetch(parsedTarget.toString(), {
        method: request.method,
        headers: {
          "User-Agent": "PodcastUniversalDownloader/1.0 (+https://github.com)",
          "Accept": request.headers.get("Accept") || "*/*",
        },
        redirect: "follow",
      });

      const contentLength = parseInt(upstream.headers.get("content-length") || "0", 10);
      if (contentLength > MAX_CONTENT_LENGTH) {
        return jsonResponse({ error: "File exceeds maximum allowed size (250MB)." }, 413, request);
      }

      const headers = new Headers(upstream.headers);
      const cors = corsHeaders(request);
      Object.entries(cors).forEach(([k, v]) => headers.set(k, v));

      return new Response(upstream.body, {
        status: upstream.status,
        statusText: upstream.statusText,
        headers,
      });
    } catch (err) {
      return jsonResponse({ error: "Upstream fetch failed", details: String(err.message || err) }, 502, request);
    }
  },
};

function corsHeaders(request) {
  const origin = request.headers.get("Origin") || "*";
  const allowOrigin = ALLOWED_ORIGINS.includes("*") || ALLOWED_ORIGINS.includes(origin)
    ? origin
    : ALLOWED_ORIGINS[0];

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Expose-Headers": "Content-Length, Content-Type",
    "Cache-Control": "public, max-age=300",
  };
}

function jsonResponse(data, status, request) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders(request),
    },
  });
}