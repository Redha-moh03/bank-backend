const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

const checkEmail = async () => {
    try {
        await transporter.verify();
        console.log("Server is ready to take our messages");
    } catch (err) {
        console.error("Verification failed:", err);
    }
};

const sendMail = async () => {
    try {
        const info = await transporter.sendMail({
            from: `"HR Team" <${process.env.SMTP_USER}>`,
            // to: ,
            subject: "Set up your employee account password",
            text: `Hi,\n\nYour employee account has been created. Set your password using this link (expires in 24 hours):\n${resetUrl}`,
            html: `
            <p>Hi,</p>
            <p>Your employee account has been created. Click below to set your password (valid for 24 hours):</p>
            <p><a href="${resetUrl}">Set Your Password</a></p>
            `,
        });

        console.log("Message sent: %s", info.messageId);


    } catch (err) {
        console.error("Error while sending mail:", err);
        throw err;
    }
};

module.exports = { checkEmail, sendMail };