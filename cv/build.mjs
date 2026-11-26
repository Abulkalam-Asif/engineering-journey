// Builds a CV from cv/content.json + a variant file + cv/template.css.
// Usage:  node cv/build.mjs mern
// Output: cv/build/<variant>.html and cv/build/<variant>.pdf (printed by Chrome or Edge).
// No npm packages needed.
//
// Variant file fields (see cv/variants/mern.json):
//   title, summary                header line and summary text
//   theme                         optional: "teal", "slate" or "mono" (default blue)
//   sections                      optional order, e.g. ["summary","skills","ai","experience","education"]
//                                 "ai" is only drawn if listed AND "ai" below names a version
//   ai                            name of a version in content.json -> aiSection.versions
//   skills, experience, education IDs to pick and order from content.json

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const variantName = process.argv[2];
if (!variantName) {
  console.error("Usage: node cv/build.mjs <variant>   (a file in cv/variants/, without .json)");
  process.exit(1);
}

const content = JSON.parse(readFileSync(join(here, "content.json"), "utf8"));
const variant = JSON.parse(readFileSync(join(here, "variants", `${variantName}.json`), "utf8"));
const css = readFileSync(join(here, "template.css"), "utf8");

// --- helpers --------------------------------------------------------------
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// Escape first, then turn **x** into <strong>x</strong>.
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

// Pick items from a list by ID, in the order given. No IDs given means "all".
function pick(all, ids, what) {
  if (!ids) return all;
  return ids.map((id) => {
    const found = all.find((x) => x.id === id);
    if (!found) throw new Error(`Unknown ${what} id "${id}" in variant "${variantName}"`);
    return found;
  });
}

// --- icons (Feather-style line icons, MIT licence; shapes only, no text) ----
const ICONS = {
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  cap: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z"/>',
};
const icon = (name) =>
  `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;
const heading = (iconName, text) => `<h2>${icon(iconName)}<span>${esc(text)}</span></h2>`;

const bulletList = (bullets) =>
  `<ul>${bullets
    .map((b) => `<li>${rich(b.text)}${b.children ? bulletList(b.children) : ""}</li>`)
    .join("")}</ul>`;

// --- sections -------------------------------------------------------------
const p = content.profile;
const link = (url, label) => `<a href="${esc(url)}">${esc(label)}</a>`;

const header = `
<h1>${esc(p.name)}</h1>
<div class="title">${esc(variant.title)}</div>
<div class="contact">
  <span>${icon("mail")}${link("mailto:" + p.email, p.email)}</span>
  <span>${icon("phone")}${esc(p.phone)}</span>
  <span>${icon("pin")}${esc(p.location)}</span>
</div>
<div class="contact">
  <span>${icon("linkedin")}${link("https://" + p.linkedin, p.linkedin)}</span>
  <span>${icon("github")}${link("https://" + p.github, p.github)}</span>
</div>`;

const sections = {
  summary: () => `${heading("user", "Summary")}<p>${rich(variant.summary)}</p>`,

  skills: () =>
    `${heading("code", "Skills")}<div class="skills">${pick(content.skills, variant.skills, "skill group")
      .map((g) => `<div class="label">${esc(g.label)}</div><div>${g.items.map(esc).join(", ")}</div>`)
      .join("")}</div>`,

  ai: () => {
    const versions = (content.aiSection && content.aiSection.versions) || {};
    const v = versions[variant.ai];
    if (!v) {
      throw new Error(
        `Variant "${variantName}" lists the "ai" section but no AI version named "${variant.ai}" exists in content.json (aiSection.versions). ` +
          `Write the content first, or remove "ai" from the variant's "sections".`
      );
    }
    return `${heading("sparkles", v.heading || "AI-Assisted Development")}${v.intro ? `<p>${rich(v.intro)}</p>` : ""}${bulletList(v.bullets)}`;
  },

  experience: () =>
    `${heading("briefcase", "Professional Experience")}${variant.experience
      .map((sel) => renderJob(pick(content.experience, [sel.id], "experience")[0], sel))
      .join("")}`,

  education: () =>
    `${heading("cap", "Education")}${pick(content.education, variant.education, "education")
      .map(
        (e) =>
          `<div class="row edu"><div><span class="degree">${esc(e.degree)},</span> <span class="school">${esc(e.school)}</span></div><div class="right">${esc(e.location)}</div></div>`
      )
      .join("")}`,
};

function renderJob(job, sel) {
  const bullets = job.bullets ? pick(job.bullets, sel.bullets, "bullet") : null;
  const projects = job.projects ? pick(job.projects, sel.projects, "project") : null;
  return `
<div class="job">
  <div class="job-head">
    <div class="row"><div class="org">${esc(job.org)}</div><div class="right">${esc(job.dates)}</div></div>
    <div class="row"><div class="role">${esc(job.role)}</div><div class="right">${esc(job.location || "")}</div></div>
    ${job.tagline ? `<div class="tagline">${esc(job.tagline)}</div>` : ""}
    ${(sel.projectsLine ?? job.projectsLine) ? `<div class="projects-line"><strong>Projects:</strong> ${esc(sel.projectsLine ?? job.projectsLine)}</div>` : ""}
  </div>
  ${bullets ? bulletList(bullets) : ""}
  ${projects ? projects
    .map((pr) => `<div class="project"><h3>${esc(pr.title)} <span class="stack">• ${esc(pr.stack)}</span></h3>${pr.intro ? `<p class="intro">${rich(pr.intro)}</p>` : ""}${bulletList(pr.bullets)}</div>`)
    .join("") : ""}
</div>`;
}

const order = variant.sections || ["summary", "skills", "experience", "education"];
const body = order
  .map((name) => {
    if (!sections[name]) throw new Error(`Unknown section "${name}" in variant "${variantName}"`);
    return sections[name]();
  })
  .join("\n");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(p.name)} - CV</title>
<style>${css}</style>
</head>
<body class="theme-${esc(variant.theme || "blue")}">
${header}
${body}
</body>
</html>
`;

// --- write + print --------------------------------------------------------
const outDir = join(here, "build");
mkdirSync(outDir, { recursive: true });
const htmlPath = join(outDir, `${variantName}.html`);
const pdfPath = join(outDir, `${variantName}.pdf`);
writeFileSync(htmlPath, html, "utf8");
console.log("Wrote", htmlPath);

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
].filter(Boolean);
const browser = candidates.find((c) => existsSync(c));
if (!browser) {
  console.error("No Chrome or Edge found. Set CHROME_PATH, or open the HTML and use Print > Save as PDF.");
  process.exit(1);
}

execFileSync(browser, [
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  `--print-to-pdf=${resolve(pdfPath)}`,
  pathToFileURL(htmlPath).href,
], { stdio: "ignore" });
console.log("Wrote", pdfPath);
