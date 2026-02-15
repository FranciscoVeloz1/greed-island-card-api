import fs from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { finished } from "node:stream/promises";

export async function downloadImages(data, outputDir) {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  for (const item of data) {
    if (!item.image || !item.name) {
      console.log(`Skipping ${item.id} - missing image or name`);
      continue;
    }

    // Clean up filename: remove special chars, replace spaces with underscores
    const safeName = item.name.replace(/[^a-z0-9]/gi, "_").toLowerCase();
    const extension = path.extname(new URL(item.image).pathname) || ".jpg";
    const filename = `${safeName}${extension}`;
    const filePath = path.join(outputDir, filename);

    try {
      console.log(`Downloading ${item.name} from ${item.image}...`);
      const response = await fetch(item.image);

      if (!response.ok) {
        throw new Error(
          `Failed to fetch ${item.image}: ${response.statusText}`,
        );
      }

      const fileStream = fs.createWriteStream(filePath, { flags: "w" });
      await finished(Readable.fromWeb(response.body).pipe(fileStream));
      console.log(`Saved to ${filePath}`);
    } catch (error) {
      console.error(`Error downloading ${item.name}:`, error.message);
    }
  }
}
