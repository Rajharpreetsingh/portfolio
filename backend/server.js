const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(express.json());

app.use(cors({
    origin: process.env.CLIENT_URL
}));

// Gmail SMTP Configuration
const transporter = nodemailer.createTransport({

    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }

});

// Check whether server is running
app.get("/", (req, res) => {
    res.send("Portfolio Backend is running!");
});

// Contact Form API
app.post("/api/contact", async (req, res) => {

    try {

        const { name, email, subject, message } = req.body;

        // Validate fields
        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        // Email configuration
        const mailOptions = {

            from: process.env.EMAIL_USER,

            to: process.env.EMAIL_USER,

            replyTo: email,

            subject: `Portfolio Contact: ${subject}`,

            text: `
                Name: ${name}
                Email: ${email}
                Subject: ${subject}

                Message:
                ${message}
            `

        };

        // Send Email
        await transporter.sendMail(mailOptions);

        res.status(200).json({
            success: true,
            message: "Email sent successfully!"
        });

    }

    catch (error) {

        console.error("Email Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to send email."
        });

    }

});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});