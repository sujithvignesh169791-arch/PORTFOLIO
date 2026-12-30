import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const REDACTED_PHONE_DIGITS = "9443981603";

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

test("public source files and content do not expose personal phone number", () => {
  const dirsToScan = ["app", "components", "content", "lib"];
  const files = [];
  for (const dir of dirsToScan) {
    const walk = (d) => {
      for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
        const full = path.join(d, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(ts|tsx|js|jsx|mjs|css|json)$/i.test(entry.name)) files.push(full);
      }
    };
    walk(path.join(ROOT, dir));
  }

  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    assert.equal(
      text.includes(REDACTED_PHONE_DIGITS),
      false,
      `Found redacted phone digits in ${path.relative(ROOT, file)}`
    );
  }
});

test("public/resume.pdf exists and is a valid PDF document", () => {
  const pdfPath = path.join(ROOT, "public", "resume.pdf");
  assert.equal(fs.existsSync(pdfPath), true, "public/resume.pdf missing");
  const buf = fs.readFileSync(pdfPath);
  assert.ok(buf.byteLength > 100_000, "public/resume.pdf unexpectedly small");
  assert.equal(buf.subarray(0, 5).toString("ascii"), "%PDF-", "public/resume.pdf is not a valid PDF");
});

test("required portfolio assets exist on disk", () => {
  assert.equal(
    fs.existsSync(path.join(ROOT, "public/images/portrait.png")),
    true,
    "public/images/portrait.png missing"
  );
  assert.equal(
    fs.existsSync(path.join(ROOT, "public/images/projects/lexiai-preview.png")),
    true,
    "public/images/projects/lexiai-preview.png missing"
  );
  assert.equal(
    fs.existsSync(path.join(ROOT, "public/images/certificates/ulektz-internship-certificate.jpeg")),
    true,
    "public/images/certificates/ulektz-internship-certificate.jpeg missing"
  );
});

test("AI Monk project does not expose private repo or Live Demo URL and LEXIAI includes official URLs", () => {
  const projectsSrc = readText("content/projects.ts");
  assert.match(projectsSrc, /https:\/\/final-project-blond-seven-72\.vercel\.app\//);
  assert.match(projectsSrc, /https:\/\/github\.com\/sujithvignesh169791-arch\/FINAL-PROJECT/);
  assert.equal(
    projectsSrc.includes("figma-site"),
    false,
    "Private figma-site link must not be exposed publicly"
  );

  const aiMonkBlock = projectsSrc.slice(projectsSrc.indexOf('slug: "ai-monk"'));
  assert.equal(
    aiMonkBlock.includes("site:"),
    false,
    "AI Monk must not include a live demo `site` field"
  );
  assert.match(aiMonkBlock, /Source code available on request/);
});

test("certifications hide missing issuer/credential fields and include both verified certificates", () => {
  const certsSrc = readText("content/certifications.ts");
  assert.match(certsSrc, /Web Development Internship Certificate/);
  assert.match(certsSrc, /Advanced AI Tools & Technologies/);
  assert.match(certsSrc, /credentialId:\s*null/);
});

test("contact route never fabricates delivery success without mail credentials", () => {
  const routeSrc = readText("app/api/contact/route.ts");
  assert.match(routeSrc, /RESEND_API_KEY/);
  assert.match(routeSrc, /fallbackRequired:\s*true/);
});
