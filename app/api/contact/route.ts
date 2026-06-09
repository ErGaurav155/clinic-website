import { NextResponse } from "next/server";
import { Resend } from "resend";
import { clinicConfig } from "@/lib/clinicConfig";
import { contactSchema } from "@/lib/schema";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid contact data", issues: parsed.error.flatten() }, { status: 400 });
  }

  const data = parsed.data;
  const ownerEmail = process.env.OWNER_EMAIL || clinicConfig.ownerEmail;
  const apiKey = process.env.RESEND_API_KEY;

  if (apiKey) {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: "Clinic Website <onboarding@resend.dev>",
      to: ownerEmail,
      subject: `New clinic enquiry: ${data.requirement}`,
      html: `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#102033;max-width:640px">
        <h2>New contact enquiry</h2>
        <p><strong>Name:</strong> ${safe(data.name)}</p>
        <p><strong>Phone:</strong> ${safe(data.phone)}</p>
        <p><strong>Email:</strong> ${safe(data.email || "Not shared")}</p>
        <p><strong>Requirement:</strong> ${safe(data.requirement)}</p>
        <p><strong>Message:</strong> ${safe(data.message)}</p>
      </div>`
    });
  }

  return NextResponse.json({ ok: true, emailSent: Boolean(apiKey) });
}

function safe(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char] || char);
}
