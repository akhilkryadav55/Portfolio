const allowedDurations = new Set(["15 minutes", "30 minutes", "45 minutes", "60 minutes"]);
const allowedPlatforms = new Set(["Google Meet", "Microsoft Teams", "Zoom", "Slack", "Other"]);
const submissions = new Map<string, number[]>();

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 160;
}

function takeRateLimitToken(key: string) {
  const now = Date.now();
  const recent = (submissions.get(key) ?? []).filter((time) => now - time < 10 * 60 * 1000);
  if (recent.length >= 4) return false;
  recent.push(now);
  submissions.set(key, recent);
  return true;
}

export async function POST(request: Request) {
  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (declaredLength > 16_000) return Response.json({ error: "This request is too large." }, { status: 413 });

  let raw: Record<string, unknown>;
  try {
    raw = await request.json();
  } catch {
    return Response.json({ error: "Please submit the form again." }, { status: 400 });
  }

  // A filled honeypot is treated as a successful no-op so bots do not retry.
  if (clean(raw.website, 200)) return Response.json({ ok: true });

  const ip = clean(request.headers.get("x-forwarded-for")?.split(",")[0], 80) || "unknown";
  if (!takeRateLimitToken(ip)) {
    return Response.json({ error: "Too many requests. Please email me directly instead." }, { status: 429 });
  }

  const data = {
    name: clean(raw.name, 100),
    email: clean(raw.email, 160),
    organization: clean(raw.organization, 120),
    role: clean(raw.role, 120),
    purpose: clean(raw.purpose, 100),
    details: clean(raw.details, 4000),
    platform: clean(raw.platform, 40),
    otherPlatform: clean(raw.otherPlatform, 100),
    date: clean(raw.date, 10),
    time: clean(raw.time, 5),
    timezone: clean(raw.timezone, 80),
    duration: clean(raw.duration, 20),
    referenceUrl: clean(raw.referenceUrl, 500),
  };

  if (!data.name || !validEmail(data.email) || !data.organization || !data.purpose || !data.details || !data.date || !data.time || !data.timezone) {
    return Response.json({ error: "Please complete the required fields with valid details." }, { status: 400 });
  }
  if (!allowedPlatforms.has(data.platform) || (data.platform === "Other" && !data.otherPlatform)) {
    return Response.json({ error: "Please choose a meeting platform." }, { status: 400 });
  }
  if (!allowedDurations.has(data.duration)) {
    return Response.json({ error: "Please choose a valid meeting length." }, { status: 400 });
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date) || !/^\d{2}:\d{2}$/.test(data.time)) {
    return Response.json({ error: "Please choose a valid date and time." }, { status: 400 });
  }
  if (data.referenceUrl) {
    try { new URL(data.referenceUrl); } catch { return Response.json({ error: "Please enter a complete link or leave that field blank." }, { status: 400 }); }
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.APPOINTMENT_TO_EMAIL || "akhilkumaryadav55@gmail.com";
  if (!apiKey || !from) {
    return Response.json({ error: "Meeting notifications are not configured yet. Please email me directly." }, { status: 503 });
  }

  const platform = data.platform === "Other" ? data.otherPlatform : data.platform;
  const text = [
    "New portfolio meeting request",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Organization: ${data.organization}`,
    `Role: ${data.role || "Not provided"}`,
    `Topic: ${data.purpose}`,
    `Preferred meeting platform: ${platform}`,
    `Requested time: ${data.date} at ${data.time} (${data.timezone})`,
    `Duration: ${data.duration}`,
    `Reference: ${data.referenceUrl || "Not provided"}`,
    "",
    "Details:",
    data.details,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `Portfolio meeting request — ${data.name}`,
        text,
      }),
      cache: "no-store",
    });
    if (!response.ok) {
      return Response.json({ error: "The email service could not accept this request. Please email me directly." }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "The email service is temporarily unavailable. Please email me directly." }, { status: 502 });
  }
}
