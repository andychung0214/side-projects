import { CATEGORY_TABS, PROJECT_CATEGORIES, PROJECTS } from "./data/projects.js";

const HTML_ESCAPE_MAP = Object.freeze({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
});

const CATEGORY_EYEBROWS = Object.freeze({
  game: "PLAYABLE WORKS",
  tool: "USEFUL THINGS",
  portfolio: "SELECTED WORKS",
  reports: "DATA REPORTS",
});

export function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => HTML_ESCAPE_MAP[character]);
}

export function renderCategoryNav(categories) {
  return categories.map((category, index) => `
    <a href="#category-${escapeHtml(category.id)}">
      <span>${String(index + 1).padStart(2, "0")}</span>
      ${escapeHtml(category.label)}
    </a>`).join("");
}

function renderProjectCard(project, index, category) {
  return `
    <a class="project-card" href="${escapeHtml(project.url)}">
      <span class="project-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="project-kind">${escapeHtml(category.id.toUpperCase())}</span>
      <strong>${escapeHtml(project.name)}</strong>
      <span class="project-description">${escapeHtml(project.description)}</span>
      <span class="project-arrow" aria-hidden="true">↗</span>
    </a>`;
}

function renderCategoryTabs(category) {
  const tabs = CATEGORY_TABS[category.id] ?? [];
  const isGame = category.id === "game";
  const tabsClass = isGame ? "game-tabs" : "category-tabs";
  const tabClass = isGame ? "game-tab" : "category-tab";

  return `
        <div class="${tabsClass}" data-category-tabs="${escapeHtml(category.id)}"${isGame ? " data-game-tabs" : ""} role="tablist" aria-label="${escapeHtml(category.label)}${isGame ? "遊戲" : ""}頁籤">
          ${tabs.map((tab, index) => `
            <button class="${tabClass}" type="button" role="tab" id="${escapeHtml(category.id)}-tab-${escapeHtml(tab.id)}" data-category-tab="${escapeHtml(category.id)}:${escapeHtml(tab.id)}"${isGame ? ` data-game-tab="${escapeHtml(tab.id)}"` : ""} aria-controls="${escapeHtml(category.id)}-panel-${escapeHtml(tab.id)}" aria-selected="${index === 0}" tabindex="${index === 0 ? "0" : "-1"}">${escapeHtml(tab.label)}</button>`).join("")}
        </div>`;
}

function renderCategoryPanels(category, categoryProjects) {
  const projectIndexById = new Map(categoryProjects.map((project, index) => [project.id, index]));
  const tabs = CATEGORY_TABS[category.id] ?? [];
  const isGame = category.id === "game";
  const panelClass = isGame ? "game-tab-panel" : "category-tab-panel";

  return tabs.map((tab, index) => {
    const tabProjects = categoryProjects.filter((project) => project.tab === tab.id);
    const isActive = index === 0;
    return `
        <div class="${panelClass}" data-category-panel="${escapeHtml(category.id)}:${escapeHtml(tab.id)}"${isGame ? ` data-game-panel="${escapeHtml(tab.id)}"` : ""} id="${escapeHtml(category.id)}-panel-${escapeHtml(tab.id)}" role="tabpanel" aria-labelledby="${escapeHtml(category.id)}-tab-${escapeHtml(tab.id)}" tabindex="0"${isActive ? "" : " hidden"}>
          <div class="project-grid">
            ${tabProjects.map((project) => renderProjectCard(project, projectIndexById.get(project.id), category)).join("")}
          </div>
        </div>`;
  }).join("");
}

function renderUngroupedProjects(category, categoryProjects) {
  const ungroupedProjects = categoryProjects.filter((project) => project.tab === undefined);
  if (ungroupedProjects.length === 0) return "";

  const projectIndexById = new Map(categoryProjects.map((project, index) => [project.id, index]));
  return `
        <div class="untabbed-projects" data-ungrouped-projects="${escapeHtml(category.id)}">
          <div class="project-grid">
            ${ungroupedProjects.map((project) => renderProjectCard(project, projectIndexById.get(project.id), category)).join("")}
          </div>
        </div>`;
}

export function renderProjectSections(categories, projects) {
  return categories.map((category, categoryIndex) => {
    const categoryProjects = projects.filter((project) => project.category === category.id);
    return `
      <section class="project-section" id="category-${escapeHtml(category.id)}" aria-labelledby="category-${escapeHtml(category.id)}-title">
        <div class="section-heading">
          <div>
            <p class="eyebrow">${String(categoryIndex + 1).padStart(2, "0")} / ${CATEGORY_EYEBROWS[category.id] ?? "SELECTED WORKS"}</p>
            <h2 id="category-${escapeHtml(category.id)}-title">${escapeHtml(category.label)}</h2>
          </div>
          <p class="section-caption">${escapeHtml(category.title)}<br>${String(categoryProjects.length).padStart(2, "0")} LINKS</p>
        </div>
        ${CATEGORY_TABS[category.id]?.length
          ? `${renderCategoryTabs(category)}${renderCategoryPanels(category, categoryProjects)}${renderUngroupedProjects(category, categoryProjects)}`
          : `<div class="project-grid">
          ${categoryProjects.map((project, index) => renderProjectCard(project, index, category)).join("")}
        </div>`}
      </section>`;
  }).join("");
}

function initTabGroup(tabs, panels, getTabId, getPanelId) {
  const activateTab = (tabId, moveFocus = false) => {
    tabs.forEach((tab) => {
      const isActive = getTabId(tab) === tabId;
      tab.setAttribute("aria-selected", String(isActive));
      tab.setAttribute("tabindex", isActive ? "0" : "-1");
    });
    panels.forEach((panel) => {
      panel.hidden = getPanelId(panel) !== tabId;
    });
    if (moveFocus) tabs.find((tab) => getTabId(tab) === tabId)?.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(getTabId(tab)));
    tab.addEventListener("keydown", (event) => {
      let nextIndex = index;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      if (nextIndex === index) return;
      event.preventDefault();
      activateTab(getTabId(tabs[nextIndex]), true);
    });
  });
}

export function initGameTabs(rootRef = globalThis.document) {
  const tabList = rootRef?.querySelector?.("[data-game-tabs]");
  if (!tabList) return false;

  const tabs = [...tabList.querySelectorAll('[role="tab"]')];
  const panels = [...rootRef.querySelectorAll("[data-game-panel]")];
  initTabGroup(tabs, panels, (tab) => tab.getAttribute("data-game-tab"), (panel) => panel.getAttribute("data-game-panel"));
  return true;
}

export function initCategoryTabs(rootRef = globalThis.document) {
  const tabLists = rootRef?.querySelectorAll ? [...rootRef.querySelectorAll("[data-category-tabs]")] : [];
  if (tabLists.length === 0) return false;

  const allPanels = rootRef?.querySelectorAll ? [...rootRef.querySelectorAll("[data-category-panel]")] : [];
  tabLists.forEach((tabList) => {
    const categoryId = tabList.getAttribute("data-category-tabs");
    const tabs = [...tabList.querySelectorAll('[role="tab"]')];
    const panels = allPanels.filter((panel) => panel.getAttribute("data-category-panel")?.startsWith(`${categoryId}:`));
    initTabGroup(tabs, panels, (tab) => tab.getAttribute("data-category-tab"), (panel) => panel.getAttribute("data-category-panel"));
  });

  return true;
}

export function initProjectDirectory(documentRef = globalThis.document) {
  const categoryNav = documentRef?.getElementById("category-nav");
  const projectDirectory = documentRef?.getElementById("project-directory");
  if (!categoryNav || !projectDirectory) return false;

  categoryNav.innerHTML = renderCategoryNav(PROJECT_CATEGORIES);
  projectDirectory.innerHTML = renderProjectSections(PROJECT_CATEGORIES, PROJECTS);
  initCategoryTabs(projectDirectory);
  return true;
}

if (typeof document !== "undefined") {
  initProjectDirectory(document);
}
