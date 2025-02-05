const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: 587,
    tls: { rejectUnauthorized: false },
    secure: false,
    auth: {
      user: process.env.MAIL_ACCOUNT,
      pass: process.env.MAIL_PASS,
    },
  });

  const sendConfirmEmail = async (email, subject, html) => {
    try{
        await transporter.sendMail({
            from: `<${ process.env.MAIL_ACCOUNT }>`,
            to: email,
            subject,
            text: "Verifify Your Email",
            html
          });
    } catch(error){
        console.log("Something's wrong with e-mail", error);
    }
  }

  const sendAdviceEmail = async (email, subject, html) => {
    try{
        await transporter.sendMail({
            from: `<${ process.env.MAIL_ACCOUNT }>`,
            to: email,
            subject,
            text: "Someone has log in your profile",
            html
          });
    } catch(error){
        console.log("Something's wrong with e-mail", error);
    }
  }

  const getVerifyTemplate = (name, code) => {
    return `
        <head>
            <link rel="stylesheet" href="./style.css">
        </head>
        <div>
            <h2>Dear, ${name}</h2>
            <p>Your code is: </p>
        </div>
        <h1>
            ${code}
        </h1>
        <p>The verification code is valid for 1h. Please do not share this code with anyone.</p>
    `;
  }

  const getAdviceTemplate = (name) => {
    return `
        <head>
            <link rel="stylesheet" href="./style.css">
        </head>
        <div>
            <h2>Dear, ${name}</h2>
            <p>New Login Detected</p>
        </div>
    `;
  }

  module.exports = {
    sendConfirmEmail,
    sendAdviceEmail,
    getVerifyTemplate,
    getAdviceTemplate
  }
  