export async function POST(req: Request) {
  const fail = (error: string, status: number) => Response.json({ error }, { status });
  const b = await req.json().catch(() => null);
  if (!b || b.company || !["name","email","subject","message"].every(k => typeof b[k] === "string" && b[k].trim() && b[k].length <= 3000) || !/^\S+@\S+\.\S+$/.test(b.email)) return fail("Invalid input", 400);
  const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = process.env;
  if (!key || !to || !from) return fail("Email is not configured", 503);
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, reply_to: b.email, subject: `Portfolio: ${b.subject}`, text: `${b.name} <${b.email}>\n\n${b.message}` }) });
  return r.ok ? Response.json({ ok: true }) : fail("Email service error", 502);
}
