import test from "node:test";
import assert from "node:assert/strict";
import {
  GAME_TABS,
  TOOL_TABS,
  PROJECT_CATEGORIES,
  PROJECTS,
  validateProjectData,
} from "../src/data/projects.js";

test("遊戲頁籤順序固定", () => {
  assert.deepEqual(GAME_TABS.map((tab) => tab.id), ["puzzle", "math", "knowledge", "family", "board", "action-racing", "rpg"]);
  assert.deepEqual(GAME_TABS.map((tab) => tab.label), ["益智挑戰", "數學遊戲", "知識挑戰", "家庭團康", "桌遊", "動作與競速", "角色扮演"]);
});

test("工具頁籤順序固定", () => {
  assert.deepEqual(TOOL_TABS.map((tab) => tab.id), ["bicycle", "other"]);
  assert.deepEqual(TOOL_TABS.map((tab) => tab.label), ["自転車", "其他工具"]);
});

test("包含四個入口分類", () => {
  assert.deepEqual(PROJECT_CATEGORIES.map((category) => category.id), ["game", "tool", "portfolio", "reports"]);
  assert.deepEqual(PROJECT_CATEGORIES.map((category) => category.label), ["親子益智遊戲廳", "實用工具研究所", "作品集", "數據報表分類"]);
  assert.deepEqual(PROJECT_CATEGORIES.map((category) => category.title), ["親子益智遊戲廳", "實用工具研究所", "作品集", "數據報表分類"]);
});

test("包含 48 個指定專案與正確網址", () => {
  assert.equal(PROJECTS.length, 48);
  assert.deepEqual(PROJECTS.map((project) => project.name), [
    "祭典賓果",
    "木間拉密",
    "墨間牌社",
    "半刻牌室",
    "墨金字句",
    "櫻花算術社",
    "形算小工房",
    "數字偵探社",
    "字字成章",
    "圖形規律王",
    "色彩調律所",
    "旗語旅箋",
    "木漏日三子棋",
    "紙翼巡遊",
    "尋國誌",
    "平衡庭",
    "三目之間",
    "記憶庭院",
    "小博士探險所",
    "月影九宮",
    "言葉軌道",
    "九點以後",
    "辛亥巷戰",
    "朝日速遞",
    "峠・殘光",
    "煙雨孤行",
    "Dodge Rush 熱鬥躲避球",
    "隱色 HideHue",
    "星隕神域 Aetherfall",
    "小芽探險島",
    "狂輪誌",
    "疾輪工房",
    "紙翼圖鑑",
    "去背",
    "台前桌球研習所",
    "曆見顧問案卷",
    "月下冷梗旅店",
    "秤心育兒指南",
    "迴身衣研所",
    "安暮恆生活",
    "A & M Blog",
    "個人履歷",
    "後台",
    "森影歲月",
    "訂閱",
    "大阪馬拉松3D回放",
    "稜光數據工房",
    "鍾狂的運動活動歷程",
  ]);
  assert.deepEqual(PROJECTS.map((project) => project.url), [
    "https://game.crownchung.tw/crown-bingo/",
    "https://game.crownchung.tw/woodland-rummikub/",
    "https://game.crownchung.tw/sumi-club/",
    "https://game.crownchung.tw/felt-and-fortune/",
    "https://game.crownchung.tw/mojin-stage/",
    "https://game.crownchung.tw/sakura-math-club/",
    "https://game.crownchung.tw/shape-sum-atelier/",
    "https://game.crownchung.tw/case-four/",
    "https://game.crownchung.tw/idiom-loom/",
    "https://game.crownchung.tw/pattern-parade/",
    "https://game.crownchung.tw/color-mix-lab/",
    "https://game.crownchung.tw/flag-notes/",
    "https://game.crownchung.tw/komorebi-grid/",
    "https://game.crownchung.tw/paperwing-parade/",
    "https://game.crownchung.tw/landmark-atlas/",
    "https://game.crownchung.tw/balance-garden/",
    "https://game.crownchung.tw/sanmoku-no-ma/",
    "https://game.crownchung.tw/memory-garden/",
    "https://game.crownchung.tw/curiosity-atlas/",
    "https://game.crownchung.tw/tsukikage-sudoku/",
    "https://game.crownchung.tw/kotoba-orbit/",
    "https://game.crownchung.tw/sprint-after-nine/",
    "https://andychung0214.github.io/xinhai-alley-shift/",
    "https://andychung0214.github.io/morning-dispatch/",
    "https://andychung0214.github.io/touge-afterglow/",
    "https://andychung0214.github.io/mistbound-jianghu/",
    "https://andychung0214.github.io/dodge-rush/",
    "https://andychung0214.github.io/hidehue/",
    "https://andychung0214.github.io/aetherfall-rpg/",
    "https://andychung0214.github.io/sprout-island/",
    "https://tool.crownchung.tw/crown-ride-atlas/#/home",
    "https://game.crownchung.tw/velo-atelier/",
    "https://tool.crownchung.tw/paper-flight-atlas/",
    "https://tool.crownchung.tw/perfect-cut/",
    "https://tool.crownchung.tw/tableside/",
    "https://tool.crownchung.tw/koyomi-consult/",
    "https://tool.crownchung.tw/moonlit-punchline/",
    "https://tool.crownchung.tw/libra-family-compass",
    "https://tool.crownchung.tw/mawari-atelier/",
    "https://shop.crownchung.tw/",
    "https://www.crownchung.tw/",
    "https://portfolio.crownchung.tw",
    "https://admin.crownchung.tw/#/auth/login",
    "https://album.crownchung.tw/",
    "https://subscriptions.crownchung.tw/",
    "https://andychung0214.github.io/osaka-run-2026/?v=3b49407",
    "https://tool.crownchung.tw/prism-foundry",
    "https://andychung0214.github.io/garmin-activity-history/",
  ]);
});

test("資料 ID、分類與網址格式有效", () => {
  assert.equal(validateProjectData(PROJECT_CATEGORIES, PROJECTS), true);
  assert.equal(new Set(PROJECTS.map((project) => project.id)).size, PROJECTS.length);
});

test("每個專案都包含用途說明", () => {
  assert.equal(PROJECTS.every((project) => typeof project.description === "string" && project.description.trim().length > 0), true);
});

test("資料驗證拒絕空白用途說明", () => {
  const projectWithoutDescription = { ...PROJECTS[0], description: "  " };
  assert.throws(
    () => validateProjectData(PROJECT_CATEGORIES, [projectWithoutDescription]),
    /用途說明/,
  );
});

test("30 個遊戲連結分配至指定頁籤", () => {
  const gameTabByName = Object.fromEntries(
    PROJECTS
      .filter((project) => project.category === "game")
      .map((project) => [project.name, project.tab]),
  );

  assert.deepEqual(gameTabByName, {
    "祭典賓果": "family",
    "木間拉密": "board",
    "墨間牌社": "board",
    "半刻牌室": "board",
    "墨金字句": "knowledge",
    "櫻花算術社": "math",
    "形算小工房": "math",
    "數字偵探社": "puzzle",
    "字字成章": "knowledge",
    "圖形規律王": "puzzle",
    "色彩調律所": "puzzle",
    "旗語旅箋": "knowledge",
    "木漏日三子棋": "board",
    "紙翼巡遊": "family",
    "尋國誌": "knowledge",
    "平衡庭": "puzzle",
    "三目之間": "board",
    "記憶庭院": "puzzle",
    "小博士探險所": "knowledge",
    "月影九宮": "puzzle",
    "言葉軌道": "knowledge",
    "九點以後": "puzzle",
    "辛亥巷戰": "action-racing",
    "朝日速遞": "action-racing",
    "峠・殘光": "action-racing",
    "煙雨孤行": "rpg",
    "Dodge Rush 熱鬥躲避球": "family",
    "隱色 HideHue": "family",
    "星隕神域 Aetherfall": "rpg",
    "小芽探險島": "knowledge",
  });
});

test("工具連結全部分配到自転車或其他工具頁籤", () => {
  const toolTabByName = Object.fromEntries(
    PROJECTS
      .filter((project) => project.category === "tool")
      .map((project) => [project.name, project.tab]),
  );

  assert.deepEqual(toolTabByName, {
    "狂輪誌": "bicycle",
    "疾輪工房": "bicycle",
    "紙翼圖鑑": "other",
    "去背": "other",
    "台前桌球研習所": "other",
    "曆見顧問案卷": "other",
    "月下冷梗旅店": "other",
    "秤心育兒指南": "other",
    "迴身衣研所": "other",
  });
});
