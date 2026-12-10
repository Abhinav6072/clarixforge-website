import nodemailer from "nodemailer";

export async function sendNotificationEmail(subject: string, textBody: string): Promise<boolean> {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.NOTIFY_TO_EMAIL || user;

  if (!user || !pass || !to) {
    console.info("[mailer] SMTP credentials not configured; skipped email delivery:", subject);
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.zoho.in",
      port: Number(process.env.SMTP_PORT || 465),
      secure: process.env.SMTP_SECURE !== "false",
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"ClarixForge Website" <${user}>`,
      to,
      subject,
      text: textBody,
    });
    return true;
  } catch (err) {
    console.error("[mailer] Failed to send notification email:", err);
    return false;
  }
}
