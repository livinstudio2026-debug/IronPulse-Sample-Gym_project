import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { SITE } from '@/config/site';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  goal: string;
  message: string;
}

const createEmailHtml = (data: ContactFormData) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Fitness Inquiry</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #0a0a0a;">
  <div style="max-width: 600px; margin: 40px auto; background: linear-gradient(145deg, #111111, #0d0d0d); border-radius: 16px; overflow: hidden; border: 1px solid rgba(193, 18, 31, 0.2); box-shadow: 0 20px 60px rgba(0,0,0,0.5);">
    <!-- Header -->
    <div style="background: linear-gradient(135deg, #C1121F 0%, #8B0000 100%); padding: 40px 40px 35px; text-align: center;">
      <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 700; letter-spacing: 1px;">IRON PULSE</h1>
      <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0; font-size: 12px; letter-spacing: 3px; text-transform: uppercase;">New Inquiry Received</p>
    </div>

    <!-- Content -->
    <div style="padding: 40px;">
      <!-- Timestamp -->
      <p style="color: #666; font-size: 13px; margin: 0 0 30px; text-align: center;">
        Received on ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
      </p>

      <!-- Details Card -->
      <div style="background: rgba(255,255,255,0.03); border-radius: 12px; padding: 30px; border: 1px solid rgba(255,255,255,0.06);">
        <h2 style="color: #ffffff; margin: 0 0 25px; font-size: 18px; font-weight: 600; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 15px;">Contact Details</h2>

        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.05);">
              <span style="color: #888; font-size: 13px; display: block; margin-bottom: 4px;">Full Name</span>
              <span style="color: #fff; font-size: 15px; font-weight: 500;">${data.name}</span>
            </td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.05);">
              <span style="color: #888; font-size: 13px; display: block; margin-bottom: 4px;">Email Address</span>
              <a href="mailto:${data.email}" style="color: #C1121F; font-size: 15px; text-decoration: none;">${data.email}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.05);">
              <span style="color: #888; font-size: 13px; display: block; margin-bottom: 4px;">Phone Number</span>
              <span style="color: #fff; font-size: 15px;">${data.phone || 'Not provided'}</span>
            </td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.05);">
              <span style="color: #888; font-size: 13px; display: block; margin-bottom: 4px;">Fitness Goal</span>
              <span style="color: #C1121F; font-size: 15px; font-weight: 600;">${data.goal}</span>
            </td>
          </tr>
          ${data.message ? `
          <tr>
            <td style="padding: 12px 0;">
              <span style="color: #888; font-size: 13px; display: block; margin-bottom: 4px;">Message</span>
              <span style="color: #ccc; font-size: 14px; line-height: 1.6;">${data.message}</span>
            </td>
          </tr>
          ` : ''}
        </table>
      </div>

      <!-- CTA -->
      <div style="text-align: center; margin-top: 35px;">
        <a href="mailto:${data.email}" style="display: inline-block; background: linear-gradient(135deg, #C1121F, #8B0000); color: #fff; text-decoration: none; padding: 14px 35px; border-radius: 50px; font-weight: 600; font-size: 14px; box-shadow: 0 8px 25px rgba(193, 18, 31, 0.35);">
          Reply to ${data.name}
        </a>
      </div>
    </div>

    <!-- Footer -->
    <div style="background: rgba(0,0,0,0.3); padding: 25px 40px; text-align: center; border-top: 1px solid rgba(255,255,255,0.05);">
      <p style="color: #444; font-size: 12px; margin: 0;">
        Iron Pulse Fitness | ${SITE.email}
      </p>
    </div>
  </div>
</body>
</html>
`;

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json();
    const { name, email, phone, goal, message } = body;

    // Validation
    if (!name?.trim()) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }
    if (!email?.trim()) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }
    if (!goal?.trim()) {
      return NextResponse.json({ error: 'Fitness goal is required' }, { status: 400 });
    }

    // Email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    // Demo site with no mail credentials configured: confirm instead of failing, and tell the client nothing was sent.
    const mailConfigured = !!(process.env.EMAIL_USER && process.env.EMAIL_PASS && process.env.CONTACT_RECEIVER_EMAIL);
    if (!mailConfigured && SITE.demo) {
      return NextResponse.json({ success: true, demo: true, message: 'Demo form: nothing was stored' });
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Send email
    await transporter.sendMail({
      from: `"Iron Pulse Fitness" <${process.env.EMAIL_USER}>`,
      to: process.env.CONTACT_RECEIVER_EMAIL,
      replyTo: email,
      subject: `New Inquiry: ${name} - ${goal}`,
      html: createEmailHtml({ name, email, phone, goal, message }),
    });

    return NextResponse.json({ success: true, message: 'Email sent successfully' });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to send email. Please try again later.' },
      { status: 500 }
    );
  }
}
