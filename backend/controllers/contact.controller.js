import rateLimit from "express-rate-limit";
import Message from "../models/Message.model.js";

export const contactRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many messages sent. Please try again in 15 minutes.",
    },
});

export async function submitContactMessage(req, res) {
    try {
        const { name, email, subject, message } = req.body;

        if (!name?.trim() || !email?.trim() || !message?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Name, email, and message are required.",
            });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email address.",
            });
        }

        const saved = await Message.create({
            name: name.trim(),
            email: email.trim(),
            subject: subject?.trim() || "Portfolio Inquiry",
            message: message.trim(),
        });

        return res.status(201).json({
            success: true,
            message: "Thank you! Your message has been received.",
            data: { id: saved._id },
        });
    } catch (error) {
        console.error("Contact submission error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to send message right now. Please try emailing directly.",
        });
    }
}

export async function getContactMessages(req, res) {
    try {
        const messages = await Message.find({}).sort({ createdAt: -1 });
        return res.status(200).json({
            success: true,
            data: messages,
        });
    } catch (error) {
        console.error("Fetch messages error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}
