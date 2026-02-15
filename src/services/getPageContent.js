import puppeteer from "puppeteer";

export async function getPageContent(url) {
  const browser = await puppeteer.launch({
    headless: false,
    args: [
      "--no-sandbox",
      "--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36",
    ],
  });

  const page = await browser.newPage();

  await page.goto(url, {
    waitUntil: "domcontentloaded",
  });

  await new Promise((r) => setTimeout(r, 8000));

  await page.waitForSelector("table.wikitable", { timeout: 60000 });

  const data = await page.evaluate(() => {
    return [...document.querySelectorAll("table.wikitable tbody tr")]
      .map((row, index) => {
        const cells = row.querySelectorAll("td");
        const BASE_URL =
          "https://franciscoveloz1.github.io/greed-island-card-api";

        return {
          id: index + 1,
          number: cells[1]?.innerText.trim(),
          name: cells[2]?.innerText.trim(),
          rank: cells[3]?.innerText.trim(),
          description: cells[4]?.innerText.trim(),
          image: `${BASE_URL}/src/images/${cells[2]?.innerText
            .trim()
            .replace(/[^a-z0-9]/gi, "_")
            .toLowerCase()}.jpg`,
          category:
            row.closest("table")?.querySelector("caption")?.innerText.trim() ||
            "",
        };
      })
      .filter((x) => x.name);
  });

  await browser.close();

  return data;
}
