import express from "express";
import { scrapeData, submitBusinessForm } from "../controllers/data.controller.js";

const router = express.Router();

// GET → scrape using place (body contains place)
router.get("/scrape", scrapeData);

// POST → frontend form submission triggers scraping
router.post("/submit", submitBusinessForm);

export default router;
