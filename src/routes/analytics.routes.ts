import { Router } from "express";
import { postCitiesAnalytics, getCitiesAnalyticsController } from "../controllers/analytics.controller";

const router = Router();

router.post("/cities", postCitiesAnalytics);
router.get("/singleCity/:name", getCitiesAnalyticsController);

export default router;