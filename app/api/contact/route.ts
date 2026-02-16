import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || "587"),
  secure: process.env.EMAIL_SECURE === "true", // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, interest, message } = body;

    // Email to gym owner
    const ownerEmailAddress =
      process.env.CONTACT_EMAIL || "Khamzat.isayev@hotmail.com";
    console.log("Sending email to owner:", ownerEmailAddress);

    await transporter.sendMail({
      from: `"No Reply - BJJ Elite Squad" <${process.env.EMAIL_USER}>`,
      to: ownerEmailAddress,
      subject: `🥋 Nieuwe Afspraak: ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 20px 0;">
              <tr>
                <td align="center">
                  <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); overflow: hidden;">
                    <!-- Header -->
                    <tr>
                      <td style="background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%); padding: 40px 30px; text-align: center;">
                        <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: bold;">BJJ ELITE SQUAD</h1>
                        <p style="margin: 10px 0 0 0; color: #fee2e2; font-size: 16px;">Nieuwe Afspraak Aanvraag</p>
                      </td>
                    </tr>
                    
                    <!-- Content -->
                    <tr>
                      <td style="padding: 40px 30px;">
                        <h2 style="margin: 0 0 20px 0; color: #18181b; font-size: 22px;">📋 Klantgegevens</h2>
                        
                        <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                          <tr>
                            <td style="padding: 15px; background-color: #fafafa; border-left: 4px solid #dc2626; margin-bottom: 10px;">
                              <p style="margin: 0 0 5px 0; color: #71717a; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px;">Naam</p>
                              <p style="margin: 0; color: #18181b; font-size: 16px; font-weight: 600;">${name}</p>
                            </td>
                          </tr>
                          <tr><td style="height: 10px;"></td></tr>
                          <tr>
                            <td style="padding: 15px; background-color: #fafafa; border-left: 4px solid #dc2626;">
                              <p style="margin: 0 0 5px 0; color: #71717a; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px;">Email</p>
                              <p style="margin: 0; color: #18181b; font-size: 16px; font-weight: 600;"><a href="mailto:${email}" style="color: #dc2626; text-decoration: none;">${email}</a></p>
                            </td>
                          </tr>
                          <tr><td style="height: 10px;"></td></tr>
                          <tr>
                            <td style="padding: 15px; background-color: #fafafa; border-left: 4px solid #dc2626;">
                              <p style="margin: 0 0 5px 0; color: #71717a; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px;">Telefoon</p>
                              <p style="margin: 0; color: #18181b; font-size: 16px; font-weight: 600;">${phone || "Niet opgegeven"}</p>
                            </td>
                          </tr>
                          <tr><td style="height: 10px;"></td></tr>
                          <tr>
                            <td style="padding: 15px; background-color: #fafafa; border-left: 4px solid #dc2626;">
                              <p style="margin: 0 0 5px 0; color: #71717a; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px;">Interesse</p>
                              <p style="margin: 0; color: #18181b; font-size: 16px; font-weight: 600;">${interest === "gi" ? "Gi Jiu-Jitsu" : interest === "nogi" ? "No-Gi Jiu-Jitsu" : interest === "wrestling" ? "Wrestling" : "Alles"}</p>
                            </td>
                          </tr>
                        </table>
                        
                        ${
                          message
                            ? `
                        <div style="background-color: #f4f4f5; border-radius: 8px; padding: 20px; margin-top: 20px;">
                          <h3 style="margin: 0 0 10px 0; color: #18181b; font-size: 16px;">💬 Bericht:</h3>
                          <p style="margin: 0; color: #52525b; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${message}</p>
                        </div>
                        `
                            : ""
                        }
                        
                        <div style="margin-top: 30px; padding-top: 30px; border-top: 1px solid #e4e4e7;">
                          <p style="margin: 0; color: #71717a; font-size: 13px;">💡 <strong>Tip:</strong> Neem zo snel mogelijk contact op voor de beste klantervaring!</p>
                        </div>
                      </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                      <td style="background-color: #18181b; padding: 20px 30px; text-align: center;">
                        <p style="margin: 0; color: #a1a1aa; font-size: 12px;">BJJ Elite Squad © ${new Date().getFullYear()}</p>
                        <p style="margin: 5px 0 0 0; color: #a1a1aa; font-size: 12px;">Deze email werd automatisch verstuurd via het contactformulier</p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
    });

    console.log("Owner email sent successfully");

    // Confirmation email to customer
    console.log("Sending confirmation email to:", email);
    await transporter.sendMail({
      from: `"No Reply - BJJ Elite Squad" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "✅ Bevestiging van je Aanvraag - BJJ Elite Squad",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 20px 0;">
              <tr>
                <td align="center">
                  <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); overflow: hidden;">
                    <!-- Header -->
                    <tr>
                      <td style="background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%); padding: 40px 30px; text-align: center;">
                        <!-- Logo -->
                        <img src="${process.env.NEXT_PUBLIC_SITE_URL || "https://jouw-website.nl"}/images/bjj-elite-squad-logo.jpg" alt="BJJ Elite Squad Logo" style="max-width: 150px; height: auto; margin-bottom: 20px; display: inline-block;" />
                        <h1 style="margin: 0; color: #ffffff; font-size: 32px; font-weight: bold; letter-spacing: -0.5px;">BJJ ELITE SQUAD</h1>
                        <p style="margin: 15px 0 0 0; color: #fee2e2; font-size: 16px;">Brazilian Jiu-Jitsu • Wrestling • No-Gi</p>
                      </td>
                    </tr>
                    
                    <!-- Success Message -->
                    <tr>
                      <td style="padding: 40px 30px; text-align: center; background-color: #f0fdf4; border-bottom: 3px solid #22c55e;">
                        <div style="display: inline-block; background-color: #22c55e; color: white; width: 60px; height: 60px; border-radius: 50%; line-height: 60px; font-size: 30px; margin-bottom: 15px;">
                          ✓
                        </div>
                        <h2 style="margin: 0 0 10px 0; color: #166534; font-size: 24px;">Bedankt voor je aanvraag!</h2>
                        <p style="margin: 0; color: #15803d; font-size: 16px;">We hebben je bericht ontvangen en nemen snel contact met je op.</p>
                      </td>
                    </tr>
                    
                    <!-- Content -->
                    <tr>
                      <td style="padding: 40px 30px;">
                        <p style="margin: 0 0 25px 0; color: #18181b; font-size: 16px; line-height: 1.6;">
                          Hallo <strong>${name}</strong>,
                        </p>
                        
                        <p style="margin: 0 0 25px 0; color: #52525b; font-size: 15px; line-height: 1.6;">
                          Je hebt succesvol een afspraak aangevraagd bij BJJ Elite Squad. Ons team bekijkt je aanvraag en neemt zo snel mogelijk contact met je op om een geschikt tijdstip te plannen.
                        </p>
                        
                        <h3 style="margin: 0 0 20px 0; color: #18181b; font-size: 18px;">📋 Jouw gegevens:</h3>
                        
                        <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #fafafa; border-radius: 8px; overflow: hidden; margin-bottom: 25px;">
                          <tr>
                            <td style="padding: 15px 20px; border-bottom: 1px solid #e4e4e7;">
                              <p style="margin: 0; color: #71717a; font-size: 13px;">Naam</p>
                              <p style="margin: 5px 0 0 0; color: #18181b; font-size: 15px; font-weight: 600;">${name}</p>
                            </td>
                          </tr>
                          <tr>
                            <td style="padding: 15px 20px; border-bottom: 1px solid #e4e4e7;">
                              <p style="margin: 0; color: #71717a; font-size: 13px;">Email</p>
                              <p style="margin: 5px 0 0 0; color: #18181b; font-size: 15px; font-weight: 600;">${email}</p>
                            </td>
                          </tr>
                          <tr>
                            <td style="padding: 15px 20px; border-bottom: 1px solid #e4e4e7;">
                              <p style="margin: 0; color: #71717a; font-size: 13px;">Telefoon</p>
                              <p style="margin: 5px 0 0 0; color: #18181b; font-size: 15px; font-weight: 600;">${phone || "Niet opgegeven"}</p>
                            </td>
                          </tr>
                          <tr>
                            <td style="padding: 15px 20px;">
                              <p style="margin: 0; color: #71717a; font-size: 13px;">Interesse</p>
                              <p style="margin: 5px 0 0 0; color: #18181b; font-size: 15px; font-weight: 600;">${interest === "gi" ? "Gi Jiu-Jitsu" : interest === "nogi" ? "No-Gi Jiu-Jitsu" : interest === "wrestling" ? "Wrestling" : "Alles"}</p>
                            </td>
                          </tr>
                        </table>
                        
                        ${
                          message
                            ? `
                        <div style="background-color: #fef3c7; border-left: 4px solid #f59e0b; border-radius: 4px; padding: 15px 20px; margin-bottom: 25px;">
                          <p style="margin: 0 0 5px 0; color: #92400e; font-size: 13px; font-weight: 600;">Je bericht:</p>
                          <p style="margin: 0; color: #78350f; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${message}</p>
                        </div>
                        `
                            : ""
                        }
                        
                        <div style="background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); border-radius: 8px; padding: 25px; margin: 30px 0;">
                          <h3 style="margin: 0 0 15px 0; color: #ffffff; font-size: 18px;">📍 Onze Locaties</h3>
                          <div style="margin-bottom: 15px;">
                            <p style="margin: 0 0 5px 0; color: #f1f5f9; font-size: 15px; font-weight: 600;">Lier</p>
                            <p style="margin: 0; color: #cbd5e1; font-size: 14px;">Kesselsesteenweg 87, 2500 Lier</p>
                          </div>
                          <div>
                            <p style="margin: 0 0 5px 0; color: #f1f5f9; font-size: 15px; font-weight: 600;">Hoboken</p>
                            <p style="margin: 0; color: #cbd5e1; font-size: 14px;">Stenenbrug 26, 2660 Hoboken</p>
                          </div>
                        </div>
                        
                        <div style="background-color: #eff6ff; border-radius: 8px; padding: 20px; text-align: center; margin-top: 30px;">
                          <p style="margin: 0 0 10px 0; color: #1e3a8a; font-size: 16px; font-weight: 600;">🥋 Wat kun je verwachten?</p>
                          <p style="margin: 0; color: #1e40af; font-size: 14px; line-height: 1.6;">
                            Een gratis proefles, kennismaking met onze coaches en een rondleiding door de gym. Geen verplichtingen, gewoon ervaren of BJJ bij jou past!
                          </p>
                        </div>
                        
                        <p style="margin: 30px 0 0 0; color: #52525b; font-size: 15px; line-height: 1.6;">
                          We kijken ernaar uit je te ontmoeten bij BJJ Elite Squad!
                        </p>
                        
                        <p style="margin: 20px 0 0 0; color: #18181b; font-size: 15px;">
                          Met sportieve groet,<br>
                          <strong style="color: #dc2626;">Team BJJ Elite Squad</strong>
                        </p>
                      </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                      <td style="background-color: #18181b; padding: 30px; text-align: center;">
                        <p style="margin: 0 0 10px 0; color: #ffffff; font-size: 14px; font-weight: 600;">BJJ ELITE SQUAD</p>
                        <p style="margin: 0 0 15px 0; color: #a1a1aa; font-size: 12px;">Brazilian Jiu-Jitsu • Wrestling • No-Gi</p>
                        <p style="margin: 0 0 5px 0; color: #71717a; font-size: 12px;">Lier • Hoboken</p>
                        <p style="margin: 0; color: #71717a; font-size: 12px;">© ${new Date().getFullYear()} BJJ Elite Squad. Alle rechten voorbehouden.</p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
    });

    console.log("Confirmation email sent successfully");

    return NextResponse.json(
      {
        message: "Emails verzonden!",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Er is een fout opgetreden bij het versturen van de email" },
      { status: 500 },
    );
  }
}
