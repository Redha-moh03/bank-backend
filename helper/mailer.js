const nodemailer = require("nodemailer");
async function sendMail(to, subject, text) {
    if (!process.env.SMTP_USER) return console.log(`[dev mail] ${to}: ${text}`);
    const t = nodemailer.createTransport({ service: "gmail", auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
    await t.sendMail({ from: process.env.SMTP_USER, to, subject, text });
};
module.exports = { sendMail }