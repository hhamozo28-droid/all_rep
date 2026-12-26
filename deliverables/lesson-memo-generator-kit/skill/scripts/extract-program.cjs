#!/usr/bin/env node
/**
 * استخراج نص برنامج تكوين من PDF.
 * الاستعمال: node extract-program.cjs <program.pdf> <out.txt>
 */
const fs = require("fs");
const path = require("path");
const { PDFParse } = require("pdf-parse");

(async () => {
  const [input, output] = process.argv.slice(2);
  if (!input || !output) {
    console.error("usage: node extract-program.cjs <program.pdf> <out.txt>");
    process.exit(2);
  }
  if (!fs.existsSync(input)) {
    console.error("missing input:", input);
    process.exit(1);
  }

  const parser = new PDFParse({ data: fs.readFileSync(input) });
  const result = await parser.getText();
  await parser.destroy();

  fs.mkdirSync(path.dirname(path.resolve(output)), { recursive: true });
  fs.writeFileSync(output, result.text, "utf8");

  console.log(`pages: ${result.pages ? result.pages.length : "?"}`);
  console.log(`chars: ${result.text.length}`);
  console.log(`written: ${path.resolve(output)}`);
  console.log("--- first 1200 chars ---");
  console.log(result.text.slice(0, 1200));
})().catch((error) => {
  console.error("extract failed:", error.message);
  process.exit(1);
});
