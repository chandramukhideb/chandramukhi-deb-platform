/**
 * CLOUDFLARE WORKER — SECURE API PROXY FOR CHANDRAMUKHI DEB PLATFORM
 * Keeps Gemini/Groq API keys & Razorpay webhook secrets completely off the frontend.
 *
 * Environment Secrets (set via `wrangler secret put`):
 * - GEMINI_API_KEY (Free-tier Google AI Studio key)
 * - RAZORPAY_WEBHOOK_SECRET (Optional, if Razorpay is enabled later)
 * - SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY (Optional, for webhook verification)
 */

const ALLOWED_ORIGINS = [
  "https://chandramukhi-deb.pages.dev",
  "https://chandramukhideb.blogspot.com",
  "http://localhost:8080",
  "http://127.0.0.1:8080"
];

function corsHeaders(origin) {
  const allow = ALLOWED_ORIGINS.includes(origin) ? origin : "*";
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Razorpay-Signature",
    "Content-Type": "application/json"
  };
}

async function handleAIChat(request, env, origin) {
  const body = await request.json().catch(() => null);
  if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
    return new Response(JSON.stringify({ error: "Invalid chat payload" }), {
      status: 400,
      headers: corsHeaders(origin)
    });
  }

  if (!env.GEMINI_API_KEY) {
    return new Response(
      JSON.stringify({
        error: "GEMINI_API_KEY secret is not configured in Cloudflare Worker yet."
      }),
      { status: 503, headers: corsHeaders(origin) }
    );
  }

  const systemText = String(body.systemPrompt || "").slice(0, 3000);
  const contents = body.messages.slice(-8).map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: String(m.content || "").slice(0, 1500) }]
  }));

  const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${env.GEMINI_API_KEY}`;
  const resp = await fetch(geminiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: systemText ? { parts: [{ text: systemText }] } : undefined,
      contents,
      generationConfig: { temperature: 0.7, maxOutputTokens: 450 }
    })
  });

  if (!resp.ok) {
    return new Response(JSON.stringify({ error: "Upstream AI provider error" }), {
      status: 502,
      headers: corsHeaders(origin)
    });
  }

  const data = await resp.json();
  const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Namaste. Could you rephrase your reflection?";
  return new Response(JSON.stringify({ reply }), { status: 200, headers: corsHeaders(origin) });
}

async function verifyHmacSha256(secret, rawBody, signatureHex) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuf = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(rawBody));
  const computed = Array.from(new Uint8Array(sigBuf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return computed === signatureHex;
}

async function handleRazorpayWebhook(request, env, origin) {
  if (!env.RAZORPAY_WEBHOOK_SECRET || !env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
    return new Response(JSON.stringify({ error: "Payment webhook not configured" }), {
      status: 503,
      headers: corsHeaders(origin)
    });
  }

  const sig = request.headers.get("X-Razorpay-Signature") || "";
  const rawBody = await request.text();
  const valid = await verifyHmacSha256(env.RAZORPAY_WEBHOOK_SECRET, rawBody, sig);
  if (!valid) {
    return new Response(JSON.stringify({ error: "Invalid webhook signature" }), {
      status: 401,
      headers: corsHeaders(origin)
    });
  }

  const evt = JSON.parse(rawBody);
  if (evt.event === "payment.captured") {
    const pay = evt.payload?.payment?.entity;
    await fetch(`${env.SUPABASE_URL.replace(/\/$/, "")}/rest/v1/contributions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
        Prefer: "resolution=ignore-duplicates"
      },
      body: JSON.stringify({
        supporter_name: pay?.notes?.name || "Well-Wisher",
        supporter_email: pay?.email || null,
        amount_inr: (pay?.amount || 0) / 100,
        currency: pay?.currency || "INR",
        payment_method: "Razorpay",
        gateway_payment_id: pay?.id,
        message: pay?.notes?.message || null,
        status: "approved",
        verified_at: new Date().toISOString()
      })
    });
  }

  return new Response(JSON.stringify({ ok: true }), { status: 200, headers: corsHeaders(origin) });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    if (url.pathname === "/api/health") {
      return new Response(JSON.stringify({ status: "ok", service: "chandramukhi-deb-worker" }), {
        status: 200,
        headers: corsHeaders(origin)
      });
    }
    if (url.pathname === "/api/chat" && request.method === "POST") {
      return handleAIChat(request, env, origin);
    }
    if (url.pathname === "/api/razorpay-webhook" && request.method === "POST") {
      return handleRazorpayWebhook(request, env, origin);
    }

    return new Response(JSON.stringify({ error: "Not found" }), { status: 404, headers: corsHeaders(origin) });
  }
};
