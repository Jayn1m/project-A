# Project-A Sigma university Student Attendance Webapp

A simple, beginner-friendly attendance management web application for university teachers. **Project-A Sigma Student Attendance Webapp** helps professors sign in, view their daily timetable, record student attendance, review a lecture summary, download an Excel file, and optionally send attendance data to a Google Apps Script Web App.

**Created by:** Jaynim Darji
**Creator nickname:** Jayn1m
**Team:**krishna gupta , Het Panchal.
**Mentors:**Jaymin Chavda sir , Brijesh Parmar sir. 

## Features

- Single-page application built with HTML, CSS, and Vanilla JavaScript.
- Teacher login using embedded demo accounts.
- Daily schedule filtered for the logged-in teacher.
- Current browser date and time displayed on the dashboard.
- Lecture buttons locked until the scheduled start time.
- Lectures remain available after their start time, including after the lecture has ended.
- Section rosters for Section A, Section B, and C divisions.
- Attendance checkboxes defaulted to Present.
- Mark all students Present or Absent with one action.
- Summary showing:
  - Total present students
  - Total absent students
  - Attendance percentage
  - Present student list
  - Absent student list
- Local Excel export using SheetJS.
- Optional Google Apps Script server save using `fetch()`.
- Responsive layout for desktop, tablet, and mobile screens.
- No build tool, package manager, framework, or backend server is required for the basic version.

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- SheetJS `xlsx@0.18.5` CDN for Excel export
- Google Apps Script Web App integration for optional server storage

## Project Structure

```text
Project A/
|
|-- index.html    Main HTML structure and application screens
|-- style.css     Responsive layout, colors, typography, and components
|-- app.js        Demo data, login logic, timetable, attendance, and exports
|-- README.md     Project documentation
```

## Run the Project

### Option 1: Open directly

Double-click `index.html` to open the application in a browser.

### Option 2: Use VS Code Live Server

1. Install the **Live Server** extension in VS Code.
2. Open this project folder in VS Code.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

Using a local server is recommended when testing future backend integrations.

## Demo Login Accounts

The current demo accounts are defined near the top of `app.js` in the `teachers` array.

| Teacher ID | Password | Teacher |
|---|---|---|
| `teacher1` | `pass1` | Prof. BP (Web Tech) |
| `teacher2` | `pass2` | Prof. JC (C Programming) |
| `teacher3` | `pass3` | Prof. CN (OAT & CF) |
| `teacher4` | `pass4` | Prof. NO (Discrete Math) |
| `teacher5` | `pass5` | Prof. KL (IDLF) |
| `teacher6` | `pass6` | Prof. VD (BCS) |
| `teacher7` | `pass7` | Prof. VIS (CI/CD) |

To change a login, edit this section in `app.js`:

```javascript
const teachers = [
  { id: "teacher1", password: "pass1", name: "Prof. BP (Web Tech)" }
];
```

To add another teacher, add another object with a unique `id` and `password`. The teacher ID must also be used in the relevant timetable entries.

> Important: These credentials are stored in frontend JavaScript and are visible to anyone who can access the application files. They are suitable for a classroom demo only, not for production authentication.

## How to Use the App

1. Open the application.
2. Sign in with one of the demo accounts.
3. Review the logged-in teacher's schedule for the current day.
4. Wait until a lecture's start time or use a lecture whose start time has already passed.
5. Select **Take attendance**.
6. Leave a student's checkbox checked for Present.
7. Uncheck a student's checkbox for Absent.
8. Select **Submit attendance**.
9. Review the attendance percentage and student lists.
10. Choose one of the available actions:
   - **Save as Excel** downloads the current attendance record.
   - **Save to server** sends the record to the configured Google Apps Script URL.
   - **Return to dashboard** goes back to the teacher schedule.

## Timetable and Lecture Locking

The timetable is stored in the `timetable` object in `app.js`. Its numeric keys represent JavaScript weekday values:

| Value | Day |
|---:|---|
| `0` | Sunday |
| `1` | Monday |
| `2` | Tuesday |
| `3` | Wednesday |
| `4` | Thursday |
| `5` | Friday |
| `6` | Saturday |

A timetable entry has this shape:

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

The app compares the current device time with the `time` value:

- Before the start time: the lecture is disabled and shows `Locked until ...`.
- At or after the start time: the lecture is clickable.
- The lecture remains clickable after its scheduled duration because only the start time is checked.

To change a schedule, edit or add entries inside the matching weekday array in `app.js`.

## Student Rosters

Student data is stored in the `rosters` object in `app.js`. Each section contains a student ID and name:

```javascript
A: [
  { id: "A001", name: "Aarav Sharma" }
]
```

The section name in a timetable entry must match a key in `rosters`. The project currently includes:

- Section A
- Section B
- Section C
- C(1)
- C(2)
- C(3)

## Excel Export

The Excel export uses this CDN script in `index.html`:

```html
<script src="https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"></script>
```

The downloaded workbook contains one row per student with these columns:

- Date
- Section
- Teacher
- Lecture
- Student ID
- Student Name
- Status

An internet connection is normally required for the SheetJS CDN to load. If the library cannot load, the app displays an error instead of attempting the download.

## Google Apps Script Integration

The app includes an optional server-save feature. At the top of `app.js`, replace the placeholder value:

```javascript
const SCRIPT_URL = "YOUR_GOOGLE_SCRIPT_URL_HERE";
```

with the deployed Google Apps Script Web App URL:

```javascript
const SCRIPT_URL = "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec";
```

The app sends a JSON payload containing:

```javascript
{
  date: "2026-08-19T12:00:00.000Z",
  teacher: "Prof. BP (Web Tech)",
  teacherId: "teacher1",
  section: "A",
  lecture: "Lecture 1",
  roster: [
    {
      id: "A001",
      name: "Aarav Sharma",
      present: true
    }
  ]
}
```

The current frontend uses a `POST` request with `mode: "no-cors"`. Because of browser cross-origin rules, the frontend cannot inspect the response body. A successful request displays a success alert and returns the user to the dashboard; a network failure displays an error alert.

### Configure the URL

1. Create or open a Google Apps Script project.
2. Deploy it as a Web App.
3. Set access to the users who need to submit attendance, or use the access setting required by your institution.
4. Copy the deployed Web App URL.
5. Paste it into `SCRIPT_URL` in `app.js`.
6. Reload the web app and test **Save to server**.

The Google Apps Script endpoint itself is not included in this repository. It must be written to receive the JSON payload and save it to Google Sheets or another data store.

## Customization Guide

### Change the application title

Update the `<title>` and visible brand text in `index.html`.

### Change colors and styling

Edit the CSS variables at the top of `style.css`, such as:

```css
:root {
  --navy: #202e52;
  --lime: #d9f06a;
  --paper: #f5f7fa;
}
```

### Change teachers

Edit the `teachers` array in `app.js`.

### Change students

Edit the `rosters` object in `app.js`.

### Change lectures

Edit the weekday arrays in the `timetable` object in `app.js`.

## Browser Compatibility

The application uses modern browser features including:

- `const` and `let`
- Template literals
- `fetch()`
- `Intl.DateTimeFormat`
- `Array.prototype.filter()` and `map()`
- `String.prototype.replaceAll()`

Use a current version of Chrome, Edge, Firefox, or Safari for the best experience.

## Known Limitations

- Login credentials are embedded in frontend JavaScript and are not secure for production use.
- Attendance is held in browser memory until it is exported or sent to the server.
- Refreshing the page clears the current login and unsaved attendance.
- The basic app has no real user account database.
- The Google Apps Script backend must be created and configured separately.
- Excel export depends on the SheetJS CDN being reachable.
- The lecture lock uses the user's device clock, so an incorrect device time can affect availability.

## Recommended Production Improvements

For a production deployment, consider adding:

- Server-side authentication and hashed passwords.
- A database for teachers, students, schedules, and attendance records.
- Server-side validation of teacher permissions.
- Protected API endpoints with authentication tokens.
- Duplicate submission handling.
- Audit logs for edited attendance.
- Role-based access for administrators and teachers.
- A backend-generated timetable instead of hardcoded JavaScript data.
- Offline synchronization and conflict handling.

## License

No license has been added yet. Until a license is chosen, treat this project as personal or educational work and ask the creator before redistributing it.
