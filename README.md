# MindBridge Education: QA Strategy & Automation

QA work on a practice learning platform: test strategy for a content-sharing feature, defect reporting, root-cause analysis of an enrollment failure, account-update automation, and analysis of nightly regression results.

> **Context:** guided capstone exercise on a practice application. The Jira ticket and pull request are local records (`local://`), and the nightly regression log was provided by the course.

## 1. QA strategy: shareable content feature

- **RACI matrix** for the UI, API and DB layers (QA and Dev roles, with reasons).
- **Static testing:** requirements review and peer review of BDD scenarios.
- **Dynamic testing:** functional, exploratory (desktop vs mobile viewport) and negative testing.
- **Environment:** seeded lab app on `localhost:3000`, Chrome with DevTools.
- **BDD acceptance criteria** (Given / When / Then) for the happy path and a mobile viewport edge case, kept in Jira.

## 2. Defects

| Defect | Severity | Expected | Actual |
| --- | --- | --- | --- |
| Broken share link | High | Generated link opens the shared dashboard | Browser shows `DNS_PROBE_FINISHED_NXDOMAIN` |
| Layout issue on narrow screens | Medium | Dashboard stays responsive with all elements visible | Elements disappear or overlap as width shrinks |

## 3. Root-cause analysis: course enrollment failure

Used Chrome DevTools to capture the failing request (`POST /api/enrollment` returned **HTTP 400**, `data_format_mismatch`, expected `YYYY-MM-DD`) and a **5 Whys** analysis. The finding was a mismatch between the date format advertised by the UI and the API's validation. The write-up also covers corrective actions and a retest plan.

## 4. Automation and traceability

- **Playwright (JavaScript):** `tests/account_update.spec.js` automates the account-update happy path and asserts the save-success message.
- **SQL:** [`queries/user_validation.sql`](queries/user_validation.sql) confirms the user record (id 101).
- **Version control:** feature branch `feature/account-update-test`, pull request linked to Jira ticket **MB-142**, moved to **In Review**.
- **Lab check:** all 8 verification checks passed.

![Playwright pass](evidence/playwright_pass.png)
![SQL result](evidence/sql_validation.png)
![Ticket and PR link](evidence/jira_link.png)
![Lab verification](evidence/final_check.png)

### Running the test

```bash
npm install
TEST_PASSWORD=<lab test password> npx playwright test tests/account_update.spec.js
```

The password is read from an environment variable, not stored in the repo. The app must be running on `http://localhost:3000`.

## 5. Nightly regression analysis

From the provided log of build `gh-88421`:

- **14** tests ran, **5** passed, **9** failed: **35.7%** pass rate, below the release threshold.
- Main hotspot: **TimeoutError**, **7** occurrences, all in `tests/checkout_payment.spec.js` while waiting for the checkout submit control.
- Recommendation: hold promotion of the build until the checkout payment flow is stable, and add a focused regression test once the timeout cause is fixed.

## Documents

- [QA Strategy and Execution Document](docs/QA_Strategy_and_Execution.pdf)
- [5 Whys Root Cause Analysis](docs/Course_Enrollment_RCA.pdf)
- [Automation Release Report](docs/Automation_Release_Report.pdf)
- [End-of-Day Status Update](docs/EndOfDay_Report.pdf)
