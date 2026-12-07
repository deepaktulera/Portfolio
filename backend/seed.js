import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/database.js";
import { ensurePortfolioSeeded } from "./data/seedData.js";
import Portfolio from "./models/Portfolio.model.js";
import Project from "./models/Project.model.js";

dotenv.config();

const forceReset = process.argv.includes("--reset");

async function runSeed() {
    await connectDB();
    await ensurePortfolioSeeded({ forceReset });

    const portfolioCount = await Portfolio.countDocuments();
    const projectCount = await Project.countDocuments();

    console.log(
        `Seed complete -> Portfolio documents: ${portfolioCount}, Project documents: ${projectCount}`
    );

    await mongoose.connection.close();
    process.exit(0);
}

runSeed().catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
});
