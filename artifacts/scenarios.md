# Manual Test Cases — US-HRM-002

**Application:** OrangeHRM
**Login URL:** https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
**Claim URL:** https://opensource-demo.orangehrmlive.com/web/index.php/claim/viewAssignClaim
**Scope:** Verify that an authenticated user can navigate to the Claim page and that the Claim page loads. The story does not specify acceptance criteria or credentials; use an authorized active test account and placeholder invalid credentials.

## Positive test cases

| ID | Scenario | Preconditions | Steps | Expected result |
|---|---|---|---|---|
| TC-CLAIM-001 | Navigate to Claim page after login | The login page is available. An authorized active test account is available. | 1. Open the login URL. 2. Enter the valid username and password. 3. Submit the form. 4. Use the application's navigation to open Claim. | Authentication succeeds. The Claim page loads, and its URL is `https://opensource-demo.orangehrmlive.com/web/index.php/claim/viewAssignClaim`. |

## Negative test cases

| ID | Scenario | Preconditions | Steps | Expected result |
|---|---|---|---|---|
| TC-CLAIM-002 | Do not reach Claim page when login fails | The login page is available. | 1. Open the login URL. 2. Enter invalid credentials. 3. Submit the form. | Authentication fails, the user remains unauthenticated, and the Claim page is not displayed. |