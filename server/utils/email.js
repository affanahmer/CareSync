import nodemailer from 'nodemailer';

const sendEmail = async (options) => {
  // For dev without SMTP configured, just log to console
  if (!process.env.EMAIL_USER || process.env.EMAIL_USER === 'your_email@example.com') {
    console.log('--- MOCK EMAIL ---');
    console.log(`To: ${options.email}`);
    console.log(`Subject: ${options.subject}`);
    console.log(`Message: ${options.message}`);
    console.log('------------------');
    return;
  }

  const transporter = nodemailer.createTransport({
    service: 'Gmail', 
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `CareSync <${process.env.EMAIL_USER}>`,
    to: options.email,
    subject: options.subject,
    text: options.message,
  };

  await transporter.sendMail(mailOptions);
};

export default sendEmail;
