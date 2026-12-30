export const PROJECT_CATEGORIES = Object.freeze([
  { id: "game", label: "親子益智遊戲廳", title: "親子益智遊戲廳" },
  { id: "tool", label: "實用工具研究所", title: "實用工具研究所" },
  { id: "portfolio", label: "作品集", title: "作品集" },
  { id: "reports", label: "數據報表分類", title: "數據報表分類" },
]);

export const GAME_TABS = Object.freeze([
  { id: "puzzle", label: "益智挑戰" },
  { id: "math", label: "數學遊戲" },
  { id: "knowledge", label: "知識挑戰" },
  { id: "family", label: "家庭團康" },
  { id: "board", label: "桌遊" },
  { id: "action-racing", label: "動作與競速" },
  { id: "rpg", label: "角色扮演" },
]);

export const TOOL_TABS = Object.freeze([
  { id: "bicycle", label: "自転車" },
  { id: "other", label: "其他工具" },
]);

export const CATEGORY_TABS = Object.freeze({
  game: GAME_TABS,
  tool: TOOL_TABS,
});

export const PROJECTS = Object.freeze([
  {
    id: "crown-bingo",
    category: "game",
    tab: "family",
    name: "祭典賓果",
    description: "節慶主題的親子賓果同樂遊戲",
    url: "https://game.crownchung.tw/crown-bingo/",
  },
  {
    id: "woodland-rummikub",
    category: "game",
    tab: "board",
    name: "木間拉密",
    description: "適合親子同樂的拉密牌組遊戲",
    url: "https://game.crownchung.tw/woodland-rummikub/",
  },
  {
    id: "sumi-club",
    category: "game",
    tab: "board",
    name: "墨間牌社",
    description: "文字與牌組結合的策略桌遊",
    url: "https://game.crownchung.tw/sumi-club/",
  },
  {
    id: "felt-and-fortune",
    category: "game",
    tab: "board",
    name: "半刻牌室",
    description: "適合短時間遊玩的輕量牌桌遊戲",
    url: "https://game.crownchung.tw/felt-and-fortune/",
  },
  {
    id: "mojin-stage",
    category: "game",
    tab: "knowledge",
    name: "墨金字句",
    description: "文字辨識與語句組合挑戰遊戲",
    url: "https://game.crownchung.tw/mojin-stage/",
  },
  {
    id: "sakura-math-club",
    category: "game",
    tab: "math",
    name: "櫻花算術社",
    description: "親子數學運算與心算練習遊戲",
    url: "https://game.crownchung.tw/sakura-math-club/",
  },
  {
    id: "shape-sum-atelier",
    category: "game",
    tab: "math",
    name: "形算小工房",
    description: "運用圖形進行加總與推理挑戰",
    url: "https://game.crownchung.tw/shape-sum-atelier/",
  },
  {
    id: "case-four",
    category: "game",
    tab: "puzzle",
    name: "數字偵探社",
    description: "數字推理與邏輯解謎挑戰遊戲",
    url: "https://game.crownchung.tw/case-four/",
  },
  {
    id: "idiom-loom",
    category: "game",
    tab: "knowledge",
    name: "字字成章",
    description: "成語辨識與文字組合挑戰遊戲",
    url: "https://game.crownchung.tw/idiom-loom/",
  },
  {
    id: "pattern-parade",
    category: "game",
    tab: "puzzle",
    name: "圖形規律王",
    description: "觀察圖形序列與規律變化的益智遊戲",
    url: "https://game.crownchung.tw/pattern-parade/",
  },
  {
    id: "color-mix-lab",
    category: "game",
    tab: "puzzle",
    name: "色彩調律所",
    description: "色彩混合與配色判斷挑戰遊戲",
    url: "https://game.crownchung.tw/color-mix-lab/",
  },
  {
    id: "flag-notes",
    category: "game",
    tab: "knowledge",
    name: "旗語旅箋",
    description: "認識世界旗幟與地理知識的挑戰遊戲",
    url: "https://game.crownchung.tw/flag-notes/",
  },
  {
    id: "komorebi-grid",
    category: "game",
    tab: "board",
    name: "木漏日三子棋",
    description: "木漏日風格的三子棋策略對戰",
    url: "https://game.crownchung.tw/komorebi-grid/",
  },
  {
    id: "paperwing-parade",
    category: "game",
    tab: "family",
    name: "紙翼巡遊",
    description: "紙飛機主題的親子互動遊戲",
    url: "https://game.crownchung.tw/paperwing-parade/",
  },
  {
    id: "landmark-atlas",
    category: "game",
    tab: "knowledge",
    name: "尋國誌",
    description: "探索國家地標與世界地理知識",
    url: "https://game.crownchung.tw/landmark-atlas/",
  },
  {
    id: "balance-garden",
    category: "game",
    tab: "puzzle",
    name: "平衡庭",
    description: "平衡配置與空間判斷的益智挑戰",
    url: "https://game.crownchung.tw/balance-garden/",
  },
  {
    id: "sanmoku-no-ma",
    category: "game",
    tab: "board",
    name: "三目之間",
    description: "三子棋類型的雙人策略對戰遊戲",
    url: "https://game.crownchung.tw/sanmoku-no-ma/",
  },
  {
    id: "memory-garden",
    category: "game",
    tab: "puzzle",
    name: "記憶庭院",
    description: "圖像記憶與配對反應練習遊戲",
    url: "https://game.crownchung.tw/memory-garden/",
  },
  {
    id: "curiosity-atlas",
    category: "game",
    tab: "knowledge",
    name: "小博士探險所",
    description: "親子常識與好奇心探索的知識遊戲",
    url: "https://game.crownchung.tw/curiosity-atlas/",
  },
  {
    id: "tsukikage-sudoku",
    category: "game",
    tab: "puzzle",
    name: "月影九宮",
    description: "九宮格數字排列與邏輯挑戰遊戲",
    url: "https://game.crownchung.tw/tsukikage-sudoku/",
  },
  {
    id: "kotoba-orbit",
    category: "game",
    tab: "knowledge",
    name: "言葉軌道",
    description: "文字詞彙與語言反應挑戰遊戲",
    url: "https://game.crownchung.tw/kotoba-orbit/",
  },
  {
    id: "sprint-after-nine",
    category: "game",
    tab: "puzzle",
    name: "九點以後",
    description: "限時反應與節奏判斷的益智遊戲",
    url: "https://game.crownchung.tw/sprint-after-nine/",
  },
  {
    id: "xinhai-alley-shift",
    category: "game",
    tab: "action-racing",
    name: "辛亥巷戰",
    description: "以臺北辛亥路巷弄為舞臺的限時 3D 動作遊戲",
    url: "https://andychung0214.github.io/xinhai-alley-shift/",
  },
  {
    id: "morning-dispatch",
    category: "game",
    tab: "action-racing",
    name: "朝日速遞",
    description: "騎公路車穿越湘南海岸，沿途配送報紙與羊奶",
    url: "https://andychung0214.github.io/morning-dispatch/",
  },
  {
    id: "touge-afterglow",
    category: "game",
    tab: "action-racing",
    name: "峠・殘光",
    description: "駕駛經典跑車，在日本山道展開 3D 競速",
    url: "https://andychung0214.github.io/touge-afterglow/",
  },
  {
    id: "mistbound-jianghu",
    category: "game",
    tab: "rpg",
    name: "煙雨孤行",
    description: "探索武俠城鎮，以回合制戰棋闖蕩江湖",
    url: "https://andychung0214.github.io/mistbound-jianghu/",
  },
  {
    id: "dodge-rush",
    category: "game",
    tab: "family",
    name: "Dodge Rush 熱鬥躲避球",
    description: "復古像素風的三對三躲避球，支援雙人同機對戰",
    url: "https://andychung0214.github.io/dodge-rush/",
  },
  {
    id: "hidehue",
    category: "game",
    tab: "family",
    name: "隱色 HideHue",
    description: "化身變色龍，和朋友連線玩 3D 捉迷藏",
    url: "https://andychung0214.github.io/hidehue/",
  },
  {
    id: "aetherfall-rpg",
    category: "game",
    tab: "rpg",
    name: "星隕神域 Aetherfall",
    description: "透過轉珠連消與神祇組隊，挑戰神話關卡",
    url: "https://andychung0214.github.io/aetherfall-rpg/",
  },
  {
    id: "sprout-island",
    category: "game",
    tab: "knowledge",
    name: "小芽探險島",
    description: "適合 2～8 歲，透過遊戲探索英語、數學與科學",
    url: "https://andychung0214.github.io/sprout-island/",
  },
  {
    id: "crown-ride-atlas",
    category: "tool",
    tab: "bicycle",
    name: "狂輪誌",
    description: "台灣公路車路線與騎乘規劃工具",
    url: "https://tool.crownchung.tw/crown-ride-atlas/#/home",
  },
  {
    id: "velo-atelier",
    category: "tool",
    tab: "bicycle",
    name: "疾輪工房",
    description: "單車騎乘與路線探索的實用工具",
    url: "https://game.crownchung.tw/velo-atelier/",
  },
  {
    id: "paper-flight-atlas",
    category: "tool",
    tab: "other",
    name: "紙翼圖鑑",
    description: "紙飛機摺法與飛行知識圖鑑",
    url: "https://tool.crownchung.tw/paper-flight-atlas/",
  },
  {
    id: "perfect-cut",
    category: "tool",
    tab: "other",
    name: "去背",
    description: "快速移除圖片背景的影像工具",
    url: "https://tool.crownchung.tw/perfect-cut/",
  },
  {
    id: "tableside",
    category: "tool",
    tab: "other",
    name: "台前桌球研習所",
    description: "桌球技巧、訓練與教學資源入口",
    url: "https://tool.crownchung.tw/tableside/",
  },
  {
    id: "koyomi-consult",
    category: "tool",
    tab: "other",
    name: "曆見顧問案卷",
    description: "命理顧問諮詢與案例整理入口",
    url: "https://tool.crownchung.tw/koyomi-consult/",
  },
  {
    id: "moonlit-punchline",
    category: "tool",
    tab: "other",
    name: "月下冷梗旅店",
    description: "冷笑話與冷梗收藏瀏覽入口",
    url: "https://tool.crownchung.tw/moonlit-punchline/",
  },
  {
    id: "libra-family-compass",
    category: "tool",
    tab: "other",
    name: "秤心育兒指南",
    description: "親子育兒資訊與家庭平衡指南",
    url: "https://tool.crownchung.tw/libra-family-compass",
  },
  {
    id: "mawari-atelier",
    category: "tool",
    tab: "other",
    name: "迴身衣研所",
    description: "衣著與生活風格整理實驗室",
    url: "https://tool.crownchung.tw/mawari-atelier/",
  },
  {
    id: "an-mu-heng-life",
    category: "portfolio",
    name: "安暮恆生活",
    description: "安暮恆生活品牌與線上商店入口",
    url: "https://shop.crownchung.tw/",
  },
  {
    id: "a-and-m-blog",
    category: "portfolio",
    name: "A & M Blog",
    description: "A & M 的生活文章與部落格入口",
    url: "https://www.crownchung.tw/",
  },
  {
    id: "personal-resume",
    category: "portfolio",
    name: "個人履歷",
    description: "個人經歷、技能與作品履歷展示",
    url: "https://portfolio.crownchung.tw",
  },
  {
    id: "admin-login",
    category: "portfolio",
    name: "後台",
    description: "個人 side projects 的管理後台入口",
    url: "https://admin.crownchung.tw/#/auth/login",
  },
  {
    id: "forest-shadow-years",
    category: "portfolio",
    name: "森影歲月",
    description: "影像相簿與生活記錄展示入口",
    url: "https://album.crownchung.tw/",
  },
  {
    id: "subscriptions",
    category: "portfolio",
    name: "訂閱",
    description: "訂閱服務與會員內容管理入口",
    url: "https://subscriptions.crownchung.tw/",
  },
  {
    id: "osaka-run-2026",
    category: "portfolio",
    name: "大阪馬拉松3D回放",
    description: "沿著 Garmin 軌跡回放 2026 大阪馬拉松",
    url: "https://andychung0214.github.io/osaka-run-2026/?v=3b49407",
  },
  {
    id: "prism-foundry",
    category: "reports",
    name: "稜光數據工房",
    description: "數據報表整理與視覺化分析工具",
    url: "https://tool.crownchung.tw/prism-foundry",
  },
  {
    id: "garmin-activity-history",
    category: "reports",
    name: "鍾狂的運動活動歷程",
    description: "瀏覽 Garmin 跑步與騎乘紀錄、GPS 軌跡及統計圖表",
    url: "https://andychung0214.github.io/garmin-activity-history/",
  },
]);

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

export function validateProjectData(categories, projects, gameTabs = GAME_TABS, categoryTabs = CATEGORY_TABS) {
  if (!Array.isArray(categories) || categories.length === 0) {
    throw new Error("至少需要一個專案分類。");
  }

  const categoryIds = new Set();
  for (const category of categories) {
    if (!isNonEmptyString(category?.id) || !isNonEmptyString(category?.label) || !isNonEmptyString(category?.title)) {
      throw new Error("專案分類必須包含非空的 id、label 與 title。");
    }
    if (categoryIds.has(category.id)) {
      throw new Error(`專案分類 ID 重複：${category.id}`);
    }
    categoryIds.add(category.id);
  }

  if (!Array.isArray(gameTabs) || gameTabs.length === 0) {
    throw new Error("至少需要一個遊戲頁籤。");
  }

  const gameTabIds = new Set();
  for (const tab of gameTabs) {
    if (!isNonEmptyString(tab?.id) || !isNonEmptyString(tab?.label)) {
      throw new Error("遊戲頁籤必須包含非空的 id 與 label。");
    }
    if (gameTabIds.has(tab.id)) {
      throw new Error(`遊戲頁籤 ID 重複：${tab.id}`);
    }
    gameTabIds.add(tab.id);
  }

  const categoryTabIds = new Map(
    Object.entries(categoryTabs ?? {}).map(([categoryId, tabs]) => [
      categoryId,
      new Set((tabs ?? []).map((tab) => tab.id)),
    ]),
  );

  if (!Array.isArray(projects) || projects.length === 0) {
    throw new Error("至少需要一個 side project 連結。");
  }

  const projectIds = new Set();
  for (const project of projects) {
    if (!isNonEmptyString(project?.id) || !isNonEmptyString(project?.category) || !isNonEmptyString(project?.name) || !isNonEmptyString(project?.url)) {
      throw new Error("專案連結必須包含非空的 id、category、name 與 url。");
    }
    if (!isNonEmptyString(project?.description)) {
      throw new Error(`專案連結必須包含非空的用途說明：${project.name}`);
    }
    if (projectIds.has(project.id)) {
      throw new Error(`專案 ID 重複：${project.id}`);
    }
    if (!categoryIds.has(project.category)) {
      throw new Error(`專案使用不存在的分類：${project.category}`);
    }
    if (project.category === "game" && !gameTabIds.has(project.tab)) {
      throw new Error(`遊戲專案使用不存在的頁籤：${project.tab}`);
    }
    if (project.category !== "game" && project.tab !== undefined) {
      const tabIds = categoryTabIds.get(project.category);
      if (!tabIds?.has(project.tab)) {
        throw new Error(`專案使用不存在的頁籤：${project.tab}`);
      }
    }
    if (!project.url.startsWith("https://")) {
      throw new Error(`專案網址必須使用 HTTPS：${project.url}`);
    }
    projectIds.add(project.id);
  }

  return true;
}

validateProjectData(PROJECT_CATEGORIES, PROJECTS);
