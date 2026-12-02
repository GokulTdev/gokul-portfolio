
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const axios = require("axios");
const { rateLimit } = require("express-rate-limit");

dotenv.config();

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://gokul-portfolio-psi.vercel.app"
    ]
  })
);

app.use(express.json({ limit: "10kb" }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Portfolio backend is running"
  });
});

// Contact form API
app.post("/api/contact", contactLimiter, async (req, res) => {
  try {
    const { name, email, contact, subject, message } = req.body;

    if (
      ![name, email, contact, subject, message].every(
        value => typeof value === "string" && value.trim()
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address"
      });
    }

    if (
      name.length > 100 ||
      email.length > 254 ||
      contact.length > 30 ||
      subject.length > 150 ||
      message.length > 3000
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more fields are too long"
      });
    }

    // Send email through EmailJS
    const emailResponse = await axios.post(
      "https://api.emailjs.com/api/v1.0/email/send",
      {
        service_id: process.env.EMAILJS_SERVICE_ID,
        template_id: process.env.EMAILJS_TEMPLATE_ID,
        user_id: process.env.EMAILJS_PUBLIC_KEY,
        accessToken: process.env.EMAILJS_PRIVATE_KEY,
        template_params: {
          name: name.trim(),
          email: email.trim(),
          contact: contact.trim(),
          subject: subject.trim(),
          message: message.trim()
        }
      },
      {
        timeout: 15000
      }
    );

    // Send Telegram notification
    const telegramURL =
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`;

    await axios.post(
      telegramURL,
      {
        chat_id: process.env.TELEGRAM_CHAT_ID,
        text: `📩 NEW PORTFOLIO MESSAGE

👤 Name: ${name}
📧 Email: ${email}
📱 Contact: ${contact}
📌 Subject: ${subject}

💬 Message:
${message}`
      },
      {
        timeout: 10000
      }
    );

    return res.status(200).json({
      success: true,
      message: "Message sent successfully!"
    });

  } catch (error) {
    console.error(
      "Contact API Error:",
      error.response?.data || error.message
    );

    return res.status(500).json({
      success: false,
      message: "Unable to send message. Please try again."
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});






// sd
// https://ik.imagekit.io/fybcdgl5m/Cric/masterTheBlaster.jpeg
// https://ik.imagekit.io/fybcdgl5m/Cric/Yellove.jpeg
// as