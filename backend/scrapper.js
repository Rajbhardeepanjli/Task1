// scrapper.js
import puppeteer from "puppeteer";

export default async function scrapeBusiness(place, maxResults = 1) {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  const url = `https://www.google.com/maps/search/${encodeURIComponent(place)}`;
  await page.goto(url, { waitUntil: "networkidle2" });

  await page.waitForSelector(".m6QErb.DxyBCb.kA9KIf.dS8AEf");

  // Collect top N links
  const links = await page.evaluate((maxResults) => {
    const results = [];
    document.querySelectorAll(".hfpxzc").forEach((el, i) => {
      if (i < maxResults) {
        const link = el.getAttribute("href");
        if (link) results.push(link);
      }
    });
    return results;
  }, maxResults);

  const businesses = [];

  for (const link of links) {
    try {
      await page.goto(link, { waitUntil: "domcontentloaded" });

      // Replace waitForTimeout with setTimeout
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const data = await page.evaluate(() => {
        const getText = (selector) =>
          document.querySelector(selector)?.innerText || null;

        return {
          name: getText("h1.DUwDvf"),
          rating: getText(".MW4etd"),
          address: getText("button[data-item-id='address']"),
          phone: getText("button[data-item-id^='phone:tel']"),
        };
      });

      businesses.push({ ...data, link });
    } catch (err) {
      console.error("❌ Error scraping", link, err.message);
    }
  }

  await browser.close();
  return businesses;
}
