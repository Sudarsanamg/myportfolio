import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  subject?: unknown;
  website?: unknown;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const rateLimit = new Map<string, { count: number; resetAt: number }>();

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const windowMs = 60_000;
  const maxRequests = 5;
  const entry = rateLimit.get(ip);

  if (!entry || entry.resetAt < now) {
    rateLimit.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }

  entry.count += 1;
  return entry.count > maxRequests;
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      request.headers.get("x-real-ip") ??
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many messages. Please try again in a minute." },
        { status: 429 }
      );
    }

    const payload = (await request.json()) as ContactPayload;

    if (text(payload.website)) {
      return NextResponse.json({ ok: true });
    }

    const name = text(payload.name);
    const email = text(payload.email);
    const message = text(payload.message);
    const subject = text(payload.subject) || "Portfolio enquiry";

    if (!name || name.length > 120) {
      return NextResponse.json(
        { ok: false, error: "Please add a valid name." },
        { status: 400 }
      );
    }

    if (!emailPattern.test(email) || email.length > 254) {
      return NextResponse.json(
        { ok: false, error: "Please add a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 5000) {
      return NextResponse.json(
        { ok: false, error: "Please add a message between 10 and 5000 characters." },
        { status: 400 }
      );
    }

    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const receiver = process.env.CONTACT_RECEIVER_EMAIL ?? user;

    if (!user || !pass || !receiver) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email is not configured yet. Please reach out using the direct address.",
        },
        { status: 503 }
      );
    }

    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT ?? 465);

    const transporter = host
      ? nodemailer.createTransport({
          host,
          port,
          secure: process.env.SMTP_SECURE !== "false",
          auth: { user, pass },
        })
      : nodemailer.createTransport({
          service: "gmail",
          auth: { user, pass },
        });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

    await transporter.sendMail({
      from: `"Portfolio contact" <${user}>`,
      to: receiver,
      replyTo: email,
      subject: `[Portfolio] ${subject} — ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#111">
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="border:none;border-top:1px solid #ddd" />
          <p>${safeMessage}</p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact route failed:", error);
    return NextResponse.json(
      { ok: false, error: "The message could not be sent. Please email me directly." },
      { status: 500 }
    );
  }
}
