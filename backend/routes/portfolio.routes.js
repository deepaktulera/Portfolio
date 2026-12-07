
import express from "express";
import {
    getPortfolio,
    syncDefaultPortfolio,
    updatePortfolio,
} from "../controllers/portfolio.controller.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

router.get("/", getPortfolio);
router.put("/", verifyToken, updatePortfolio);
router.post("/sync", verifyToken, syncDefaultPortfolio);

export default router;
