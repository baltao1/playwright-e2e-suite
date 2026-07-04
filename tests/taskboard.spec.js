const { test, expect } = require("@playwright/test");
const { TaskBoardPage } = require("./pages/TaskBoardPage");

let board;

test.beforeEach(async ({ page }) => {
  board = new TaskBoardPage(page);
  await board.goto();
});

test("starts with an empty state and a zero counter", async () => {
  await expect(board.emptyState).toBeVisible();
  await expect(board.remainingCount).toHaveText("0 tasks left");
  await expect(board.tasks).toHaveCount(0);
});

test("adds a task and updates the remaining counter", async () => {
  await board.addTask("Write the test plan");
  await expect(board.tasks).toHaveCount(1);
  await expect(board.taskTitles.first()).toHaveText("Write the test plan");
  await expect(board.remainingCount).toHaveText("1 task left");
});

test("does not add a blank or whitespace-only task", async () => {
  await board.addTask("   ");
  await expect(board.tasks).toHaveCount(0);
  await expect(board.emptyState).toBeVisible();
});

test("completing a task strikes it through and drops the counter", async () => {
  await board.addTask("Review the PR");
  await board.toggle("Review the PR");
  await expect(board.task("Review the PR")).toHaveClass(/completed/);
  await expect(board.remainingCount).toHaveText("0 tasks left");
});

test("filters between all / active / completed", async () => {
  await board.addTask("Active task");
  await board.addTask("Done task");
  await board.toggle("Done task");

  await board.filterActive.click();
  await expect(board.tasks).toHaveCount(1);
  await expect(board.taskTitles.first()).toHaveText("Active task");

  await board.filterCompleted.click();
  await expect(board.tasks).toHaveCount(1);
  await expect(board.taskTitles.first()).toHaveText("Done task");

  await board.filterAll.click();
  await expect(board.tasks).toHaveCount(2);
});

test("deletes a task", async () => {
  await board.addTask("Temporary");
  await board.remove("Temporary");
  await expect(board.tasks).toHaveCount(0);
  await expect(board.emptyState).toBeVisible();
});

test("clear-completed removes only finished tasks", async () => {
  await board.addTask("Keep me");
  await board.addTask("Remove me");
  await board.toggle("Remove me");

  await board.clearCompleted.click();
  await expect(board.tasks).toHaveCount(1);
  await expect(board.taskTitles.first()).toHaveText("Keep me");
});

test("persists tasks across a page reload", async ({ page }) => {
  await board.addTask("Survive the reload");
  await page.reload();
  await expect(board.task("Survive the reload")).toBeVisible();
  await expect(board.remainingCount).toHaveText("1 task left");
});
