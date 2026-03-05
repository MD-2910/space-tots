const nodemailer = require('nodemailer');

const sendWelcomeEmail = async (email, name, password, role) => {
    let transporter;
    let usingTestAccount = false;

    // Use actual credentials if provided
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
        transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        });
    } else {
        // Fallback to Ethereal Email for testing if no credentials
        usingTestAccount = true;
        const testAccount = await nodemailer.createTestAccount();
        transporter = nodemailer.createTransport({
            host: "smtp.ethereal.email",
            port: 587,
            secure: false,
            auth: {
                user: testAccount.user,
                pass: testAccount.pass,
            },
        });
    }

    const mailOptions = {
        from: `"Hopperz N Jumperz" <${process.env.SMTP_USER || 'no-reply@hnj.com'}>`,
        to: email,
        subject: `Welcome to the Fleet, ${role.charAt(0).toUpperCase() + role.slice(1)} ${name}!`,
        html: `
            <div style="font-family: Arial, sans-serif; background-color: #1a1a2e; color: #ffffff; padding: 40px; border-radius: 15px; text-align: center;">
                <h1 style="color: #4cc9f0;">🚀 Welcome to Hopperz N Jumperz!</h1>
                <p style="font-size: 18px;">Your mission is about to begin. Here are your login credentials to access the command center:</p>
                
                <div style="background-color: #16213e; padding: 20px; border-radius: 10px; margin: 20px 0; border: 1px solid #4cc9f0;">
                    <p style="margin: 5px 0;"><strong>Email:</strong> ${email}</p>
                    <p style="margin: 5px 0;"><strong>Temporary Password:</strong> ${password}</p>
                    <p style="margin: 5px 0;"><strong>Assigned Role:</strong> ${role.charAt(0).toUpperCase() + role.slice(1)}</p>
                </div>

                <p style="font-size: 16px;">Please log in at <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/login" style="color: #4cc9f0; text-decoration: none; font-weight: bold;">Mission Control Portal</a> and change your password as soon as possible.</p>
                
                <hr style="border: 0; border-top: 1px solid #4cc9f0; margin: 30px 0;">
                <p style="font-size: 12px; color: #888;">This is an automated message from Hopperz N Jumperz Academy. Please do not reply.</p>
            </div>
        `
    };

    try {
        const info = await transporter.sendMail(mailOptions);

        let previewUrl = null;
        if (usingTestAccount) {
            previewUrl = nodemailer.getTestMessageUrl(info);
            console.log('Test Email Preview URL:', previewUrl);
        } else {
            console.log('Real Email Sent via Gmail:', info.messageId);
        }

        return { success: true, previewUrl };
    } catch (error) {
        console.error('Error sending email:', error);
        return { success: false, error };
    }
};

module.exports = { sendWelcomeEmail };
