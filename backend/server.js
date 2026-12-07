import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/database.js";
import { ensurePortfolioSeeded } from "./data/seedData.js";
import portfolioRoutes from "./routes/portfolio.routes.js";
import projectRoutes from "./routes/project.route.js";
import authRoutes from "./routes/auth.routes.js";
import aiRoutes from "./routes/ai.routes.js";
import contactRoutes from "./routes/contact.routes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(
    cors({
        origin: process.env.CORS_ORIGIN || "*",
    })
);

app.get("/health", (_req, res) => {
    res.status(200).json({ success: true, status: "ok" });
});

app.use("/portfolio", portfolioRoutes);
app.use("/projects", projectRoutes);
app.use("/auth", authRoutes);
app.use("/ai", aiRoutes);
app.use("/contact", contactRoutes);

const PORT = process.env.PORT || 5000;

async function startServer() {
    await connectDB();
    await ensurePortfolioSeeded();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

startServer();
