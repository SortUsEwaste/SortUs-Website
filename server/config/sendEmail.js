import nodemailer from 'nodemailer';

export const sendEmail = async ({ to, subject, html, text }) => {
     const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
               user: process.env.MAIL_USER,
               pass: process.env.MAIL_PASS,
          },
     });

     const mailOptions = {
          from: process.env.MAIL_USER,
          to,
          subject,
          text,
          html,
     };

     await transporter.sendMail(mailOptions);
};
