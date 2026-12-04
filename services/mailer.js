const nodemailer = require('nodemailer');

function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.MAIL_HOST || 'smtp.gmail.com',
    port: Number(process.env.MAIL_PORT || 465),
    secure: String(process.env.MAIL_SECURE || 'true') === 'true',
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS
    }
  });
}

async function enviarmail(mailfrom, mailto, subject, text) {
  if (!process.env.MAIL_USER || !process.env.MAIL_PASS) {
    console.warn('Correo no configurado: define MAIL_USER y MAIL_PASS en .env');
    return;
  }

  try {
    const transporter = createTransporter();
    const info = await transporter.sendMail({
      from: mailfrom || process.env.MAIL_FROM || process.env.MAIL_USER,
      to: mailto,
      subject,
      text
    });

    console.log('Email enviado:', info.response);
  } catch (error) {
    console.error('Error al enviar el correo:', error.message);
  }
}

module.exports = { enviarmail };
