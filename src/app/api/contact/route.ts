import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { sendContactEmail } from "@/lib/email";

// Simple in-memory rate limiter per IP for spam protection
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          message: "Too many requests. Please wait a few minutes or reach out via WhatsApp or email.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot check: silently reject bots without sending email
    if (typeof body?.companyWebsite === "string" && body.companyWebsite.trim().length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Unable to process submission.",
        },
        { status: 400 }
      );
    }

    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          ok: false,
          message: firstIssue?.message || "Please check the form fields and try again.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const result = await sendContactEmail(parsed.data);

    if (!result.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: result.configured,
          message: result.message,
        },
        { status: result.configured ? 502 : 503 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        configured: true,
        message: result.message,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid request payload. Please try again.",
      },
      { status: 400 }
    );
  }
}
