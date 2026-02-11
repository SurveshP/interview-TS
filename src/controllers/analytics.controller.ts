import { Response, Request } from "express";
import { analyzeCities, getCityAnalytics } from "../services/analytics.service";

export const postCitiesAnalytics = async (req: Request, res: Response) => {
    try {
        const {cities} = req.body;

        if(!cities || !Array.isArray(cities)){
            return res.status(400).json({message: "Cities required"});
        }

        const result = await analyzeCities(cities);
        res.json(result);
    } catch (error) {
        res.status(500).json({message: "Server error", error});
    }
};

export const getCitiesAnalyticsController = async (req: Request, res: Response) => {
    try {
        const name = req.params.name as string;
        console.log(name, "name");

        const result = await getCityAnalytics(name);
        res.json(result);
    } catch (error: any) {
        console.error(error.response?.data || error.message);

        res.status(500).json({message: "Server error", error});
    }
};