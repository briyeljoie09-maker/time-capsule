const sgMail = require("@sendgrid/mail");

sgMail.setApiKey(process.env.SENDGRID_API_KEY); // Set in Netlify dashboard

exports.handler = async function(event, context) {
  const msg = {
    to: "his-email@example.com",
    from: "esperaaa0609@gmail.com",
    subject: "A Letter From Your Baby, Feb 14, 2024 💌",
    html: `
      <p>Hi love,</p>
      <p>I wrote something for you two years ago. Open your time capsule here:</p>
      <p><a href="https://your-site-link.netlify.app">Open Your Time Capsule 💖</a></p>
      <p>I love you always 💗</p>
      <p>- Your Baby Brielle</p>
    `,
  };

  try {
    await sgMail.send(msg);
    return { statusCode: 200, body: "Email sent!" };
  } catch (error) {
    console.error(error);
    return { statusCode: 500, body: "Error sending email" };
  }
};
