import express from "express";
import Performance from "../models/Performance.js";

const router = express.Router();

router.get("/:state/:district/:year", async (req, res) => {
    try {
        const { state, district, year } = req.params;

        const filter = {
            state_name: state.toUpperCase(),
            district_name: district.toUpperCase(),
            fin_year: year,
        };

        const data = await Performance.find(filter);
        if (!data.length)
            return res
                .status(404)
                .json({ message: "No data found for this district/year" });

        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;
