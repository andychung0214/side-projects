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

test("實用工具研究所將單車和其他工具分在兩個獨立面板", () => {
  const rendered = renderProjectSections(PROJECT_CATEGORIES, PROJECTS);
  const toolSection = rendered.split('id="category-tool"')[1].split("</section>")[0];
  const panelNames = (id) => {
    const panel = toolSection.split(`id="tool-panel-${id}"`)[1]?.split("</div>")[0] ?? "";
    return [...panel.matchAll(/<strong>([^<]+)<\/strong>/g)].map((match) => match[1]);
  };

  assert.match(toolSection, /aria-controls="tool-panel-bicycle"[^>]*>自転車<\/button>/);
  assert.match(toolSection, /aria-controls="tool-panel-other"[^>]*>其他工具<\/button>/);
  assert.deepEqual(panelNames("bicycle"), ["狂輪誌", "疾輪工房"]);
  assert.deepEqual(panelNames("other"), ["紙翼圖鑑", "去背", "台前桌球研習所", "曆見顧問案卷", "月下冷梗旅店", "秤心育兒指南", "迴身衣研所"]);
  assert.doesNotMatch(toolSection, /data-ungrouped-projects="tool"/);
});
