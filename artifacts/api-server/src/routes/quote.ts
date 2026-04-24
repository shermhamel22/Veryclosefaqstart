import { Router, type IRouter } from "express";
import { Resend } from "resend";

const router: IRouter = Router();

const resendApiKey = process.env.RESEND_API_KEY;
if (!resendApiKey) {
  throw new Error("RESEND_API_KEY environment variable is required");
}

const resend = new Resend(resendApiKey);

const FROM_ADDRESS =
  process.env.RESEND_FROM_ADDRESS ||
  "Elite Painting Solutions <onboarding@resend.dev>";
const TO_ADDRESS =
  process.env.CONTACT_EMAIL || "hello@elitepaintingsolutions.com";

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

router.post("/quote", async (req, res) => {
  try {
    const { name, phone, message, source } = req.body ?? {};

    if (
      typeof name !== "string" ||
      typeof phone !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !phone.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({
        error: "Name, phone, and message are required.",
      });
    }

    const cleanName = name.trim().slice(0, 200);
    const cleanPhone = phone.trim().slice(0, 50);
    const cleanMessage = message.trim().slice(0, 5000);
    const cleanSource =
      typeof source === "string" ? source.trim().slice(0, 100) : "Website";

    const subject = `New Quote Request — ${cleanName}`;

    const text = [
      "New quote request from the Elite Painting Solutions website",
      "",
      `Name:    ${cleanName}`,
      `Phone:   ${cleanPhone}`,
      `Source:  ${cleanSource}`,
      "",
      "Project details:",
      cleanMessage,
      "",
      "— Sent automatically by your website",
    ].join("\n");

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #111;">
        <div style="background: #C92F2F; color: #fff; padding: 20px 24px; border-radius: 12px 12px 0 0;">
          <h1 style="margin: 0; font-size: 22px; font-weight: 800; letter-spacing: 0.5px;">NEW QUOTE REQUEST</h1>
          <p style="margin: 6px 0 0; opacity: 0.9; font-size: 13px;">Elite Painting Solutions</p>
        </div>
        <div style="background: #fff; border: 1px solid #e5e5e5; border-top: 0; border-radius: 0 0 12px 12px; padding: 24px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 15px;">
            <tr>
              <td style="padding: 8px 0; color: #666; width: 90px; font-weight: 600;">Name</td>
              <td style="padding: 8px 0; color: #111;">${escapeHtml(cleanName)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666; font-weight: 600;">Phone</td>
              <td style="padding: 8px 0;">
                <a href="tel:${escapeHtml(cleanPhone.replace(/[^\d+]/g, ""))}" style="color: #C92F2F; text-decoration: none; font-weight: 600;">
                  ${escapeHtml(cleanPhone)}
                </a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666; font-weight: 600;">Source</td>
              <td style="padding: 8px 0; color: #111;">${escapeHtml(cleanSource)}</td>
            </tr>
          </table>
          <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee;">
            <p style="margin: 0 0 8px; color: #666; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Project Details</p>
            <p style="margin: 0; white-space: pre-wrap; line-height: 1.6; color: #111;">${escapeHtml(cleanMessage)}</p>
          </div>
        </div>
        <p style="margin: 16px 0 0; color: #999; font-size: 12px; text-align: center;">Sent automatically from your website contact form</p>
      </div>
    `;

    const { data, error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: [TO_ADDRESS],
      subject,
      text,
      html,
    });

    if (error) {
      req.log?.error({ err: error }, "Resend error");
      return res.status(502).json({
        error:
          "We couldn't send your request right now. Please call (555) 248-7390 and we'll help you immediately.",
      });
    }

    res.json({ ok: true, id: data?.id });
  } catch (err) {
    req.log?.error({ err }, "Quote submission failed");
    res.status(500).json({
      error:
        "Something went wrong sending your request. Please call (555) 248-7390 and we'll help you immediately.",
    });
  }
});

export default router;
