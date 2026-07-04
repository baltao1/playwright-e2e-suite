// Page Object Model: all selectors and interactions live here, so specs read
// as intent ("add a task", "toggle it") and a UI change touches one file.

exports.TaskBoardPage = class TaskBoardPage {
  constructor(page) {
    this.page = page;
    this.newTaskInput = page.getByTestId("new-task-input");
    this.addButton = page.getByTestId("add-task");
    this.tasks = page.getByTestId("task");
    this.taskTitles = page.getByTestId("task-title");
    this.remainingCount = page.getByTestId("remaining-count");
    this.clearCompleted = page.getByTestId("clear-completed");
    this.emptyState = page.getByTestId("empty-state");
    this.filterAll = page.getByTestId("filter-all");
    this.filterActive = page.getByTestId("filter-active");
    this.filterCompleted = page.getByTestId("filter-completed");
  }

  async goto() {
    await this.page.goto("/");
    // Start every test from a clean slate regardless of persisted state.
    await this.page.evaluate(() => localStorage.clear());
    await this.page.reload();
  }

  async addTask(title) {
    await this.newTaskInput.fill(title);
    await this.addButton.click();
  }

  task(title) {
    return this.page.getByTestId("task").filter({ hasText: title });
  }

  async toggle(title) {
    await this.task(title).getByTestId("task-toggle").click();
  }

  async remove(title) {
    await this.task(title).getByTestId("task-delete").click();
  }
};
