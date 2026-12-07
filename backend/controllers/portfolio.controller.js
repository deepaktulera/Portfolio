import Portfolio from "../models/Portfolio.model.js";
import { defaultPortfolioData, ensurePortfolioSeeded } from "../data/seedData.js";

export async function getPortfolio(_req, res) {
    try {
        let portfolio = await Portfolio.findOne({ singletonKey: "main" });

        if (!portfolio) {
            portfolio = await Portfolio.create(defaultPortfolioData);
        }

        return res.status(200).json({
            success: true,
            data: portfolio,
        });
    } catch (error) {
        console.error("Get Portfolio Error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to load portfolio data from MongoDB.",
        });
    }
}

export async function updatePortfolio(req, res) {
    try {
        const {
            personalInfo,
            skillCategories,
            experiences,
            educationList,
            certifications,
        } = req.body;

        const updateFields = {};
        if (personalInfo !== undefined) updateFields.personalInfo = personalInfo;
        if (skillCategories !== undefined) updateFields.skillCategories = skillCategories;
        if (experiences !== undefined) updateFields.experiences = experiences;
        if (educationList !== undefined) updateFields.educationList = educationList;
        if (certifications !== undefined) updateFields.certifications = certifications;

        const updated = await Portfolio.findOneAndUpdate(
            { singletonKey: "main" },
            { $set: updateFields },
            {
                new: true,
                upsert: true,
                runValidators: true,
            }
        );

        return res.status(200).json({
            success: true,
            message: "Portfolio data saved to MongoDB successfully!",
            data: updated,
        });
    } catch (error) {
        console.error("Update Portfolio Error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to update portfolio data in MongoDB.",
        });
    }
}

export async function syncDefaultPortfolio(_req, res) {
    try {
        await ensurePortfolioSeeded({ forceReset: true });
        const portfolio = await Portfolio.findOne({ singletonKey: "main" });

        return res.status(200).json({
            success: true,
            message: "Default portfolio data and projects synced to MongoDB!",
            data: portfolio,
        });
    } catch (error) {
        console.error("Sync Default Portfolio Error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to sync default portfolio data to MongoDB.",
        });
    }
}
