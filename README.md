# Sigma University Attendance Portal

Sigma University Attendance Portal is a browser-based faculty attendance application built with HTML, CSS, and Vanilla JavaScript. Faculty sign in with their official Google account, view the current day's timetable, mark attendance, review a summary, download an Excel file, and append the session directly to a Google Sheet in their Drive.

**Developed by:** Jaynim Darji (`Jayn1m`)
**Team:** Krishna Gupta, Het Panchal
**Mentors:** Jaymin Chavda Sir, Brijesh Parmar Sir

## Features

- Google Identity Services (GIS) sign-in instead of hardcoded passwords.
- OAuth scopes for Google Sheets and app-created Drive files.
- Google-managed password, account verification, and password reset flow.
- Daily faculty schedule with start-time locking.
- Attendance checkboxes defaulted to Present.
- Mark all students Present or Absent.
- Present/Absent lists and attendance percentage summary.
- Local Excel export using SheetJS.
- Google Drive spreadsheet lookup and automatic spreadsheet creation.
- Google Sheets append for each attendance session.
- Responsive Sigma University branded interface with campus background imagery.

## Project Structure

```text
Project A/
|-- index.html    Application screens and external SDK scripts
|-- style.css     Responsive Sigma University styling
|-- app.js        OAuth, timetable, roster, attendance, and API logic
|-- README.md     Setup and technical documentation
```

## Requirements

- A current Chrome, Edge, Firefox, or Safari browser.
- A local web server such as VS Code Live Server. Google OAuth should be tested from an allowed HTTP origin rather than relying on `file://`.
- A Google Cloud project with OAuth and API configuration.
- A Google account authorized to use the application.

## Configuration Placeholders

At the top of `app.js`, replace both placeholders:

```javascript
// CHANGE_ME: PASTE_YOUR_GOOGLE_CLIENT_ID_HERE
const GOOGLE_CLIENT_ID = "PASTE_YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com";

// CHANGE_ME: PASTE_YOUR_GOOGLE_API_KEY_HERE
const GOOGLE_API_KEY = "PASTE_YOUR_GOOGLE_API_KEY_HERE";
```

Also update the non-secret email mapping so an authenticated Google account resolves to the existing timetable ID:

```javascript
// CHANGE_ME: MAP_OFFICIAL_GOOGLE_EMAILS_TO_EXISTING_TIMETABLE_IDS
const GOOGLE_EMAIL_TO_SCHEDULE_ID = {
  "faculty1@sigmauniversity.edu": "teacher1"
};
```

This mapping is an authorization/configuration map, not a password store. The `teachers` credentials array has been removed. Google handles passwords, sign-in verification, account recovery, and password resets.

## Google Cloud Console Setup

### 1. Create a Google Cloud project

1. Open [Google Cloud Console](https://console.cloud.google.com/).
2. Sign in with the administrator Google account.
3. Use the project selector and choose **New Project**.
4. Name it `Sigma University Attendance Portal`.
5. Select the new project after creation.

### 2. Enable APIs

1. Open **APIs & Services > Library**.
2. Enable **Google Sheets API**.
3. Enable **Google Drive API**.

### 3. Configure the OAuth consent screen

1. Open **APIs & Services > OAuth consent screen**.
2. Select the appropriate user type for the university Google Workspace setup.
3. Add the application name `Sigma University Attendance Portal`.
4. Add a support email and developer contact email.
5. Add these scopes when requested:
   - `openid`
   - `email`
   - `profile`
   - `https://www.googleapis.com/auth/spreadsheets`
   - `https://www.googleapis.com/auth/drive.file`
6. Add the faculty Google accounts as test users while the app is in testing mode.
7. Publish the app only after the university administrator has reviewed the consent and access policy.

### 4. Create the OAuth Client ID

1. Open **APIs & Services > Credentials**.
2. Select **Create Credentials > OAuth client ID**.
3. Choose **Web application**.
4. Add the origin used by the app under **Authorized JavaScript origins**.
   - Live Server example: `http://127.0.0.1:5500`
   - Another local server may use: `http://localhost:5500`
5. Add the deployed Sigma University website origin when hosting it publicly.
6. Create the credential and copy the **Client ID**.
7. Paste it into `GOOGLE_CLIENT_ID` in `app.js`.

Do not put a client secret in this frontend. GIS browser token flow uses the public OAuth client ID and the user's consented access token.

### 5. Create and restrict the API key

1. In **APIs & Services > Credentials**, select **Create Credentials > API key**.
2. Copy the generated API key.
3. Paste it into `GOOGLE_API_KEY` in `app.js`.
4. Select **Restrict key**.
5. Under API restrictions, allow only:
   - Google Drive API
   - Google Sheets API
6. Under application restrictions, use HTTP referrers for a hosted site or the permitted local development origin.

An API key is not a password, but it must still be restricted and rotated if exposed outside the intended application.

## How Google OAuth Works

1. `index.html` loads the official GIS SDK from `https://accounts.google.com/gsi/client`.
2. `initializeGoogleAuth()` creates a GIS token client using `GOOGLE_CLIENT_ID` and the required Sheets/Drive scopes.
3. The faculty member selects **Continue with Google**.
4. GIS opens Google's consent/sign-in flow. The app never receives or stores the faculty member's Google password.
5. GIS returns a short-lived OAuth access token to `handleGoogleToken()`.
6. The app uses that token to request the authenticated profile from Google's userinfo endpoint.
7. The profile email is matched against `GOOGLE_EMAIL_TO_SCHEDULE_ID` so the existing timetable can identify the faculty schedule.
8. Sign out revokes the token when possible and clears the in-memory session.

Password changes and password resets are handled automatically by Google. They are not implemented in this project because the application does not manage passwords.

## How Drive and Sheets Sync Works

When **Save to server** is selected:

1. The app verifies that a Google access token and API key are configured.
2. It searches the signed-in user's Drive for a spreadsheet named `Sigma_University_Attendance`.
3. If no matching spreadsheet is found, Drive creates one in the user's Drive.
4. The app writes the standard header row:

   ```text
   Date, Time, Subject/Class, Student ID/Name, Attendance Status
   ```

5. One new row is created for every student in the submitted attendance session.
6. The Sheets API appends those rows to the `Sheet1` range.
7. The user sees a success message and returns to the dashboard.

The app uses the OAuth access token in the `Authorization: Bearer` header for both APIs. The current requested `drive.file` scope is appropriate for spreadsheets created by this app or explicitly opened/shared with it. For an institution-wide search across arbitrary existing Drive files, the university administrator must review whether a broader Drive scope and Google's verification requirements are appropriate.

## Run Locally

1. Open the project folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.
5. Confirm the displayed origin matches one of the OAuth authorized JavaScript origins.
6. Replace the two Google placeholders in `app.js`.
7. Add the official faculty email-to-schedule mappings.
8. Reload the app and sign in with Google.

The SheetJS CDN is used for Excel export, so the browser needs access to `cdn.jsdelivr.net`. Google API calls also require network access.

## Attendance Workflow

1. Sign in with Google.
2. Review the schedule for the current weekday.
3. Before a lecture starts, its action is locked.
4. At or after the scheduled start time, select **Take attendance**.
5. Leave Present students checked and uncheck Absent students.
6. Submit attendance and review the summary.
7. Select **Save as Excel** for a local workbook, or **Save to server** for Drive/Sheets sync.

## Timetable and Rosters

The timetable and student rosters remain embedded in `app.js` for this static frontend. Timetable entries use the schedule IDs referenced by `GOOGLE_EMAIL_TO_SCHEDULE_ID`:

```javascript
{
  teacherId: "teacher1",
  section: "A",
  time: "08:30",
  displayTime: "08:30 AM",
  lecture: "Lecture 1",
  subject: "Web Technology (WT)"
}
```

Roster keys currently include `A`, `B`, `C`, `C(1)`, `C(2)`, and `C(3)`. A timetable `section` must exactly match a roster key.

## Security and Production Notes

- Never add passwords, client secrets, refresh tokens, or service-account keys to this repository.
- Frontend code is visible to users. Treat API keys as restricted identifiers, not secrets.
- Restrict OAuth origins and API keys in Google Cloud Console.
- For a real university deployment, move timetable authorization and attendance validation to a backend.
- Consider an institutional Google Workspace domain policy and admin-approved OAuth publishing.
- Add audit logging, duplicate submission handling, server-side authorization, and database-backed schedules before production use.
- Do not rely only on the device clock for high-stakes attendance decisions.

## Troubleshooting

### “Administrator setup required” appears

Replace `GOOGLE_CLIENT_ID` or `GOOGLE_API_KEY` in `app.js` and reload the app.

### Google sign-in does not open

Check that the GIS script loads, the app is served from HTTP, and the current origin is listed in the OAuth client's authorized JavaScript origins.

### The account signs in but has no schedule

Add the exact Google account email to `GOOGLE_EMAIL_TO_SCHEDULE_ID` and map it to a timetable ID.

### Drive or Sheets returns an authorization error

Confirm both APIs are enabled, the requested OAuth scopes are approved, the signed-in account has access, and the API key is restricted to those APIs.

### Excel export does not work

Check network access to the SheetJS CDN and confirm the `xlsx.full.min.js` script loads before `app.js`.

## License

No license has been added yet. Until a license is selected, treat this project as educational or personal work and ask the creator before redistribution.
