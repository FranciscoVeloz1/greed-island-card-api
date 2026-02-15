import path from "node:path";
import { getPageContent } from "./services/index.js";
import { downloadImages } from "./services/downloadImages.js";
import { fileURLToPath } from "node:url";
import { writeFile } from "node:fs/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const URL = "https://hunterxhunter.fandom.com/wiki/Greed_Island_Card_Lists";
const OUTPUT_FILE = path.join(__dirname, "../index.json");

async function main() {
  console.log("Fetching data from", URL);
  const data = await getPageContent(URL);

  console.log(`Saving data to ${OUTPUT_FILE}...`);
  await writeFile(OUTPUT_FILE, JSON.stringify(data, null, 2));

  // const IMAGES_DIR = path.join(__dirname, "./images");
  // console.log(`Downloading images to ${IMAGES_DIR}...`);
  // await downloadImages(data, IMAGES_DIR);

  console.log("Done!");
}

main();
