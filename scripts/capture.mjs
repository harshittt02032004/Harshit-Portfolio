// Captures real screenshots of the client sites into public/projects/<slug>/.
// Usage: node scripts/capture.mjs [--force] [slug ...]   (existing files are skipped unless --force)
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer-core";
import sharp from "sharp";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const OUT = path.resolve("public/projects");

const sites = {
  "bbsm-nursing-home": ["https://bbsm-nursing-home.vercel.app", ["", "about", "services", "doctors", "contact"]],
  "dr-wasif-raza": ["https://dr-wasif-raza.vercel.app", ["", "gallery", "contact"]],
  "advance-ayurveda": ["https://advance-ayurveda-three.vercel.app", ["", "about", "treatments", "doctors", "contact"]],
  "patle-healthcare": ["https://www.patlehealthcare.com", ["", "about", "services", "contact"]],
  "bbsm-raebareli": ["https://bbsmraebareli.com", ["", "about", "services", "contact"]],
  "dr-asna-naqvi": ["https://asnanaqvi.com", ["", "about", "services", "contact"]],
  "mannat-framing": ["https://www.mannatframing.ca", ["", "about", "services", "projects", "contact"]],
  "mann-clinic": ["https://maan-clinic.vercel.app", ["", "about-dr-mohit-jain", "conditions", "faq", "contact"]],
  "canx-global": ["https://canxglobal.com", ["", "about", "services", "contact"]],
};

const args = process.argv.slice(2);
const force = args.includes("--force");
const only = args.filter((a) => !a.startsWith("--"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--hide-scrollbars"] });
for (const [slug, [base, pages]] of Object.entries(sites)) {
  if (only.length && !only.includes(slug)) continue;
  const dir = path.join(OUT, slug);
  await mkdir(dir, { recursive: true });
  const jobs = [
    ...pages.map((pg) => ({ url: `${base}/${pg}`, name: pg || "home" })),
    { url: `${base}/`, name: "mobile", mobile: true },
  ];
  for (const j of jobs) {
    const file = path.join(dir, `${j.name}.webp`);
    if (!force && existsSync(file)) continue;
    const page = await browser.newPage();
    try {
      await page.setViewport(
        j.mobile
          ? { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
          : { width: 1440, height: 900, deviceScaleFactor: 1 }
      );
      await page.goto(j.url, { waitUntil: "networkidle2", timeout: 45000 }).catch(() => {});
      await sleep(3500);
      const png = await page.screenshot({ type: "png" });
      await sharp(png).webp({ quality: 74 }).toFile(file);
      console.log("ok  ", slug, j.name);
    } catch (e) {
      console.log("FAIL", slug, j.name, String(e).slice(0, 80));
    }
    await page.close();
  }
}
await browser.close();
