import test from "node:test";
import assert from "node:assert/strict";
import { initGameTabs, renderProjectSections } from "../src/app.js";
import { PROJECT_CATEGORIES, PROJECTS } from "../src/data/projects.js";

const rendered = renderProjectSections(PROJECT_CATEGORIES, PROJECTS);
const gameTabIds = ["puzzle", "math", "knowledge", "family", "board", "action-racing", "rpg"];

test("親子益智遊戲廳產生七個可存取頁籤與面板", () => {
  assert.equal((rendered.match(/data-game-tab="/g) ?? []).length, 7);
  assert.equal((rendered.match(/data-game-panel="/g) ?? []).length, 7);
  assert.match(rendered, /role="tablist" aria-label="親子益智遊戲廳遊戲頁籤"/);

  for (const tabId of gameTabIds) {
    assert.match(rendered, new RegExp(`data-game-tab="${tabId}"`));
    assert.match(rendered, new RegExp(`id="game-panel-${tabId}"`));
    assert.match(rendered, new RegExp(`aria-controls="game-panel-${tabId}"`));
  }

  assert.match(rendered, /aria-selected="true"/);
  assert.match(rendered, /id="game-panel-puzzle"[^>]*>/);
});

test("遊戲頁籤面板只包含所屬遊戲連結", () => {
  const panelRanges = gameTabIds.map((tabId, index, tabIds) => {
    const start = rendered.indexOf(`id="game-panel-${tabId}"`);
    const nextStart = index < tabIds.length - 1
      ? rendered.indexOf(`id="game-panel-${tabIds[index + 1]}"`)
      : rendered.indexOf(`<section class="project-section" id="category-tool"`);
    return rendered.slice(start, nextStart);
  });

  assert.match(panelRanges[0], /數字偵探社|圖形規律王|色彩調律所|平衡庭|記憶庭院|月影九宮/);
  assert.doesNotMatch(panelRanges[0], /櫻花算術社|祭典賓果|木間拉密|墨間牌社|半刻牌室/);
  assert.match(panelRanges[1], /櫻花算術社|形算小工房/);
  assert.doesNotMatch(panelRanges[1], /數字偵探社|小博士探險所/);
  assert.match(panelRanges[2], /墨金字句|字字成章|旗語旅箋|尋國誌|小博士探險所/);
  assert.doesNotMatch(panelRanges[2], /祭典賓果|木間拉密|櫻花算術社/);
  assert.match(panelRanges[3], /祭典賓果|紙翼巡遊/);
  assert.doesNotMatch(panelRanges[3], /數字偵探社|木間拉密|墨間牌社|半刻牌室/);
  assert.match(panelRanges[4], /木間拉密|墨間牌社|半刻牌室|木漏日三子棋|三目之間/);
  assert.doesNotMatch(panelRanges[4], /祭典賓果|小博士探險所/);

  for (const [panelIndex, names] of [
    [3, ["Dodge Rush 熱鬥躲避球", "隱色 HideHue"]],
    [5, ["辛亥巷戰", "朝日速遞", "峠・殘光"]],
    [6, ["煙雨孤行", "星隕神域 Aetherfall"]],
  ]) {
    for (const name of names) {
      const matchingPanels = panelRanges.filter((panel) => panel.includes(`<strong>${name}</strong>`));
      assert.deepEqual(matchingPanels, [panelRanges[panelIndex]], name);
    }
  }
});

test("新增遊戲入口放在適合的頁籤", () => {
  const knowledgePanelStart = rendered.indexOf('id="game-panel-knowledge"');
  const familyPanelStart = rendered.indexOf('id="game-panel-family"');
  const puzzlePanelStart = rendered.indexOf('id="game-panel-puzzle"');
  const knowledgePanel = rendered.slice(knowledgePanelStart, familyPanelStart);
  const puzzlePanel = rendered.slice(puzzlePanelStart, knowledgePanelStart);

  assert.match(knowledgePanel, /言葉軌道/);
  assert.match(knowledgePanel, /href="https:\/\/game\.crownchung\.tw\/kotoba-orbit\/"/);
  assert.match(puzzlePanel, /九點以後/);
  assert.match(puzzlePanel, /href="https:\/\/game\.crownchung\.tw\/sprint-after-nine\/"/);
});

class FakeTab {
  constructor(tabId) {
    this.attributes = new Map([
      ["data-game-tab", tabId],
      ["aria-selected", "false"],
      ["tabindex", "-1"],
    ]);
    this.listeners = new Map();
    this.focused = false;
  }

  getAttribute(name) {
    return this.attributes.get(name) ?? null;
  }

  setAttribute(name, value) {
    this.attributes.set(name, value);
  }

  addEventListener(name, listener) {
    this.listeners.set(name, listener);
  }

  focus() {
    this.focused = true;
  }

  dispatch(name, event = {}) {
    this.listeners.get(name)?.(event);
  }
}

class FakePanel {
  constructor(tabId) {
    this.attributes = new Map([["data-game-panel", tabId]]);
    this.hidden = true;
  }

  getAttribute(name) {
    return this.attributes.get(name) ?? null;
  }
}

test("遊戲頁籤支援點擊與鍵盤切換", () => {
  const tabs = gameTabIds.map((tabId) => new FakeTab(tabId));
  const panels = gameTabIds.map((tabId) => new FakePanel(tabId));
  const tabList = {
    querySelectorAll: () => tabs,
  };
  const root = {
    querySelector: () => tabList,
    querySelectorAll: () => panels,
  };

  tabs[0].setAttribute("aria-selected", "true");
  tabs[0].setAttribute("tabindex", "0");
  panels[0].hidden = false;

  assert.equal(initGameTabs(root), true);

  tabs[1].dispatch("click");
  assert.equal(tabs[1].getAttribute("aria-selected"), "true");
  assert.equal(tabs[0].getAttribute("aria-selected"), "false");
  assert.equal(panels[0].hidden, true);
  assert.equal(panels[1].hidden, false);

  const rightArrow = { key: "ArrowRight", preventDefaultCalled: false, preventDefault() { this.preventDefaultCalled = true; } };
  tabs[1].dispatch("keydown", rightArrow);
  assert.equal(rightArrow.preventDefaultCalled, true);
  assert.equal(tabs[2].getAttribute("aria-selected"), "true");
  assert.equal(tabs[2].focused, true);
  assert.equal(panels[2].hidden, false);

  tabs[2].dispatch("keydown", { key: "End", preventDefault() {} });
  assert.equal(tabs[6].getAttribute("aria-selected"), "true");
  assert.equal(panels[6].hidden, false);
  tabs[6].dispatch("keydown", { key: "Home", preventDefault() {} });
  assert.equal(tabs[0].getAttribute("aria-selected"), "true");
  assert.equal(panels[0].hidden, false);
});
