import { NextResponse } from "next/server";

const MIN_SUBMIT_MS = 3000;

type LeadPayload = {
  name: string;
  contact: string;
  grade: string;
  subject: string;
  message: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  referrer: string;
};

const toText = (value: FormDataEntryValue | null) =>
  typeof value === "string" ? value.trim() : "";

const slackFormat = (payload: LeadPayload) => {
  return [
    "[꿈꾸는 학원] 신규 상담 문의",
    `- 이름(학생명): ${payload.name}`,
    `- 연락처: ${payload.contact}`,
    `- 학년: ${payload.grade}`,
    `- 과목: ${payload.subject}`,
    `- 문의 내용: ${payload.message}`,
    `- UTM Source: ${payload.utm_source || "-"}`,
    `- UTM Medium: ${payload.utm_medium || "-"}`,
    `- UTM Campaign: ${payload.utm_campaign || "-"}`,
    `- UTM Content: ${payload.utm_content || "-"}`,
    `- UTM Term: ${payload.utm_term || "-"}`,
    `- Referrer: ${payload.referrer || "-"}`,
  ].join("\n");
};

const sendSlack = async (payload: LeadPayload) => {
  const webhook = process.env.SLACK_WEBHOOK_URL;
  if (!webhook) {
    return false;
  }

  const response = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: slackFormat(payload) }),
  });

  if (!response.ok) {
    throw new Error("Slack webhook request failed");
  }

  return true;
};

const sendEmailWithResend = async (payload: LeadPayload) => {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;

  if (!apiKey || !to) {
    return false;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "lead@updates.local",
      to: [to],
      subject: `[꿈꾸는 학원] 신규 상담 문의 - ${payload.name}`,
      text: slackFormat(payload),
    }),
  });

  if (!response.ok) {
    throw new Error("Resend email request failed");
  }

  return true;
};

export async function POST(request: Request) {
  const formData = await request.formData();

  const honeypot = toText(formData.get("website"));
  const startedAt = Number(toText(formData.get("startedAt")));
  const now = Date.now();

  if (honeypot) {
    return NextResponse.redirect(new URL("/?sent=1#contact", request.url), 303);
  }

  if (!startedAt || Number.isNaN(startedAt) || now - startedAt < MIN_SUBMIT_MS) {
    return NextResponse.json({ ok: false, error: "invalid_submission" }, { status: 400 });
  }

  const payload: LeadPayload = {
    name: toText(formData.get("name")),
    contact: toText(formData.get("contact")),
    grade: toText(formData.get("grade")),
    subject: toText(formData.get("subject")),
    message: toText(formData.get("message")),
    utm_source: toText(formData.get("utm_source")),
    utm_medium: toText(formData.get("utm_medium")),
    utm_campaign: toText(formData.get("utm_campaign")),
    utm_content: toText(formData.get("utm_content")),
    utm_term: toText(formData.get("utm_term")),
    referrer: toText(formData.get("referrer")),
  };

  if (
    payload.name.length < 2 ||
    payload.contact.length < 8 ||
    payload.grade.length < 1 ||
    payload.subject.length < 1 ||
    payload.message.length < 10
  ) {
    return NextResponse.json({ ok: false, error: "validation_failed" }, { status: 400 });
  }

  try {
    const sentSlack = await sendSlack(payload);
    const sentEmail = sentSlack ? false : await sendEmailWithResend(payload);

    if (!sentSlack && !sentEmail) {
      console.log("[lead:fallback]", {
        name: payload.name,
        grade: payload.grade,
        subject: payload.subject,
        messageLength: payload.message.length,
        utm_source: payload.utm_source,
        utm_medium: payload.utm_medium,
        utm_campaign: payload.utm_campaign,
      });
    }
  } catch (error) {
    console.error("[lead:send_failed]", error);
  }

  return NextResponse.redirect(new URL("/?sent=1#contact", request.url), 303);
}
