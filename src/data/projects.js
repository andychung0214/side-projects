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
]);

export const TOOL_TABS = Object.freeze([
  { id: "bicycle", label: "自転車" },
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
    url: "https://game.crownchung.tw/crown-bingo/",
  },
  {
    id: "woodland-rummikub",
    category: "game",
    tab: "board",
    name: "木間拉密",
    url: "https://game.crownchung.tw/woodland-rummikub/",
  },
  {
    id: "sumi-club",
    category: "game",
    tab: "board",
    name: "墨間牌社",
    url: "https://game.crownchung.tw/sumi-club/",
  },
  {
    id: "felt-and-fortune",
    category: "game",
    tab: "board",
    name: "半刻牌室",
    url: "https://game.crownchung.tw/felt-and-fortune/",
  },
  {
    id: "mojin-stage",
    category: "game",
    tab: "knowledge",
    name: "墨金字句",
    url: "https://game.crownchung.tw/mojin-stage/",
  },
  {
    id: "sakura-math-club",
    category: "game",
    tab: "math",
    name: "櫻花算術社",
    url: "https://game.crownchung.tw/sakura-math-club/",
  },
  {
    id: "shape-sum-atelier",
    category: "game",
    tab: "math",
    name: "形算小工房",
    url: "https://game.crownchung.tw/shape-sum-atelier/",
  },
  {
    id: "case-four",
    category: "game",
    tab: "puzzle",
    name: "數字偵探社",
    url: "https://game.crownchung.tw/case-four/",
  },
  {
    id: "idiom-loom",
    category: "game",
    tab: "knowledge",
    name: "字字成章",
    url: "https://game.crownchung.tw/idiom-loom/",
  },
  {
    id: "pattern-parade",
    category: "game",
    tab: "puzzle",
    name: "圖形規律王",
    url: "https://game.crownchung.tw/pattern-parade/",
  },
  {
    id: "color-mix-lab",
    category: "game",
    tab: "puzzle",
    name: "色彩調律所",
    url: "https://game.crownchung.tw/color-mix-lab/",
  },
  {
    id: "flag-notes",
    category: "game",
    tab: "knowledge",
    name: "旗語旅箋",
    url: "https://game.crownchung.tw/flag-notes/",
  },
  {
    id: "komorebi-grid",
    category: "game",
    tab: "board",
    name: "木漏日三子棋",
    url: "https://game.crownchung.tw/komorebi-grid/",
  },
  {
    id: "paperwing-parade",
    category: "game",
    tab: "family",
    name: "紙翼巡遊",
    url: "https://game.crownchung.tw/paperwing-parade/",
  },
  {
    id: "landmark-atlas",
    category: "game",
    tab: "knowledge",
    name: "尋國誌",
    url: "https://game.crownchung.tw/landmark-atlas/",
  },
  {
    id: "balance-garden",
    category: "game",
    tab: "puzzle",
    name: "平衡庭",
    url: "https://game.crownchung.tw/balance-garden/",
  },
  {
    id: "sanmoku-no-ma",
    category: "game",
    tab: "board",
    name: "三目之間",
    url: "https://game.crownchung.tw/sanmoku-no-ma/",
  },
  {
    id: "memory-garden",
    category: "game",
    tab: "puzzle",
    name: "記憶庭院",
    url: "https://game.crownchung.tw/memory-garden/",
  },
  {
    id: "curiosity-atlas",
    category: "game",
    tab: "knowledge",
    name: "小博士探險所",
    url: "https://game.crownchung.tw/curiosity-atlas/",
  },
  {
    id: "tsukikage-sudoku",
    category: "game",
    tab: "puzzle",
    name: "月影九宮",
    url: "https://game.crownchung.tw/tsukikage-sudoku/",
  },
  {
    id: "crown-ride-atlas",
    category: "tool",
    tab: "bicycle",
    name: "狂輪誌",
    url: "https://tool.crownchung.tw/crown-ride-atlas/#/home",
  },
  {
    id: "velo-atelier",
    category: "tool",
    tab: "bicycle",
    name: "疾輪工房",
    url: "https://game.crownchung.tw/velo-atelier/",
  },
  {
    id: "paper-flight-atlas",
    category: "tool",
    name: "紙翼圖鑑",
    url: "https://tool.crownchung.tw/paper-flight-atlas/",
  },
  {
    id: "perfect-cut",
    category: "tool",
    name: "去背",
    url: "https://tool.crownchung.tw/perfect-cut/",
  },
  {
    id: "tableside",
    category: "tool",
    name: "台前桌球研習所",
    url: "https://tool.crownchung.tw/tableside/",
  },
  {
    id: "koyomi-consult",
    category: "tool",
    name: "曆見顧問案卷",
    url: "https://tool.crownchung.tw/koyomi-consult/",
  },
  {
    id: "moonlit-punchline",
    category: "tool",
    name: "月下冷梗旅店",
    url: "https://tool.crownchung.tw/moonlit-punchline/",
  },
  {
    id: "libra-family-compass",
    category: "tool",
    name: "秤心育兒指南",
    url: "https://tool.crownchung.tw/libra-family-compass",
  },
  {
    id: "mawari-atelier",
    category: "tool",
    name: "迴身衣研所",
    url: "https://tool.crownchung.tw/mawari-atelier/",
  },
  {
    id: "an-mu-heng-life",
    category: "portfolio",
    name: "安暮恆生活",
    url: "https://shop.crownchung.tw/",
  },
  {
    id: "a-and-m-blog",
    category: "portfolio",
    name: "A & M Blog",
    url: "https://www.crownchung.tw/",
  },
  {
    id: "personal-resume",
    category: "portfolio",
    name: "個人履歷",
    url: "https://portfolio.crownchung.tw",
  },
  {
    id: "admin-login",
    category: "portfolio",
    name: "後台",
    url: "https://admin.crownchung.tw/#/auth/login",
  },
  {
    id: "forest-shadow-years",
    category: "portfolio",
    name: "森影歲月",
    url: "https://album.crownchung.tw/",
  },
  {
    id: "subscriptions",
    category: "portfolio",
    name: "訂閱",
    url: "https://subscriptions.crownchung.tw/",
  },
  {
    id: "prism-foundry",
    category: "reports",
    name: "稜光數據工房",
    url: "https://tool.crownchung.tw/prism-foundry",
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
