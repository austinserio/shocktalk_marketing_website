import { getCloudflareContext } from "@opennextjs/cloudflare";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

const FROM = {
  email: "forms@shocktalk.io",
  name: "ShockTalk Support Form",
} as const;

const MAX_LEN = {
  name: 100,
  email: 254,
  message: 5000,
} as const;

type Body = {
  fname?: string;
  lname?: string;
  email?: string;
  message?: string;
  /** Honeypot — must stay empty. */
  company?: string;
};

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\0/g, "").trim().slice(0, max);
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bots fill hidden fields; succeed quietly so they don't retry.
  if (clean(body.company, 200)) {
    return Response.json({ ok: true });
  }

  const fname = clean(body.fname, MAX_LEN.name);
  const lname = clean(body.lname, MAX_LEN.name);
  const email = clean(body.email, MAX_LEN.email);
  const message = clean(body.message, MAX_LEN.message);
  const name = `${fname} ${lname}`.trim();

  if (!fname || !lname || !email || !message) {
    return Response.json({ error: "All fields are required." }, { status: 400 });
  }
  if (!isEmail(email)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const { env } = await getCloudflareContext({ async: true });
  if (!env.EMAIL) {
    return Response.json(
      { error: "Email is not configured on this deployment." },
      { status: 503 },
    );
  }

  const text = [
    message,
    "",
    `— ${name}`,
    email,
  ].join("\n");

  const html = `
    <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
    <p>— ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
  `.trim();

  try {
    await env.EMAIL.send({
      to: site.email,
      from: FROM,
      replyTo: { email, name },
      subject: `Support request from ${name}`,
      text,
      html,
    });
  } catch (error) {
    console.error("support form send failed", error);
    return Response.json(
      { error: "Could not send your message. Please email connect@shocktalk.io." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
