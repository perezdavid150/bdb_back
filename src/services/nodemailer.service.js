const nodemailer = require('nodemailer');

/**
 * Envio de correo implementado con variables de entorno
 */
async function sendMail(release){
    try {
    const transporter = nodemailer.createTransport({
      service: process.env.SERVICE,
      auth: {
        user: process.env.USER,
        pass: process.env.PASS
      }
    });

    const info = await transporter.sendMail({
      from: process.env.FROM,
      to: 'destinatario@gmail.com',
      subject: `Problemas con el PR: owner ${release.owner} repo ${release.repo} numero ${release.prNumber}`,
      text: `El PR tiene los siguientes issues: ${release.issues}`
    });

    console.log('Correo enviado:', info.response);
  } catch (error) {
    console.error('Error al enviar:', error);
  }
}
