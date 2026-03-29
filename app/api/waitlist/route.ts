import { NextRequest, NextResponse } from "next/server";

// Waitlist API route
// Stores signups in-memory for now; replace with DB (Supabase/Postgres) or Mailchimp API
// before production launch. See ENV vars:
//   MAILCHIMP_API_KEY, MAILCHIMP_LIST_ID, MAILCHIMP_DC
//   OR SUPABASE_URL, SUPABASE_SERVICE_KEY

const signups: Array<{ email: string; name: string; persona: string; ts: string }> = [];

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: NextRequest) {
  let body: { email?: string; name?: string; persona?: string };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { email, name = "", persona = "" } = body;

  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
  }

  const normalized = email.toLowerCase().trim();

  // Deduplicate
  if (signups.some((s) => s.email === normalized)) {
    return NextResponse.json({ message: "Already on the list", alreadyExists: true }, { status: 200 });
  }

  // Try Mailchimp if configured
  const mailchimpKey = process.env.MAILCHIMP_API_KEY;
  const mailchimpList = process.env.MAILCHIMP_LIST_ID;
  const mailchimpDc = process.env.MAILCHIMP_DC;

  if (mailchimpKey && mailchimpList && mailchimpDc) {
    try {
      const mcRes = await fetch(
        `https://${mailchimpDc}.api.mailchimp.com/3.0/lists/${mailchimpList}/members`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${mailchimpKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email_address: normalized,
            status: "pending", // double opt-in
            merge_fields: {
              FNAME: name,
              PERSONA: persona,
            },
            tags: [persona || "waitlist"],
          }),
        }
      );

      if (!mcRes.ok) {
        const err = await mcRes.json().catch(() => ({}));
        // 400 with "Member Exists" is OK
        if (err.title !== "Member Exists") {
          console.error("Mailchimp error:", err);
        }
      }
    } catch (err) {
      console.error("Mailchimp request failed:", err);
      // Don't fail the signup — fall through to in-memory store
    }
  }

  // Always store locally as backup / fallback
  signups.push({ email: normalized, name, persona, ts: new Date().toISOString() });

  console.log(`[waitlist] New signup: ${normalized} | persona: ${persona || "none"} | total: ${signups.length}`);

  return NextResponse.json({ message: "Joined successfully" }, { status: 200 });
}

// Admin endpoint: GET /api/waitlist (protect with secret in production)
export async function GET(request: NextRequest) {
  const secret = process.env.ADMIN_SECRET;
  const auth = request.headers.get("x-admin-secret");

  if (secret && auth !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    count: signups.length,
    signups: signups.map((s) => ({ ...s, email: s.email.replace(/(?<=.{3}).(?=.*@)/, "*") })),
  });
}
