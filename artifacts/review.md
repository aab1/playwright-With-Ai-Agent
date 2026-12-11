# Code Review — Negative Login Tests

## Scope
Reviewed the Playwright implementation for TC-LOGIN-003 through TC-LOGIN-008.

## Findings
- **Positive:** TC-LOGIN-001 and TC-LOGIN-002 are excluded from the implementation.
- **Positive:** The shared login flow and locators are maintained in `pages/login.page.ts`, following POM patterns.
- **Positive:** Environment credentials are paired and validated; public demo credentials are used as a fallback only.
- **Positive:** Invalid credential cases remain on the login URL and assert OrangeHRM's `Invalid credentials` feedback.
- **Positive:** Empty and partial submissions assert the exact `Required` validation count.

## Potential issue
- No credential fallback verification occurs before TC-LOGIN-003 or TC-LOGIN-004. The public demo may reject the fallback values or may have changed credentials, but the tests use the existing environment override when available.