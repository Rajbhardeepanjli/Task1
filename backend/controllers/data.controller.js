// data.controller.js
import placeData from "../models/placeModel.js";
import scrapeBusiness from "../scrapper.js";

// GET route → scrape based on place and save in MongoDB
export const scrapeData = async (req, res) => {
  try {
    const { place, venues = 1 } = req.body; // optional venues

    if (!place) return res.status(400).json({ message: "Place is required" });

    const maxResults = parseInt(venues);
    const scrapedData = await scrapeBusiness(place, maxResults);

    if (!scrapedData.length)
      return res.status(404).json({ message: "No business found" });

    const saved = await placeData.insertMany(scrapedData);

    res.status(200).json({
      message: "Scraped data saved successfully",
      count: saved.length,
      data: saved,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// POST route → receive frontend form (do NOT save form)
export const submitBusinessForm = async (req, res) => {
  try {
    const { businessType, cityName, venues, phone } = req.body;

    if (!businessType || !cityName || !phone)
      return res
        .status(400)
        .json({ message: "Business Type, City Name, and Phone are required" });

    console.log("Form submitted:", { businessType, cityName, venues, phone });

    // Build place string and trigger scraping
    const place = `${businessType} in ${cityName}`;
    const maxResults = venues ? parseInt(venues) : 1;

    const scrapedData = await scrapeBusiness(place, maxResults);
    const dataWithPhone = scrapedData.map((item) => ({ ...item, phone }));

    // Save scraped results in MongoDB
    const saved = await placeData.insertMany(dataWithPhone);

    res.status(200).json({
      message: "Form submitted & data scraped successfully",
      count: saved.length,
      data: saved,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
