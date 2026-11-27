const esc = (str = "") =>
  String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const safeHex = (color, fallback = "#1d4ed8") =>
  /^#[0-9a-fA-F]{6}$/.test(String(color || "")) ? color : fallback;

const normalizeHttpUrl = (raw = "") => {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
};

const renderRichInlineHtml = (text = "", fallbackLink = "") => {
  const parts = String(text || "").split(
    /(•\s*GitHub|•\s*Live Demo|\[[^\]]+\]\([^)]+\)|https?:\/\/[^\s)]+)/gi
  );
  return parts
    .map((part) => {
      if (!part) return "";
      const trimmed = part.trim();
      if (/^•\s*GitHub$/i.test(trimmed)) {
        const href = fallbackLink
          ? normalizeHttpUrl(fallbackLink)
          : "https://github.com/kuvaleshcd-hue";
        return `• <a href="${esc(href)}" class="rich-link">GitHub</a>`;
      }
      if (/^•\s*Live Demo$/i.test(trimmed)) {
        return `• <a href="https://kuvalesh.netlify.app" class="rich-link">Live Demo</a>`;
      }
      const mdMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (mdMatch) {
        return `<a href="${esc(normalizeHttpUrl(mdMatch[2]))}" class="rich-link">${esc(
          mdMatch[1]
        )}</a>`;
      }
      if (/^https?:\/\//i.test(trimmed)) {
        const label = trimmed.replace(/^https?:\/\//, "").replace(/\/$/, "");
        return `<a href="${esc(trimmed)}" class="rich-link">${esc(label)}</a>`;
      }
      return esc(part);
    })
    .join("");
};

const cleanContactLinks = (p = {}) =>
  [p.email, p.phone, p.location, p.linkedin, p.github, p.website]
    .map((v) => String(v || "").trim())
    .filter(Boolean);

const renderBullets = (bullets = [], fallbackLink = "") => {
  const list = (bullets || []).map((b) => String(b || "").trim()).filter(Boolean);
  if (!list.length) return "";
  return `<ul class="bullets">${list
    .map(
      (b) =>
        `<li>${renderRichInlineHtml(b.replace(/^[•\-*]\s*/, ""), fallbackLink)}</li>`
    )
    .join("")}</ul>`;
};

const renderSkillsList = (skills = [], mode = "inline") => {
  const valid = (skills || []).filter((g) => (g.items || []).filter(Boolean).length);
  if (!valid.length) return "";
  if (mode === "table") {
    return `<table class="skills-table"><tbody>${valid
      .map(
        (g) =>
          `<tr><td class="skill-cat-cell">${esc(g.category || "Skills")}</td><td class="skill-val-cell">${esc(
            (g.items || []).filter(Boolean).join(", ")
          )}</td></tr>`
      )
      .join("")}</tbody></table>`;
  }
  if (mode === "pills") {
    return valid
      .map(
        (g) => `
      <div class="skill-group">
        <div class="skill-cat">${esc(g.category || "Skills")}</div>
        <div class="pills">${(g.items || [])
          .filter(Boolean)
          .map((item) => `<span class="pill">${esc(item)}</span>`)
          .join("")}</div>
      </div>`
      )
      .join("");
  }
  return valid
    .map(
      (g) =>
        `<div class="skill-line"><strong>${esc(g.category || "Skills")}:</strong> ${esc(
          (g.items || []).filter(Boolean).join(", ")
        )}</div>`
    )
    .join("");
};

const renderExperience = (experience = []) =>
  (experience || [])
    .filter((e) => e.role || e.company)
    .map(
      (exp) => `
    <div class="entry">
      <div class="entry-head">
        <div>
          <span class="entry-title">${esc(exp.role)}</span>
          ${exp.company ? `<span class="entry-org"> — ${esc(exp.company)}</span>` : ""}
        </div>
        <div class="entry-meta">
          ${esc(
            [exp.startDate, exp.current ? "Present" : exp.endDate]
              .filter(Boolean)
              .join(" – ")
          )}
          ${exp.location ? ` · ${esc(exp.location)}` : ""}
        </div>
      </div>
      ${exp.subtitle ? `<div class="entry-sub">${esc(exp.subtitle)}</div>` : ""}
      ${renderBullets(exp.bullets)}
    </div>`
    )
    .join("");

const renderProjects = (projects = [], linkTitle = false) =>
  (projects || [])
    .filter((pr) => pr.name)
    .map((pr) => {
      const pipeIdx = String(pr.name || "").indexOf(" | ");
      const mainName = pipeIdx > 0 ? pr.name.slice(0, pipeIdx) : pr.name;
      const tagline = pipeIdx > 0 ? pr.name.slice(pipeIdx) : "";
      const titleHtml =
        linkTitle && pr.link
          ? `<a href="${esc(normalizeHttpUrl(pr.link))}" class="proj-link">${esc(
              mainName
            )}</a>${esc(tagline)}`
          : `${esc(mainName)}${esc(tagline)}${
              pr.role ? ` <span class="entry-org">(${esc(pr.role)})</span>` : ""
            }`;

      return `
    <div class="entry">
      <div class="entry-head">
        <div class="entry-title">${titleHtml}</div>
        <div class="entry-meta">${esc(
          pr.date || (pr.techStack || []).filter(Boolean).join(" · ")
        )}</div>
      </div>
      ${pr.subtitle ? `<div class="entry-sub">${esc(pr.subtitle)}</div>` : ""}
      ${pr.description ? `<p class="desc">${esc(pr.description)}</p>` : ""}
      ${renderBullets(pr.bullets, pr.link)}
      ${
        !linkTitle && pr.link
          ? `<div class="link-note">${esc(pr.link)}</div>`
          : ""
      }
    </div>`;
    })
    .join("");

const renderEducation = (education = []) =>
  (education || [])
    .filter((ed) => ed.school || ed.degree)
    .map(
      (ed) => `
    <div class="entry">
      <div class="entry-head">
        <div>
          <span class="entry-title">${esc(
            [ed.degree, ed.field].filter(Boolean).join(" in ")
          )}</span>
          ${ed.school ? `<span class="entry-org"> — ${esc(ed.school)}</span>` : ""}
        </div>
        <div class="entry-meta">
          ${esc([ed.startDate, ed.endDate].filter(Boolean).join(" – "))}
          ${ed.gpa ? ` · GPA ${esc(ed.gpa)}` : ""}
        </div>
      </div>
      ${ed.location ? `<div class="entry-sub">${esc(ed.location)}</div>` : ""}
      ${renderBullets(ed.highlights)}
    </div>`
    )
    .join("");

const renderCertifications = (certs = []) => {
  const valid = (certs || []).filter((c) => c.name);
  if (!valid.length) return "";
  return `<ul class="bullets">${valid
    .map(
      (c) =>
        `<li><strong>${esc(c.name)}</strong>${
          c.issuer ? ` — ${esc(c.issuer)}` : ""
        }${c.date ? ` (${esc(c.date)})` : ""}</li>`
    )
    .join("")}</ul>`;
};

const renderAchievements = (achievements = []) => {
  const valid = (achievements || []).map((a) => String(a || "").trim()).filter(Boolean);
  if (!valid.length) return "";
  return renderBullets(valid);
};

function buildResumeHtml(resume = {}) {
  const template = ["ats", "classic", "modern", "minimal", "bold"].includes(
    resume.template
  )
    ? resume.template
    : "ats";
  const accent = safeHex(resume.accentColor, "#1d4ed8");
  const p = resume.personalInfo || {};
  const contacts = cleanContactLinks(p);

  const summaryTitle = resume.summaryHeading || "OBJECTIVE";
  const projHeading = resume.projectsTitle || "Projects";
  const achHeading = resume.achievementsTitle || "PUBLICATIONS & ACHIEVEMENTS";

  const summaryBlock = resume.summary
    ? `<section class="section"><h2>${esc(summaryTitle)}</h2><p class="summary">${esc(
        resume.summary
      )}</p></section>`
    : "";
  const expHtml = renderExperience(resume.experience);
  const expBlock = expHtml
    ? `<section class="section"><h2>Experience</h2>${expHtml}</section>`
    : "";
  const projHtml = renderProjects(resume.projects, template === "ats");
  const projBlock = projHtml
    ? `<section class="section"><h2>${esc(projHeading)}</h2>${projHtml}</section>`
    : "";
  const eduHtml = renderEducation(resume.education);
  const eduBlock = eduHtml
    ? `<section class="section"><h2>Education</h2>${eduHtml}</section>`
    : "";
  const certHtml = renderCertifications(resume.certifications);
  const certBlock = certHtml
    ? `<section class="section"><h2>Certifications</h2>${certHtml}</section>`
    : "";
  const achHtml = renderAchievements(resume.achievements);
  const achBlock = achHtml
    ? `<section class="section"><h2>${esc(achHeading)}</h2>${achHtml}</section>`
    : "";

  let bodyHtml = "";
  let templateCss = "";

  if (template === "ats") {
    const contactTokens = [];
    if (p.phone) contactTokens.push(`<span>${esc(p.phone)}</span>`);
    if (p.email) {
      contactTokens.push(`<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>`);
    }
    if (p.website) {
      contactTokens.push(
        `<a href="${esc(normalizeHttpUrl(p.website))}">${esc(
          p.website.replace(/^https?:\/\//, "").replace(/\/$/, "")
        )}</a>`
      );
    }
    if (p.github) {
      const ghHref = p.github.includes("github.com/")
        ? normalizeHttpUrl(p.github)
        : `https://github.com/${p.github.replace(/^GitHub:\s*/i, "")}`;
      const ghLabel = p.github.includes("github.com/")
        ? `GitHub: ${p.github.split("github.com/")[1]}`
        : p.github.startsWith("GitHub:")
        ? p.github
        : `GitHub: ${p.github}`;
      contactTokens.push(`<a href="${esc(ghHref)}">${esc(ghLabel)}</a>`);
    }
    if (p.linkedin) {
      contactTokens.push(
        `<a href="${esc(normalizeHttpUrl(p.linkedin))}">${esc(p.linkedin)}</a>`
      );
    }

    const skillsHtml = renderSkillsList(resume.skills, "table");
    const skillsBlock = skillsHtml
      ? `<section class="section"><h2>TECHNICAL SKILLS</h2>${skillsHtml}</section>`
      : "";

    bodyHtml = `
      <header class="ats-header">
        <h1>${esc((p.fullName || "YOUR NAME").toUpperCase())}</h1>
        ${p.location ? `<div class="ats-loc">${esc(p.location)}</div>` : ""}
        <div class="ats-contacts">${contactTokens.join(" &nbsp;•&nbsp; ")}</div>
      </header>
      ${summaryBlock}
      ${eduBlock}
      ${projBlock}
      ${skillsBlock}
      ${expBlock}
      ${certBlock}
      ${achBlock}
    `;
    templateCss = `
      body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; padding: 10mm 13mm; color: #0f172a; font-size: 9pt; line-height: 1.38; }
      .ats-header { text-align: center; margin-bottom: 8px; }
      .ats-header h1 { font-size: 19pt; font-weight: 800; letter-spacing: 0.7px; margin: 0; color: #0f172a; }
      .ats-loc { font-size: 9pt; color: #334155; font-weight: 500; margin-top: 2px; }
      .ats-contacts { font-size: 8.6pt; margin-top: 4px; color: #0f172a; }
      .ats-contacts a, .rich-link, .proj-link { color: ${accent}; text-decoration: underline; text-underline-offset: 2px; }
      h2 { font-size: 10pt; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; color: ${accent}; border-bottom: 1.3px solid #1e3a8a; padding-bottom: 2px; margin: 10px 0 5px; }
      .summary { text-align: justify; color: #1e293b; }
      .entry-sub { font-size: 8.6pt; font-style: italic; color: #475569; margin-top: 1px; }
      .skills-table { width: 100%; border-collapse: collapse; margin-top: 3px; font-size: 8.5pt; }
      .skills-table td { border: 1px solid #cbd5e1; padding: 3px 7px; vertical-align: middle; line-height: 1.32; }
      .skill-cat-cell { width: 135px; font-weight: 700; background: #f8fafc; color: #0f172a; white-space: nowrap; }
      .skill-val-cell { color: #1e293b; }
    `;
  } else if (template === "classic") {
    const skillsHtml = renderSkillsList(resume.skills, "inline");
    const skillsBlock = skillsHtml
      ? `<section class="section"><h2>Skills</h2>${skillsHtml}</section>`
      : "";
    bodyHtml = `
      <header class="classic-header">
        <h1>${esc(p.fullName || "Your Name")}</h1>
        ${p.headline ? `<div class="headline">${esc(p.headline)}</div>` : ""}
        <div class="contacts">${contacts.map((c) => `<span>${esc(c)}</span>`).join(" · ")}</div>
      </header>
      ${summaryBlock}
      ${expBlock}
      ${projBlock}
      ${skillsBlock}
      ${eduBlock}
      ${certBlock}
      ${achBlock}
    `;
    templateCss = `
      body { font-family: Georgia, "Times New Roman", serif; padding: 14mm 16mm; color: #111827; }
      .classic-header { text-align: center; border-bottom: 1.5px solid #111827; padding-bottom: 10px; margin-bottom: 14px; }
      .classic-header h1 { font-size: 22pt; margin: 0; letter-spacing: 0.4px; }
      .headline { font-size: 11pt; color: #374151; margin-top: 3px; font-style: italic; }
      .contacts { font-size: 9pt; color: #4b5563; margin-top: 6px; }
      h2 { font-size: 11pt; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #d1d5db; padding-bottom: 3px; margin: 12px 0 7px; color: ${accent}; }
    `;
  } else if (template === "minimal") {
    const skillsHtml = renderSkillsList(resume.skills, "pills");
    const skillsBlock = skillsHtml
      ? `<section class="section"><h2>Skills</h2>${skillsHtml}</section>`
      : "";
    bodyHtml = `
      <header class="min-header">
        <h1>${esc(p.fullName || "Your Name")}</h1>
        ${p.headline ? `<div class="headline">${esc(p.headline)}</div>` : ""}
        <div class="contacts">${contacts.map((c) => `<span>${esc(c)}</span>`).join(" &nbsp;|&nbsp; ")}</div>
      </header>
      ${summaryBlock}
      ${skillsBlock}
      ${expBlock}
      ${projBlock}
      ${eduBlock}
      ${certBlock}
      ${achBlock}
    `;
    templateCss = `
      body { font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif; padding: 15mm 16mm; color: #0f172a; }
      .min-header { margin-bottom: 16px; }
      .min-header h1 { font-size: 23pt; font-weight: 700; margin: 0; letter-spacing: -0.5px; }
      .headline { font-size: 11pt; color: ${accent}; font-weight: 500; margin-top: 2px; }
      .contacts { font-size: 9pt; color: #64748b; margin-top: 7px; }
      h2 { font-size: 9.5pt; text-transform: uppercase; letter-spacing: 1.4px; color: #64748b; margin: 14px 0 7px; }
      .pill { display: inline-block; background: #f1f5f9; border: 1px solid #e2e8f0; border-radius: 4px; padding: 2px 7px; font-size: 8.5pt; margin: 2px 4px 2px 0; }
      .skill-cat { font-size: 8.5pt; font-weight: 600; color: #334155; margin-top: 5px; }
    `;
  } else if (template === "bold") {
    const skillsHtml = renderSkillsList(resume.skills, "pills");
    const skillsBlock = skillsHtml
      ? `<section class="section"><h2>Core Competencies</h2>${skillsHtml}</section>`
      : "";
    bodyHtml = `
      <header class="bold-banner">
        <h1>${esc(p.fullName || "Your Name")}</h1>
        ${p.headline ? `<div class="headline">${esc(p.headline)}</div>` : ""}
        <div class="contacts">${contacts.map((c) => `<span>${esc(c)}</span>`).join(" &nbsp;•&nbsp; ")}</div>
      </header>
      <div class="bold-body">
        ${summaryBlock}
        ${expBlock}
        ${projBlock}
        ${skillsBlock}
        ${eduBlock}
        ${certBlock}
        ${achBlock}
      </div>
    `;
    templateCss = `
      body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; margin: 0; padding: 0; color: #111827; }
      .bold-banner { background: ${accent}; color: #ffffff; padding: 14mm 16mm 11mm; }
      .bold-banner h1 { font-size: 24pt; margin: 0; font-weight: 800; }
      .bold-banner .headline { font-size: 11.5pt; opacity: 0.94; margin-top: 3px; font-weight: 500; }
      .bold-banner .contacts { font-size: 8.8pt; opacity: 0.9; margin-top: 8px; }
      .bold-body { padding: 10mm 16mm 14mm; }
      h2 { font-size: 10.5pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: ${accent}; border-left: 3.5px solid ${accent}; padding-left: 8px; margin: 13px 0 7px; }
      .pill { display: inline-block; border: 1px solid ${accent}; color: #111827; border-radius: 999px; padding: 2px 8px; font-size: 8.3pt; margin: 2px 4px 2px 0; }
      .skill-cat { font-size: 8.6pt; font-weight: 700; color: #374151; margin-top: 5px; }
    `;
  } else {
    const skillsHtml = renderSkillsList(resume.skills, "pills");
    bodyHtml = `
      <div class="modern-grid">
        <aside class="modern-side">
          <div class="modern-id">
            <h1>${esc(p.fullName || "Your Name")}</h1>
            ${p.headline ? `<div class="headline">${esc(p.headline)}</div>` : ""}
          </div>
          <section class="side-sec">
            <h2>Contact</h2>
            <ul class="contact-list">${contacts.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
          </section>
          ${skillsHtml ? `<section class="side-sec"><h2>Skills</h2>${skillsHtml}</section>` : ""}
          ${eduHtml ? `<section class="side-sec"><h2>Education</h2>${eduHtml}</section>` : ""}
          ${certHtml ? `<section class="side-sec"><h2>Certifications</h2>${certHtml}</section>` : ""}
        </aside>
        <main class="modern-main">
          ${summaryBlock}
          ${expBlock}
          ${projBlock}
          ${achBlock}
        </main>
      </div>
    `;
    templateCss = `
      body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; margin: 0; padding: 0; color: #0f172a; }
      .modern-grid { display: grid; grid-template-columns: 33% 67%; min-height: 297mm; }
      .modern-side { background: #f8fafc; border-right: 1px solid #e2e8f0; padding: 14mm 8mm 14mm 12mm; }
      .modern-main { padding: 14mm 14mm 14mm 11mm; }
      .modern-id h1 { font-size: 19pt; margin: 0; line-height: 1.15; color: #0f172a; }
      .modern-id .headline { font-size: 10pt; color: ${accent}; font-weight: 600; margin-top: 4px; }
      .modern-side h2, .modern-main h2 { font-size: 9.5pt; text-transform: uppercase; letter-spacing: 1px; color: ${accent}; border-bottom: 1.5px solid #e2e8f0; padding-bottom: 3px; margin: 13px 0 7px; }
      .contact-list { list-style: none; padding: 0; margin: 0; font-size: 8.5pt; color: #334155; word-break: break-word; }
      .contact-list li { margin-bottom: 4px; }
      .pill { display: inline-block; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 4px; padding: 2px 6px; font-size: 8pt; margin: 2px 3px 2px 0; }
      .skill-cat { font-size: 8.2pt; font-weight: 700; color: #334155; margin-top: 6px; }
      .modern-side .entry-head { display: block; }
      .modern-side .entry-meta { text-align: left; margin-top: 1px; }
    `;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${esc(resume.title || p.fullName || "Resume")}</title>
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { margin: 0; font-size: 9.5pt; line-height: 1.42; background: #ffffff; }
  .section { margin-bottom: 8px; }
  .summary { margin: 0; color: #1f2937; }
  .entry { margin-bottom: 8px; break-inside: avoid; }
  .entry-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
  .entry-title { font-weight: 700; color: #0f172a; }
  .entry-org { color: #334155; font-weight: 500; }
  .entry-meta { font-size: 8.4pt; color: #64748b; white-space: nowrap; text-align: right; }
  .entry-sub { font-size: 8.5pt; font-style: italic; color: #475569; margin-top: 1px; }
  .desc { margin: 2px 0; color: #334155; }
  .link-note { font-size: 8.2pt; color: ${accent}; margin-top: 2px; }
  .rich-link, .proj-link { color: ${accent}; text-decoration: underline; }
  .bullets { margin: 3px 0 0 16px; padding: 0; }
  .bullets li { margin-bottom: 2px; color: #1f2937; }
  .skill-line { margin-bottom: 3px; font-size: 9.2pt; }
  ${templateCss}
</style>
</head>
<body>
${bodyHtml}
</body>
</html>`;
}

function buildCoverLetterHtml(letter = {}) {
  const s = letter.senderInfo || {};
  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const paragraphs = String(letter.content || "")
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${esc(letter.title || "Cover Letter")}</title>
<style>
  @page { size: A4; margin: 18mm 20mm; }
  * { box-sizing: border-box; }
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #111827; font-size: 10.5pt; line-height: 1.62; margin: 0; }
  header { border-bottom: 2px solid #2563eb; padding-bottom: 12px; margin-bottom: 20px; }
  h1 { font-size: 20pt; margin: 0; color: #0f172a; }
  .meta { font-size: 9.2pt; color: #475569; margin-top: 5px; }
  .date { color: #64748b; font-size: 9.5pt; margin-bottom: 14px; }
  .recipient { margin-bottom: 18px; font-size: 10pt; color: #1e293b; }
  p { margin: 0 0 12px; white-space: pre-line; }
</style>
</head>
<body>
  <header>
    <h1>${esc(s.fullName || "Applicant")}</h1>
    <div class="meta">${esc(
      [s.email, s.phone, s.location, s.linkedin].filter(Boolean).join(" · ")
    )}</div>
  </header>
  <div class="date">${esc(today)}</div>
  ${
    letter.companyName || letter.jobTitle
      ? `<div class="recipient">
          <strong>${esc(letter.hiringManager || "Hiring Manager")}</strong><br/>
          ${letter.companyName ? `${esc(letter.companyName)}<br/>` : ""}
          ${letter.jobTitle ? `Re: ${esc(letter.jobTitle)}` : ""}
        </div>`
      : ""
  }
  <main>
    ${paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
  </main>
</body>
</html>`;
}

module.exports = {
  buildResumeHtml,
  buildCoverLetterHtml,
};
