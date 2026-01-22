// export const EMAIL_CONFIG = {
//   SERVICE_ID: 'service_9nd45gt',
//   TEMPLATE_ID: 'template_0lcd2ky',
//   FROM_EMAIL: 'azhdar.aliev098@gmail.com',
//   API_KEY: 'vHlGN7U8RDS7-vlW3',
// };

// emailjs.init({
//   publicKey: process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY',
//   blockHeadless: true,
//   limitRate: {
//     throttle: 10000
//   }
// });

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.mail.ru",
  port: 587,
  secure: false, // Use true for port 465, false for port 587
  auth: {
    user: "azhdar-aliev@mail.ru",
    pass: 'iXcMafkc0cbcI5oEB4Ga',
  },
});

module.exports = transporter;
