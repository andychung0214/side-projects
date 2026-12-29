import fs from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { escapeHtml, renderProjectSections } from "../src/app.js";
import { PROJECT_CATEGORIES, PROJECTS } from "../src/data/projects.js";

test("每張動態入口卡片呈現對應專案的用途說明", () => {
  const rendered = renderProjectSections(PROJECT_CATEGORIES, PROJECTS);

  assert.equal((rendered.match(/class="project-description"/g) ?? []).length, PROJECTS.length);
  for (const project of PROJECTS) {
    assert.ok(rendered.includes(`<span class="project-description">${escapeHtml(project.description)}</span>`), project.name);
  }
});

test("首頁靜態備用卡片保留對應連結、名稱與用途說明", () => {
  const html = fs.readFileSync("index.html", "utf8");

  assert.equal((html.match(/class="project-description"/g) ?? []).length, PROJECTS.length);
  for (const project of PROJECTS) {
    const section = html.split(`id="category-${project.category}"`)[1]?.split("</section>")[0];
    const card = section?.split(`href="${escapeHtml(project.url)}"`)[1]?.split("</a>")[0];
    assert.ok(card?.includes(`<strong>${escapeHtml(project.name)}</strong>`), project.name);
    assert.ok(card?.includes(`<span class="project-description">${escapeHtml(project.description)}</span>`), project.name);
  }
});

test("大阪馬拉松回放在動態作品集保留版本參數", () => {
  const rendered = renderProjectSections(PROJECT_CATEGORIES, PROJECTS);
  const portfolio = rendered.split('id="category-portfolio"')[1]?.split("</section>")[0];
  const url = "https://andychung0214.github.io/osaka-run-2026/?v=3b49407";
  const card = portfolio?.split(`href="${url}"`)[1]?.split("</a>")[0];

  assert.ok(card?.includes("<strong>大阪馬拉松3D回放</strong>"));
});
