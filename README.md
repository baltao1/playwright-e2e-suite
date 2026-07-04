# Playwright E2E Suite — Cross-Browser, Page Object Model

[![CI](https://github.com/baltao1/playwright-e2e-suite/actions/workflows/ci.yml/badge.svg)](https://github.com/baltao1/playwright-e2e-suite/actions/workflows/ci.yml)
![Playwright](https://img.shields.io/badge/Playwright-1.48-45ba4b)
![Browsers](https://img.shields.io/badge/browsers-Chromium%20%7C%20Firefox%20%7C%20WebKit-blue)
![License](https://img.shields.io/badge/license-MIT-blue)

End-to-end UI automation with **Playwright**, structured around the
**Page Object Model**, running on **Chromium, Firefox and WebKit**. The app under
test ships *inside this repo* and is auto-started by Playwright's `webServer`, so
the suite is hermetic — it never flakes because a third-party demo site changed.

## Results at a glance

| Metric | Value |
|--------|-------|
| E2E scenarios | **8** |
| Browser engines | **3** (Chromium · Firefox · WebKit) |
| Test executions per run | **24** (8 × 3 browsers) |
| Local runtime (Chromium) | ~5s, 6 parallel workers |
| Server dependency | none — self-contained, auto-started |
| Reports | HTML report + trace/screenshot on failure, uploaded as CI artifact |

## What the suite demonstrates

- **Page Object Model** — every selector and interaction lives in
  [`TaskBoardPage`](tests/pages/TaskBoardPage.js); specs read as user intent and
  a UI change touches exactly one file.
- **Resilient locators** — tests target `data-testid` attributes rather than
  brittle CSS/XPath, so styling changes don't break the suite.
- **Web-first assertions** — `expect(locator).toHaveText/​toHaveCount/​toHaveClass`
  auto-wait, eliminating manual sleeps and the flakiness they cause.
- **Real user journeys** — add, complete, filter, delete, clear-completed, blank
  input rejection, and persistence across a full page reload.
- **Cross-browser by default** — the same specs run on all three engines in CI.
- **Debuggable failures** — traces and screenshots captured on retry and shipped
  as a downloadable CI artifact.

## Scenarios covered

| # | Scenario |
|---|----------|
| 1 | Empty state and zero counter on first load |
| 2 | Adding a task updates the list and the remaining counter |
| 3 | Blank / whitespace-only input is rejected |
| 4 | Completing a task strikes it through and decrements the counter |
| 5 | Filtering between All / Active / Completed |
| 6 | Deleting a task |
| 7 | Clear-completed removes only finished tasks |
| 8 | Tasks persist across a page reload (localStorage) |

## Run it

```bash
npm install
npx playwright install       # one-time browser download
npm test                     # all 3 browsers
npm run test:chromium        # single browser, fast
npm run report               # open the HTML report
```

## Layout

```
app/                     self-contained web app under test (HTML/CSS/vanilla JS)
server.js                zero-dependency static server (auto-started by Playwright)
tests/
  pages/TaskBoardPage.js Page Object — selectors + actions
  taskboard.spec.js      8 end-to-end scenarios
playwright.config.js     3 browser projects + webServer + reporters
.github/workflows/ci.yml install browsers, run suite, upload HTML report
```

## License

MIT
