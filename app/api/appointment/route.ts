import { NextResponse } from "next/server";
import { Resend } from "resend";
import { appointmentSchema } from "@/lib/schema";
import { clinicConfig } from "@/lib/clinicConfig";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = appointmentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid appointment data", issues: parsed.error.flatten() }, { status: 400 });
  }

  const data = parsed.data;
  const ownerEmail = process.env.OWNER_EMAIL || clinicConfig.ownerEmail;
  const apiKey = process.env.RESEND_API_KEY;

  if (apiKey) {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: "Clinic Website <onboarding@resend.dev>",
      to: ownerEmail,
      subject: `New appointment: ${data.service}`,
      html: emailShell(`
        <h2>New appointment request</h2>
        <p><strong>Patient name:</strong> ${safe(data.fullName)}</p>
        <p><strong>Phone:</strong> ${safe(data.phone)}</p>
        <p><strong>Email:</strong> ${safe(data.email || "Not shared")}</p>
        <p><strong>Age:</strong> ${safe(data.age || "Not shared")}</p>
        <p><strong>Gender:</strong> ${safe(data.gender || "Not shared")}</p>
        <p><strong>Service:</strong> ${safe(data.service)}</p>
        <p><strong>Doctor:</strong> ${safe(data.doctor || "Any available doctor")}</p>
        <p><strong>Date:</strong> ${safe(data.date)}</p>
        <p><strong>Time:</strong> ${safe(data.time)}</p>
        <p><strong>Symptoms/message:</strong> ${safe(data.message || "Not shared")}</p>
      `)
    });
  }

  return NextResponse.json({ ok: true, emailSent: Boolean(apiKey) });
}

function emailShell(content: string) {
  return `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#102033;max-width:640px">${content}</div>`;
}

function safe(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char] || char);
}
