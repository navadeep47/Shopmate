const nodemailer = require('nodemailer');

let transporter;

// Prefer SendGrid if API key provided, otherwise use SMTP (Gmail or custom)
if (process.env.SENDGRID_API_KEY) {
    transporter = nodemailer.createTransport({
        host: 'smtp.sendgrid.net',
        port: 587,
        secure: false,
        auth: {
            user: 'apikey',
            pass: process.env.SENDGRID_API_KEY
        }
    });
} else {
    transporter = nodemailer.createTransport({
        host: process.env.SMTP_SERVER || 'smtp.gmail.com',
        port: Number(process.env.SMTP_PORT) || 587,
        secure: false,
        auth: {
            user: process.env.SMTP_EMAIL,
            pass: process.env.SMTP_PASSWORD
        }
    });
}

// Verify transporter on startup to provide clearer errors early
transporter.verify().then(() => {
    console.log('SMTP transporter verified');
}).catch(err => {
    console.error('SMTP transporter verification failed:', err && err.message ? err.message : err);
});

const sendVerificationEmail = async (email, name, token) => {
    const verifyLink = `http://localhost:3001/api/users/verify-email/${token}`;

    try {
        await transporter.sendMail({
            from: `"ShopMate" <${process.env.SMTP_EMAIL || process.env.SENDGRID_FROM || process.env.SMTP_EMAIL}>`,
            to: email,
            subject: 'Verify your email',
            html: `
            <h2>Welcome ${name}</h2>
            <p>Please verify your email to activate your account.</p>
            <a href="${verifyLink}">Verify Email</a>
        `
        });
    } catch (err) {
        console.error('Failed to send verification email:', err && err.message ? err.message : err);
        throw err;
    }
};

const sendEmail = async ({ to, subject, text, html }) => {
    try {
        await transporter.sendMail({
            from: `"ShopMate" <${process.env.SMTP_EMAIL || process.env.SENDGRID_FROM || process.env.SMTP_EMAIL}>`,
            to,
            subject,
            text,
            html
        });
    } catch (err) {
        console.error('Failed to send email:', err && err.message ? err.message : err);
        throw err;
    }
};

module.exports = {
    sendVerificationEmail,
    sendEmail
};