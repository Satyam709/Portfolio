import nodemailer from "nodemailer";
import { profile } from "@/data/portfolio";

export const runtime = "nodejs";

const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Send the form as JSON." }, { status: 400 });
  }

  // bots fill every field, people never see this one
  if (clean(body.company, 200)) return Response.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const message = clean(body.message, 5000);

  if (!name || !message) return Response.json({ error: "Add your name and a message." }, { status: 400 });
  if (!isEmail(email)) return Response.json({ error: "That email address doesn't look right." }, { status: 400 });

  // the Vercel project already has these from the previous site, in lowercase
  const user = process.env.NODE_EMAIL ?? process.env.node_email;
  const pass = process.env.NODE_PASSWORD ?? process.env.node_password;
  if (!user || !pass) {
    return Response.json(
      { error: `The form isn't set up yet. Email ${profile.email} directly.` },
      { status: 503 },
    );
  }

  try {
    const transporter = nodemailer.createTransport({ service: "Gmail", auth: { user, pass } });
    await transporter.sendMail({
      from: `Portfolio <${user}>`,
      to: profile.email,
      replyTo: `${name} <${email}>`,
      subject: `Portfolio message from ${name}`,
      text: `${message}\n\nFrom: ${name} <${email}>`,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("contact: send failed", err);
    return Response.json(
      { error: `Couldn't send right now. Email ${profile.email} directly.` },
      { status: 502 },
    );
  }
}
