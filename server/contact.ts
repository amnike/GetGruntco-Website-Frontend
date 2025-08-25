import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

interface ContactFormData {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export async function sendContactEmail(data: ContactFormData): Promise<boolean> {
  try {
    // Email to admin (nick@getgrunt.co)
    const adminEmail = {
      to: 'nick@getgrunt.co',
      from: 'noreply@getgrunt.co',
      subject: `New Contact Form: ${data.subject || 'General Inquiry'}`,
      html: `
        <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
          <div style="background: linear-gradient(135deg, #3b82f6, #2563eb); color: white; padding: 30px; border-radius: 12px 12px 0 0;">
            <h1 style="margin: 0; font-size: 24px;">New Contact Form Submission</h1>
            <p style="margin: 8px 0 0 0; opacity: 0.9;">From Sales AI by Grunt Help Center</p>
          </div>
          
          <div style="background: #f9fafb; padding: 30px; border-radius: 0 0 12px 12px;">
            <div style="background: white; padding: 24px; border-radius: 8px; margin-bottom: 20px;">
              <h2 style="color: #1f2937; margin: 0 0 20px 0; font-size: 18px;">Contact Details</h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; color: #6b7280; font-weight: 600; width: 100px;">Name:</td>
                  <td style="padding: 8px 0; color: #1f2937;">${data.name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #6b7280; font-weight: 600;">Email:</td>
                  <td style="padding: 8px 0; color: #1f2937;">${data.email}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #6b7280; font-weight: 600;">Subject:</td>
                  <td style="padding: 8px 0; color: #1f2937;">${data.subject || 'No subject provided'}</td>
                </tr>
              </table>
            </div>
            
            <div style="background: white; padding: 24px; border-radius: 8px;">
              <h2 style="color: #1f2937; margin: 0 0 15px 0; font-size: 18px;">Message</h2>
              <div style="background: #f3f4f6; padding: 16px; border-radius: 6px; color: #1f2937; line-height: 1.6;">
                ${data.message.replace(/\n/g, '<br>')}
              </div>
            </div>
            
            <div style="margin-top: 20px; padding: 16px; background: #dbeafe; border-radius: 8px; border-left: 4px solid #3b82f6;">
              <p style="margin: 0; color: #1e40af; font-size: 14px;">
                <strong>Reply to:</strong> ${data.email}
              </p>
            </div>
          </div>
        </div>
      `
    };

    // Confirmation email to user
    const userEmail = {
      to: data.email,
      from: 'noreply@getgrunt.co',
      subject: 'Thanks for contacting Sales AI by Grunt - We\'ll be in touch soon!',
      html: `
        <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
          <div style="background: linear-gradient(135deg, #3b82f6, #2563eb); color: white; padding: 30px; border-radius: 12px 12px 0 0;">
            <div style="display: flex; align-items: center; margin-bottom: 10px;">
              <div style="background: rgba(255,255,255,0.2); width: 40px; height: 40px; border-radius: 8px; display: flex; align-items: center; justify-content: center; margin-right: 12px;">
                💬
              </div>
              <div>
                <h1 style="margin: 0; font-size: 24px;">Thanks for reaching out!</h1>
                <p style="margin: 4px 0 0 0; opacity: 0.9;">Sales AI by Grunt</p>
              </div>
            </div>
          </div>
          
          <div style="background: #f9fafb; padding: 30px; border-radius: 0 0 12px 12px;">
            <div style="background: white; padding: 24px; border-radius: 8px; margin-bottom: 20px;">
              <p style="color: #1f2937; margin: 0 0 16px 0; font-size: 16px;">Hi ${data.name},</p>
              <p style="color: #4b5563; margin: 0 0 16px 0; line-height: 1.6;">
                We've received your message and our team will get back to you within 2-4 hours during business days. 
                We're excited to help you grow your business with Sales AI!
              </p>
            </div>
            
            <div style="background: white; padding: 24px; border-radius: 8px; margin-bottom: 20px;">
              <h2 style="color: #1f2937; margin: 0 0 16px 0; font-size: 18px;">Your Message Summary</h2>
              <div style="background: #f3f4f6; padding: 16px; border-radius: 6px;">
                <p style="margin: 0 0 8px 0; color: #6b7280; font-size: 14px; font-weight: 600;">Subject:</p>
                <p style="margin: 0 0 16px 0; color: #1f2937;">${data.subject || 'General Inquiry'}</p>
                <p style="margin: 0 0 8px 0; color: #6b7280; font-size: 14px; font-weight: 600;">Message:</p>
                <p style="margin: 0; color: #1f2937; line-height: 1.6;">${data.message.replace(/\n/g, '<br>')}</p>
              </div>
            </div>
            
            <div style="background: #ecfdf5; padding: 20px; border-radius: 8px; border-left: 4px solid #10b981;">
              <h3 style="color: #065f46; margin: 0 0 8px 0; font-size: 16px;">While you wait...</h3>
              <p style="color: #047857; margin: 0 0 12px 0; line-height: 1.6;">
                Check out our Help Center for instant answers to common questions, or try our demo to see Sales AI in action!
              </p>
              <p style="margin: 0;">
                <a href="${process.env.REPLIT_DOMAIN || 'https://salesai.getgrunt.co'}/help-center" 
                   style="color: #059669; font-weight: 600; text-decoration: none;">
                  Visit Help Center →
                </a>
              </p>
            </div>
            
            <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
              <p style="color: #6b7280; margin: 0; font-size: 14px;">
                Sales AI by Grunt • Empowering businesses with intelligent automation
              </p>
            </div>
          </div>
        </div>
      `
    };

    // Send both emails
    await Promise.all([
      mailService.send(adminEmail),
      mailService.send(userEmail)
    ]);

    return true;
  } catch (error) {
    console.error('Contact email error:', error);
    return false;
  }
}