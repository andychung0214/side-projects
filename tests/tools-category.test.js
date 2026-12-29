import test from "node:test";
import assert from "node:assert/strict";
import { renderProjectSections } from "../src/app.js";
import { PROJECT_CATEGORIES, PROJECTS } from "../src/data/projects.js";

test("實用工具研究所顯示秤心育兒指南", () => {
  const rendered = renderProjectSections(PROJECT_CATEGORIES, PROJECTS);
  const toolSectionStart = rendered.indexOf('id="category-tool"');
  const reportsSectionStart = rendered.indexOf('id="category-reports"');
  const toolSection = rendered.slice(toolSectionStart, reportsSectionStart);

  assert.match(toolSection, /實用工具研究所<br>09 LINKS/);
  assert.match(toolSection, /href="https:\/\/tool\.crownchung\.tw\/libra-family-compass"[\s\S]*秤心育兒指南/);
});

test("實用工具研究所的自転車頁籤只顯示兩個單車入口", () => {
  const rendered = renderProjectSections(PROJECT_CATEGORIES, PROJECTS);
  const toolSectionStart = rendered.indexOf('id="category-tool"');
  const reportsSectionStart = rendered.indexOf('id="category-reports"');
  const toolSection = rendered.slice(toolSectionStart, reportsSectionStart);
  const bicyclePanelStart = toolSection.indexOf('id="tool-panel-bicycle"');
  const ungroupedStart = toolSection.indexOf('data-ungrouped-projects="tool"');
  const bicyclePanel = toolSection.slice(bicyclePanelStart, ungroupedStart);

  assert.match(toolSection, /data-category-tabs="tool"/);
  assert.match(toolSection, /自転車/);
  assert.match(bicyclePanel, /狂輪誌/);
  assert.match(bicyclePanel, /疾輪工房/);
  assert.doesNotMatch(bicyclePanel, /紙翼圖鑑|去背|台前桌球研習所|曆見顧問案卷|月下冷梗旅店|秤心育兒指南|迴身衣研所/);

  const ungroupedProjectsStart = toolSection.indexOf('data-ungrouped-projects="tool"');
  const ungroupedProjects = toolSection.slice(ungroupedProjectsStart);
  for (const name of ["紙翼圖鑑", "去背", "台前桌球研習所", "曆見顧問案卷", "月下冷梗旅店", "秤心育兒指南", "迴身衣研所"]) {
    assert.match(ungroupedProjects, new RegExp(name));
  }
});
