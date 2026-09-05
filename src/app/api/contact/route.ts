import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, referenceUrl, details } = body;

    // Validate email
    if (!email || typeof email !== "string" || !email.includes("@") || !email.includes(".")) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid work email address." },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanRef = typeof referenceUrl === "string" ? referenceUrl.trim() : "";
    const cleanDetails = typeof details === "string" ? details.trim() : "";
    const recipientEmail = "hi@epicodeit.com";
    const apiKey = process.env.BREVO_API_KEY;

    // Sanitize values for HTML output
    const escapeHtml = (str: string) =>
      str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

    const safeEmail = escapeHtml(cleanEmail);
    const safeRef = escapeHtml(cleanRef);
    const safeDetails = escapeHtml(cleanDetails).replace(/\n/g, "<br>");
    const formattedDate = new Date().toUTCString();

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Project Quote Request</title>
</head>
<body style="margin: 0; padding: 32px 16px; background-color: #07090E; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #F0F6FC;">
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
    <tr>
      <td align="center">
        <table role="presentation" style="max-width: 580px; width: 100%; background: #0F141C; border: 1px solid rgba(25, 167, 206, 0.3); border-radius: 16px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.8);" border="0" cellspacing="0" cellpadding="0">
          <!-- Header Banner -->
          <tr>
            <td style="padding: 28px 32px; background: linear-gradient(135deg, #19A7CE 0%, #146C94 100%);">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <span style="display: inline-block; padding: 4px 10px; background: rgba(0,0,0,0.25); border-radius: 9999px; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #E8F9FD;">
                      New Lead &bull; epicodeit.com
                    </span>
                    <h1 style="margin: 10px 0 0; font-size: 22px; font-weight: 800; color: #FFFFFF; letter-spacing: -0.02em;">
                      Project Quote Request
                    </h1>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body Content -->
          <tr>
            <td style="padding: 32px;">
              <!-- Prospect Email Field -->
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 24px;">
                <tr>
                  <td style="padding-bottom: 6px;">
                    <span style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #19A7CE;">
                      Client Work Email
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style="background-color: #171E29; border: 1px solid #232D3D; border-radius: 10px; padding: 14px 16px;">
                    <a href="mailto:${safeEmail}" style="font-size: 16px; font-weight: 600; color: #5ED4FD; text-decoration: none;">
                      ${safeEmail}
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Reference / Inspiration URL -->
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 24px;">
                <tr>
                  <td style="padding-bottom: 6px;">
                    <span style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #19A7CE;">
                      Inspiration / Reference Website or App
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style="background-color: #171E29; border: 1px solid #232D3D; border-radius: 10px; padding: 14px 16px;">
                    ${
                      cleanRef
                        ? `<a href="${cleanRef.startsWith("http") ? safeRef : `https://${safeRef}`}" target="_blank" rel="noopener noreferrer" style="font-size: 15px; color: #FFFFFF; text-decoration: underline; word-break: break-all;">
                            ${safeRef}
                          </a>`
                        : `<span style="font-size: 14px; color: #8B949E; font-style: italic;">No reference URL provided</span>`
                    }
                  </td>
                </tr>
              </table>

              <!-- Project Details (Optional) -->
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 28px;">
                <tr>
                  <td style="padding-bottom: 6px;">
                    <span style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #19A7CE;">
                      Project Scope &amp; Details
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style="background-color: #171E29; border: 1px solid #232D3D; border-radius: 10px; padding: 14px 16px;">
                    ${
                      cleanDetails
                        ? `<div style="font-size: 14px; color: #E8F9FD; line-height: 1.6; white-space: pre-wrap;">${safeDetails}</div>`
                        : `<span style="font-size: 14px; color: #8B949E; font-style: italic;">No additional project details provided</span>`
                    }
                  </td>
                </tr>
              </table>

              <!-- Action button -->
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 28px;">
                <tr>
                  <td align="center">
                    <a href="mailto:${safeEmail}?subject=Re:%20Your%20Project%20Inquiry%20with%20Epicode&body=Hi,%0A%0AThank%20you%20for%20reaching%20out%20to%20Epicode!%20We%20received%20your%20request%20regarding:%20${encodeURIComponent(cleanRef)}.%0A%0A" style="display: inline-block; background-color: #19A7CE; color: #07090E; font-size: 14px; font-weight: 700; text-decoration: none; padding: 12px 28px; border-radius: 10px;">
                      Reply Directly to Client &rarr;
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Metadata Footer inside box -->
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="border-top: 1px solid #232D3D; padding-top: 20px;">
                <tr>
                  <td style="font-size: 12px; color: #8B949E; line-height: 1.6;">
                    <strong>Destination:</strong> ${recipientEmail}<br>
                    <strong>Timestamp:</strong> ${formattedDate}<br>
                    <strong>Status:</strong> Active via Cloudflare &amp; Brevo
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    const textContent = `New Project Quote Request from epicodeit.com\n\nClient Email: ${cleanEmail}\nReference: ${cleanRef || "None provided"}\nDetails: ${cleanDetails || "None provided"}\nTimestamp: ${formattedDate}\n\nReply directly to: ${cleanEmail}`;

    // If BREVO_API_KEY is configured, dispatch through Brevo Transactional Email API
    if (apiKey) {
      const brevoResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          accept: "application/json",
          "api-key": apiKey,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          sender: {
            name: "Epicode Website",
            email: recipientEmail,
          },
          to: [
            {
              email: recipientEmail,
              name: "Epicode Team",
            },
          ],
          replyTo: {
            email: cleanEmail,
            name: cleanEmail,
          },
          subject: `[New Lead] Quote Request from ${cleanEmail}`,
          htmlContent,
          textContent,
        }),
      });

      if (!brevoResponse.ok) {
        const errorData = await brevoResponse.json().catch(() => ({}));
        console.error("[Contact API] Brevo error:", errorData);
        return NextResponse.json(
          {
            success: false,
            error:
              (errorData as { message?: string })?.message ||
              "Brevo email dispatch failed. Please verify your Brevo API key.",
          },
          { status: brevoResponse.status || 500 }
        );
      }

      const brevoResult = await brevoResponse.json().catch(() => ({}));
      console.log("[Contact API] Successfully dispatched email via Brevo:", brevoResult);

      return NextResponse.json({
        success: true,
        message: "Your inquiry has been sent to hi@epicodeit.com! We will review and reply within 24 hours.",
      });
    }

    // If BREVO_API_KEY is not yet configured, log the submission gracefully
    console.warn(
      `[Contact API] BREVO_API_KEY environment variable is not set. Simulated delivery for:\nTo: ${recipientEmail}\nFrom: ${cleanEmail}\nRef: ${cleanRef}`
    );

    return NextResponse.json({
      success: true,
      simulated: true,
      message:
        "Your inquiry has been received for hi@epicodeit.com! (Set BREVO_API_KEY in environment to enable live dispatch)",
    });
  } catch (error) {
    console.error("[Contact API] Unhandled exception:", error);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred while processing your request. Please email us directly at hi@epicodeit.com.",
      },
      { status: 500 }
    );
  }
}
