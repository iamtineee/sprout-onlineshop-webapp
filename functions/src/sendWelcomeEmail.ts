import {onDocumentCreated} from "firebase-functions/v2/firestore";
import nodemailer from "nodemailer";
import * as dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendWelcomeEmail = onDocumentCreated(
  {
    document: "waitlist/{docId}",
  },
  async (event) => {
    const data = event.data?.data();
    if (!data?.email) return;

    try {
      await transporter.sendMail({
        from: "SPROUT <sprout.weartogrow@gmail.com>",
        to: data.email,
        subject: "You found the secret 🌱",
        /* eslint-disable max-len */
        html: `
<body style="margin:0;padding:0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;
  background:#f6f5f3;color:#1a1a1a;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center" style="padding:40px 20px;">
        <table width="600" cellpadding="0" cellspacing="0"
          style="background:#fff;border-radius:12px;overflow:hidden;
          box-shadow:0 8px 24px rgba(0,0,0,0.05);">
          
          <!-- HEADER -->
          <tr>
            <td align="center" style="padding:40px 20px;">
              <img src="https://sproutwearph.web.app/sprout-logo-2.png"
                alt="Seedling" width="100" style="margin-bottom:16px;">
              <h1 style="margin:0;font-size:28px;font-weight:700;color:#1a1a1a;">
                You found the secret 🌱
              </h1>
              <p style="margin:10px 0 0 0;font-size:16px;color:#5f5f5f;">
                Not everyone does.
              </p>
              <hr style="margin:24px auto;width:60px;border:0;
                border-top:2px solid #9fd54d;border-radius:1px;">
            </td>
          </tr>

          <!-- BODY -->
          <tr>
            <td style="padding:0 40px 40px 40px;font-size:16px;
              line-height:1.6;color:#1a1a1a;">
              <p>
                You're now part of the first people watching <b>SPROUT</b> grow
                from the ground up.
              </p>
              <p>SPROUT is built around a simple idea:</p>
              <p style="font-style:italic;color:#5f5f5f;">
                Clothing can remind us to grow — while the packaging grows
                something real.
              </p>
              <p style="font-weight:600;color:#1a1a1a;">Wear → Plant → Grow</p>
              <p>If you're curious about what we're building, you can explore more here.</p>
            </td>
          </tr>

          <!-- CTA BUTTON -->
          <tr>
            <td align="center" style="padding-bottom:40px;">
              <a href="https://sproutwearph.web.app"
                style="display:inline-block;padding:16px 32px;background:#9fd54d;
                  color:#1a1a1a;font-weight:700;text-decoration:none;border-radius:10px;
                  font-size:16px;box-shadow:0 4px 12px rgba(0,0,0,0.08);
                  transition: transform 0.15s ease;">
                Enter the Garden
              </a>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
        `,
        /* eslint-enable max-len */
      });

      console.log("Email sent to:", data.email);
    } catch (error) {
      console.error("Email failed:", error);
    }
  },
);
