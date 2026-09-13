import test from "node:test";
import assert from "node:assert/strict";
import { renderProjectSections } from "../src/app.js";
import { PROJECT_CATEGORIES, PROJECTS } from "../src/data/projects.js";

test("實用工具研究所顯示秤心育兒指南", () => {
  const rendered = renderProjectSections(PROJECT_CATEGORIES, PROJECTS);
  const toolSectionStart = rendered.indexOf('id="category-tool"');
  const reportsSectionStart = rendered.indexOf('id="category-reports"');
  const toolSection = rendered.slice(toolSectionStart, reportsSectionStart);

  assert.match(toolSection, /實用工具研究所<br>07 LINKS/);
  assert.match(toolSection, /href="https:\/\/tool\.crownchung\.tw\/libra-family-compass"[\s\S]*秤心育兒指南/);
});
