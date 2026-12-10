# Manual Test Cases — US-HRM-001

**Application:** OrangeHRM  
**Login URL:** https://opensource-demo.orangehrmlive.com/web/index.php/auth/login  
**Scope:** Automate and verify the login flow. The story does not specify acceptance criteria or test credentials; use an authorized valid test account and placeholder invalid credentials.

## Positive test cases

| ID | Scenario | Preconditions | Steps | Expected result |
|---|---|---|---|---|
| TC-LOGIN-001 | Log in with valid credentials | The login page is available. An authorized active test account is available. | 1. Open the login URL. 2. Enter the valid username and password. 3. Submit the form. | Authentication succeeds and the application navigates to its authenticated landing page. |
| TC-LOGIN-002 | Verify password is masked while entering it | The login page is available. | 1. Focus the password field. 2. Enter a password. | The password is obscured in the field while being entered. |

## Negative test cases

| ID | Scenario | Preconditions | Steps | Expected result |
|---|---|---|---|---|
| TC-LOGIN-003 | Reject an invalid username with a valid password | The login page is available. | 1. Enter a username that is not associated with an account. 2. Enter the valid test account's password. 3. Submit the form. | Authentication does not succeed; the login page displays an error or validation feedback. |
| TC-LOGIN-004 | Reject a valid username with an invalid password | The login page is available. An authorized active test account is available. | 1. Enter the test account's valid username. 2. Enter an incorrect password. 3. Submit the form. | Authentication does not succeed; the login page displays an error or validation feedback. |
| TC-LOGIN-005 | Reject invalid username and password | The login page is available. | 1. Enter an invalid username and password. 2. Submit the form. | Authentication does not succeed; the login page displays an error or validation feedback. |
| TC-LOGIN-006 | Submit with both fields empty | The login page is available. | 1. Leave the username and password fields empty. 2. Submit the form. | Authentication does not succeed; required-field validation is shown or the form remains on the login page with validation feedback. |
| TC-LOGIN-007 | Submit with username empty | The login page is available. | 1. Leave the username field empty. 2. Enter any password. 3. Submit the form. | Authentication does not succeed; the missing username is indicated or the form remains on the login page with validation feedback. |
| TC-LOGIN-008 | Submit with password empty | The login page is available. | 1. Enter any username. 2. Leave the password field empty. 3. Submit the form. | Authentication does not succeed; the missing password is indicated or the form remains on the login page with validation feedback. |
