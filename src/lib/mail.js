import { Resend } from 'resend';

// Initialize Resend with API Key from environment variables
const resend = new Resend(process.env.RESEND_API_KEY);

export const sendVerificationEmail = async (email, token) => {
  const baseUrl = (process.env.NEXTAUTH_URL || "http://localhost:3000").replace(/\/$/, "");
  const confirmationLink = `${baseUrl}/verify?token=${token}`;

  try {
    const data = await resend.emails.send({
      from: 'onboarding@resend.dev', // Default testing domain
      to: email, // In testing, this must be the email you signed up to Resend with (unless you verified a domain)
      subject: 'Verify your email | Nexura',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #4F46E5;">Welcome to Nexura!</h1>
          <p>Please click the link below to verify your email address and activate your account:</p>
          <a href="${confirmationLink}" style="display: inline-block; background-color: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 10px 0;">
            Verify Email
          </a>
          <p style="margin-top: 20px; color: #666; font-size: 14px;">
            Or copy and paste this link: <br>
            <a href="${confirmationLink}" style="color: #4F46E5; word-break: break-all;">${confirmationLink}</a>
          </p>
        </div>
      `
    });
    console.log(`✅ Email sent to ${email}`, data);
    return data;
  } catch (error) {
    console.error("Failed to send email:", error);
    // Fallback log for development if API fails
    console.log("========================================");
    console.log(`📧 FALLBACK MOCK EMAIL TO: ${email}`);
    console.log(`🔗 VERIFY LINK: ${confirmationLink}`);
    console.log("========================================");
    throw error; // Rethrow to handle in the route
  }
};
