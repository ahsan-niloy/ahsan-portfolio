// Draws the 1200x630 link preview image at build time, using the shared text.
import type { APIRoute } from "astro";
import sharp from "sharp";
import { person, site } from "../data/portfolio";

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function wrap(text: string, max: number) {
  const lines = [""];
  for (const word of text.split(" ")) {
    const last = lines.length - 1;
    if (lines[last] && `${lines[last]} ${word}`.length > max) lines.push(word);
    else lines[last] = lines[last] ? `${lines[last]} ${word}` : word;
  }
  return lines;
}

export const GET: APIRoute = async () => {
  const tagline = wrap(person.tagline, 58)
    .map((line, i) => `<text x="80" y="${404 + i * 46}" font-size="32" fill="#bcc8dd">${escape(line)}</text>`)
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Helvetica, Arial, sans-serif">
    <rect width="1200" height="630" fill="#0d1728"/>
    <rect x="80" y="100" width="96" height="10" rx="5" fill="#ffb695"/>
    <text x="80" y="220" font-size="84" font-weight="bold" fill="#eef3fc">${escape(person.name)}</text>
    <text x="80" y="300" font-size="40" fill="#ffb695">${escape(person.title)}</text>
    ${tagline}
    <text x="80" y="560" font-size="28" fill="#93a3c2">${escape(person.location)}</text>
    <text x="1120" y="560" font-size="28" fill="#93a3c2" text-anchor="end">${escape(new URL(site.url).host)}</text>
  </svg>`;

  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
