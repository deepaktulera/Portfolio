import express from "express";
import {
    contactRateLimiter,
    getContactMessages,
    submitContactMessage,
} from "../controllers/contact.controller.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

router.post("/", contactRateLimiter, submitContactMessage);
router.get("/", verifyToken, getContactMessages);

export default router;
