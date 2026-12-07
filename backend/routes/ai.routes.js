import express from "express";
import Portfolio from "../models/Portfolio.model.js";
import Project from "../models/Project.model.js";
import {
    chatWithPortfolioAI,
    portfolioAIRateLimiter,
} from "../controllers/ai.controller.js";

const router = express.Router();

router.post(
    "/chat",

    // Rate limit AI requests
    portfolioAIRateLimiter,

    // Load live portfolio data & projects directly from MongoDB
    async (req, res, next) => {
        try {
            const [portfolioDoc, projects] = await Promise.all([
                Portfolio.findOne({ singletonKey: "main" }).lean(),
                Project.find({})
                    .sort({ order: 1, createdAt: -1 })
                    .select(
                        "title category statusBadge description tags features plannedFeatures githubLink liveLink"
                    )
                    .lean(),
            ]);

            req.portfolioDoc = portfolioDoc || null;
            req.portfolioProjects = projects || [];
            next();
        } catch (error) {
            console.error("Could not load portfolio data from MongoDB for AI:", error);
            req.portfolioDoc = null;
            req.portfolioProjects = [];
            next();
        }
    },

    // Gemini AI controller
    chatWithPortfolioAI
);

export default router;
