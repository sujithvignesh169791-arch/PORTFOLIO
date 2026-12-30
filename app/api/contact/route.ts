import { NextResponse } from "next/server";
import { PERSON } from "@/lib/site";

type ContactBody = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: ContactBody;
  try {
    body = (await req.json()) as ContactBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const subject = (body.subject ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2) {
    return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please enter a message of at least 10 characters." },
      { status: 400 }
    );
  }

  const finalSubject = subject || `Portfolio Inquiry from ${name}`;
  const mailtoUrl = `mailto:${PERSON.email}?subject=${encodeURIComponent(
    finalSubject
  )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    return NextResponse.json(
      {
        ok: false,
        fallbackRequired: true,
        mailtoUrl,
        reason:
          "Server email transport credentials (RESEND_API_KEY) are not configured on this environment. Use your email client fallback below to send directly.",
      },
      { status: 200 }
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
        to: [PERSON.email],
        reply_to: email,
        subject: finalSubject,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          ok: false,
          fallbackRequired: true,
          mailtoUrl,
          reason: `Email delivery provider returned status ${res.status}. Please use the email client fallback.`,
        },
        { status: 200 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "email_delivered",
      message: "Message sent directly to Sujithkumar P.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        fallbackRequired: true,
        mailtoUrl,
        reason: "Unable to reach email service. Please use your email client fallback.",
      },
      { status: 200 }
    );
  }
}
