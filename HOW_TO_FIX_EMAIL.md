# How to Fix Email Sending (Google Security Error)

The website is set up to send emails using `austrixinnovations@gmail.com`. However, Google blocks sign-in attempts from apps using just a normal password (even if the password is correct) for security reasons.

**Error Message:** `Username and Password not accepted.`

## Solution: Generate an App Password

Since you mentioned this is your friend's email, please ask them to do the following steps:

1.  **Login to Gmail** (`austrixinnovations@gmail.com`) on a browser.
2.  Go to **Manage your Google Account** > **Security**.
3.  Ensure **2-Step Verification** is **ON**. (It must be ON to create an App Password).
4.  Search for **"App Passwords"** in the search bar at the top (or look under 2-Step Verification).
5.  Create a new App Password:
    *   **App name**: Enter "Austrix Website".
    *   Click **Create**.
6.  Google will generate a **16-character code** (e.g., `abcd efgh ijkl mnop`).
7.  **Send this 16-character code to me (or update it in `server/index.js`).**

Once we replace `Austrix@12345` with that 16-character code, the contact form will work perfectly!

## Current Status
- Backend code is updated with the email `austrixinnovations@gmail.com`.
- Email template includes **Full Name**, **Email Address**, and **Message**.
- Server is ready, just needs the App Password.
