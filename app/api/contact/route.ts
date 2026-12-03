import nodemailer from "nodemailer";

const MAX = { name: 120, email: 200, subject: 200, message: 5000 };

/* Very small in-memory throttle: 5 messages per 10 minutes per IP (per server instance). */
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();
const clean = (v: unknown) => (typeof v === "string" ? v.trim() : "");

function bad(error: string, status = 400) {
  return Response.json({ ok: false, error }, { status });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return bad("Invalid request.");
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success to bots.
  if (clean(body.website)) return Response.json({ ok: true });

  const name = oneLine(clean(body.name));
  const email = oneLine(clean(body.email));
  const subject = oneLine(clean(body.subject));
  const message = clean(body.message);

  if (!name || !email || !message) return bad("Please fill in your name, email address and message.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad("Please enter a valid email address.");
  if (
    name.length > MAX.name ||
    email.length > MAX.email ||
    subject.length > MAX.subject ||
    message.length > MAX.message
  ) {
    return bad("One of the fields is too long.");
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return bad("Too many messages. Please try again in a few minutes.", 429);

  const { MAIL_HOST, MAIL_PORT, MAIL_USER, MAIL_PASSWORD, MAIL_FROM, CONTACT_TO } = process.env;
  if (!MAIL_HOST || !MAIL_USER || !MAIL_PASSWORD || !MAIL_FROM) {
    console.error("[contact] Mail environment variables are missing.");
    return bad("The message service is not configured yet.", 500);
  }

  const port = Number(MAIL_PORT) || 587;
  const transporter = nodemailer.createTransport({
    host: MAIL_HOST,
    port,
    secure: port === 465,
    auth: { user: MAIL_USER, pass: MAIL_PASSWORD },
  });

  const title = subject || "New message";
  try {
    await transporter.sendMail({
      from: { name: "HIG Website", address: MAIL_FROM },
      to: CONTACT_TO || MAIL_FROM,
      replyTo: { name, address: email },
      subject: `[HIG Contact] ${title}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "(none)"}\n\n${message}`,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#111">
<p><strong>Name:</strong> ${esc(name)}<br><strong>Email:</strong> ${esc(email)}<br><strong>Subject:</strong> ${esc(subject || "(none)")}</p>
<p style="white-space:pre-wrap">${esc(message)}</p></div>`,
    });
  } catch (err) {
    console.error("[contact] Sending failed:", err instanceof Error ? err.message : err);
    return bad("We could not send your message right now. Please try again later.", 502);
  }

  return Response.json({ ok: true });
}
