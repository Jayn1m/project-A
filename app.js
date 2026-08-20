// CHANGE_ME: PASTE_YOUR_GOOGLE_CLIENT_ID_HERE
const GOOGLE_CLIENT_ID = "805928556571-t0u9v8l3so0uutn6vbcfa6t86k3gp5bk.apps.googleusercontent.com";
// CHANGE_ME: PASTE_YOUR_GOOGLE_API_KEY_HERE
const GOOGLE_API_KEY = "AIzaSyB0Z-38h7w79AcmNlAz4Nl5r9qnGLO-RfE";
const GOOGLE_SCOPES = "openid email profile https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/drive.file";
const ATTENDANCE_FILE_NAME = "Sigma_University_Attendance";
// CHANGE_ME: MAP_OFFICIAL_GOOGLE_EMAILS_TO_EXISTING_TIMETABLE_IDS
const GOOGLE_EMAIL_TO_SCHEDULE_ID = {
 "brijesh.sir@gmail.com": "teacher1",  // Prof. BP (Web Tech)
  "jayminchavda.prof@gmail.com": "teacher2",       // Prof. JC (Basic Python)
  "chandrika.prof@gmail.com": "teacher3",
  "jaynimdarji75@gmail.com":"teacher4"        // Prof. CN (OAT & CF)
};

const rosters = {
  A: [
    { id: "A001", name: "Aarav Sharma" }, { id: "A002", name: "Anaya Patel" },
    { id: "A003", name: "Diya Mehta" }, { id: "A004", name: "Ishaan Singh" },
    { id: "A005", name: "Kabir Joshi" }, { id: "A006", name: "Meera Shah" },
    { id: "A007", name: "Rohan Verma" }, { id: "A008", name: "Siya Kapoor" }
  ],
  B: [
    { id: "B001", name: "Aditya Rao" }, { id: "B002", name: "Aisha Khan" },
    { id: "B003", name: "Arjun Nair" }, { id: "B004", name: "Ira Desai" },
    { id: "B005", name: "Kiaan Malhotra" }, { id: "B006", name: "Nisha Iyer" },
    { id: "B007", name: "Reyansh Gupta" }, { id: "B008", name: "Tara Kulkarni" }
  ],
  "C(1)": [
    { id: "C101", name: "Anika Bose" }, { id: "C102", name: "Dev Mishra" },
    { id: "C103", name: "Gauri Sethi" }, { id: "C104", name: "Harsh Vyas" },
    { id: "C105", name: "Kiara Menon" }, { id: "C106", name: "Neil Bhat" },
    { id: "C107", name: "Prisha Jain" }, { id: "C108", name: "Vivaan Roy" }
  ],
  "C(2)": [
    { id: "C201", name: "Aman Verma" }, { id: "C202", name: "Bhavya Joshi" },
    { id: "C203", name: "Chirag Sen" }, { id: "C204", name: "Drishti Shah" },
    { id: "C205", name: "Eshan Gupta" }, { id: "C206", name: "Falguni Roy" },
    { id: "C207", name: "Gautam Nair" }, { id: "C208", name: "Hina Khan" }
  ],
  "C(3)": [
    { id: "C301", name: "Ishan Sharma" }, { id: "C302", name: "Jiya Patel" },
    { id: "C303", name: "Karan Malhotra" }, { id: "C304", name: "Lekha Kulkarni" },
    { id: "C305", name: "Manav Desai" }, { id: "C306", name: "Navya Rao" },
    { id: "C307", name: "Omkar Vyas" }, { id: "C308", name: "Pari Kapoor" }
  ],
  C: [
    { id: "C101", name: "Anika Bose" }, { id: "C102", name: "Dev Mishra" },
    { id: "C103", name: "Gauri Sethi" }, { id: "C104", name: "Harsh Vyas" },
    { id: "C105", name: "Kiara Menon" }, { id: "C106", name: "Neil Bhat" },
    { id: "C107", name: "Prisha Jain" }, { id: "C108", name: "Vivaan Roy" }
  ]
};

const timetable = {
  0: [], // Sunday
  1: [   // Monday
    { teacherId: "teacher1", section: "A", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Web Technology (WT)" },
    { teacherId: "teacher1", section: "A", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Web Technology (WT)" },
    { teacherId: "teacher4", section: "A", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher4", section: "A", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher5", section: "A", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "IDLF" },
    { teacherId: "teacher2", section: "A", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "C Programming (CP)" },
    { teacherId: "teacher3", section: "B", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher3", section: "B", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher4", section: "B", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher4", section: "B", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher1", section: "B", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Web Technology (WT)" },
    { teacherId: "teacher6", section: "B", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "BCS" },
    { teacherId: "teacher2", section: "C(1)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher2", section: "C(1)", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher4", section: "C(1)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher4", section: "C(1)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher2", section: "C(1)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher2", section: "C(2)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher2", section: "C(2)", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher4", section: "C(2)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher4", section: "C(2)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher2", section: "C(2)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher2", section: "C(3)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher2", section: "C(3)", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher4", section: "C(3)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher4", section: "C(3)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher2", section: "C(3)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Basic Python Prog (BPP)" }
  ],
  2: [   // Tuesday
    { teacherId: "teacher2", section: "A", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "C Programming (CP)" },
    { teacherId: "teacher2", section: "A", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "C Programming (CP)" },
    { teacherId: "teacher4", section: "A", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher3", section: "A", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher1", section: "A", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Web Technology (WT)" },
    { teacherId: "teacher1", section: "B", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Web Technology (WT)" },
    { teacherId: "teacher1", section: "B", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Web Technology (WT)" },
    { teacherId: "teacher4", section: "B", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher5", section: "B", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "IDLF" },
    { teacherId: "teacher2", section: "B", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "C Programming (CP)" },
    { teacherId: "teacher3", section: "C(1)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher3", section: "C(1)", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher7", section: "C(1)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "CI/CD" },
    { teacherId: "teacher7", section: "C(1)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "CI/CD" },
    { teacherId: "teacher3", section: "C(1)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher3", section: "C(2)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher3", section: "C(2)", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher4", section: "C(2)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher1", section: "C(2)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Web Technology (WT)" },
    { teacherId: "teacher3", section: "C(2)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher3", section: "C(3)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher3", section: "C(3)", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher4", section: "C(3)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher1", section: "C(3)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Web Technology (WT)" },
    { teacherId: "teacher3", section: "C(3)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Computer Fundamentals (CF)" }
  ],
  3: [   // Wednesday
    { teacherId: "teacher3", section: "A", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher3", section: "A", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher3", section: "A", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher6", section: "A", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "BCS" },
    { teacherId: "teacher2", section: "A", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "C Programming (CP)" },
    { teacherId: "teacher2", section: "B", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "C Programming (CP)" },
    { teacherId: "teacher2", section: "B", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "C Programming (CP)" },
    { teacherId: "teacher3", section: "B", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher4", section: "B", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher5", section: "C(1)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "IDLF" },
    { teacherId: "teacher4", section: "C(1)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher3", section: "C(1)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher6", section: "C(1)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "BCS" },
    { teacherId: "teacher1", section: "C(2)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Web Technology (WT)" },
    { teacherId: "teacher1", section: "C(2)", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Web Technology (WT)" },
    { teacherId: "teacher5", section: "C(2)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "IDLF" },
    { teacherId: "teacher4", section: "C(2)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher3", section: "C(2)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher6", section: "C(2)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "BCS" },
    { teacherId: "teacher1", section: "C(3)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Web Technology (WT)" },
    { teacherId: "teacher1", section: "C(3)", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Web Technology (WT)" },
    { teacherId: "teacher5", section: "C(3)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "IDLF" },
    { teacherId: "teacher4", section: "C(3)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher3", section: "C(3)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher6", section: "C(3)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "BCS" }
  ],
  4: [   // Thursday
    { teacherId: "teacher1", section: "A", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Web Technology (WT)" },
    { teacherId: "teacher1", section: "A", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Web Technology (WT)" },
    { teacherId: "teacher3", section: "A", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher6", section: "A", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "BCS" },
    { teacherId: "teacher3", section: "B", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher3", section: "B", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher3", section: "B", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher4", section: "B", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Discrete Mathematics (DM)" },
    { teacherId: "teacher6", section: "B", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "BCS" },
    { teacherId: "teacher2", section: "B", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "C Programming (CP)" },
    { teacherId: "teacher2", section: "C(1)", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher7", section: "C(1)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "CI/CD" },
    { teacherId: "teacher3", section: "C(1)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher2", section: "C(2)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher2", section: "C(2)", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher1", section: "C(2)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Web Technology (WT)" },
    { teacherId: "teacher3", section: "C(2)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher2", section: "C(3)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher2", section: "C(3)", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher1", section: "C(3)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Web Technology (WT)" },
    { teacherId: "teacher3", section: "C(3)", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Computer Fundamentals (CF)" }
  ],
  5: [   // Friday
    { teacherId: "teacher2", section: "A", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "C Programming (CP)" },
    { teacherId: "teacher2", section: "A", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "C Programming (CP)" },
    { teacherId: "teacher5", section: "A", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "IDLF" },
    { teacherId: "teacher3", section: "A", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher1", section: "B", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Web Technology (WT)" },
    { teacherId: "teacher1", section: "B", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Web Technology (WT)" },
    { teacherId: "teacher1", section: "B", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Web Technology (WT)" },
    { teacherId: "teacher3", section: "B", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher7", section: "C(1)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "CI/CD" },
    { teacherId: "teacher3", section: "C(1)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher3", section: "C(1)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher6", section: "C(1)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "BCS" },
    { teacherId: "teacher3", section: "C(2)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher3", section: "C(2)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher6", section: "C(2)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "BCS" },
    { teacherId: "teacher3", section: "C(3)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher3", section: "C(3)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher6", section: "C(3)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "BCS" }
  ],
  6: [   // Saturday
    { teacherId: "teacher3", section: "A", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher3", section: "A", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Open Source Tools (OAT)" },
    { teacherId: "teacher3", section: "A", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher1", section: "A", time: "13:55", displayTime: "01:55 PM", lecture: "Lecture 6", subject: "Web Technology (WT)" },
    { teacherId: "teacher2", section: "B", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "C Programming (CP)" },
    { teacherId: "teacher2", section: "B", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "C Programming (CP)" },
    { teacherId: "teacher3", section: "B", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher7", section: "C(1)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "CI/CD" },
    { teacherId: "teacher7", section: "C(1)", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "CI/CD" },
    { teacherId: "teacher3", section: "C(1)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher5", section: "C(1)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "IDLF" },
    { teacherId: "teacher2", section: "C(1)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher1", section: "C(2)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Web Technology (WT)" },
    { teacherId: "teacher1", section: "C(2)", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Web Technology (WT)" },
    { teacherId: "teacher3", section: "C(2)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher5", section: "C(2)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "IDLF" },
    { teacherId: "teacher2", section: "C(2)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Basic Python Prog (BPP)" },
    { teacherId: "teacher1", section: "C(3)", time: "08:30", displayTime: "08:30 AM", lecture: "Lecture 1", subject: "Web Technology (WT)" },
    { teacherId: "teacher1", section: "C(3)", time: "09:25", displayTime: "09:25 AM", lecture: "Lecture 2", subject: "Web Technology (WT)" },
    { teacherId: "teacher3", section: "C(3)", time: "10:30", displayTime: "10:30 AM", lecture: "Lecture 3", subject: "Computer Fundamentals (CF)" },
    { teacherId: "teacher5", section: "C(3)", time: "11:25", displayTime: "11:25 AM", lecture: "Lecture 4", subject: "IDLF" },
    { teacherId: "teacher2", section: "C(3)", time: "13:00", displayTime: "01:00 PM", lecture: "Lecture 5", subject: "Basic Python Prog (BPP)" }
  ]
};


const state = { teacher: null, selectedLecture: null, attendance: [], accessToken: null, tokenClient: null };
const screens = { login: document.querySelector("#login-screen"), dashboard: document.querySelector("#dashboard-screen"), attendance: document.querySelector("#attendance-screen"), summary: document.querySelector("#summary-screen") };
const $ = (selector) => document.querySelector(selector);

function showScreen(screenName) {
  Object.entries(screens).forEach(([name, screen]) => { screen.hidden = name !== screenName; });
  window.scrollTo(0, 0);
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(date);
}

function getMinutes(date) { return date.getHours() * 60 + date.getMinutes(); }
function timeToMinutes(time) { const [hours, minutes] = time.split(":").map(Number); return hours * 60 + minutes; }

function setLoginError(message) { $("#login-error").textContent = message; }

function initializeGoogleAuth() {
  if (!window.google?.accounts?.oauth2) {
    setLoginError("Google Sign-In could not load. Check your internet connection.");
    return;
  }
  if (GOOGLE_CLIENT_ID.includes("PASTE_YOUR")) {
    setLoginError("Administrator setup required: add the Google Client ID in app.js.");
    return;
  }
  state.tokenClient = google.accounts.oauth2.initTokenClient({
    client_id: GOOGLE_CLIENT_ID,
    scope: GOOGLE_SCOPES,
    callback: handleGoogleToken
  });
}

async function handleGoogleToken(tokenResponse) {
  if (tokenResponse.error) { setLoginError("Google authentication was not completed."); return; }
  state.accessToken = tokenResponse.access_token;
  try {
    const profileResponse = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", { headers: { Authorization: `Bearer ${state.accessToken}` } });
    if (!profileResponse.ok) throw new Error("Profile request failed");
    const profile = await profileResponse.json();
    const scheduleId = GOOGLE_EMAIL_TO_SCHEDULE_ID[profile.email];
    if (!scheduleId) {
      state.accessToken = null;
      setLoginError("Your Google account is not registered as Sigma University faculty. Contact the administrator.");
      return;
    }
    state.teacher = { id: scheduleId, email: profile.email, name: profile.name || profile.email };
    updateTeacherIdentity();
    setLoginError("");
    showScreen("dashboard");
    renderDashboard();
  } catch (error) {
    state.accessToken = null;
    setLoginError("We could not load your Google profile. Check the OAuth configuration.");
  }
}

function updateTeacherIdentity() {
  const name = state.teacher.name;
  $("#teacher-name").textContent = name;
  $("#heading-teacher").textContent = name.split(" ")[0];
  $("#teacher-avatar").textContent = name.split(" ").slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

function requireGoogleSetup() {
  if (!state.accessToken) { alert("Please sign in with Google before saving attendance."); showScreen("login"); return false; }
  if (GOOGLE_API_KEY.includes("PASTE_YOUR")) { alert("Administrator setup required: add the Google API key in app.js."); return false; }
  return true;
}

async function googleApiRequest(url, options = {}) {
  const separator = url.includes("?") ? "&" : "?";
  const response = await fetch(`${url}${separator}key=${encodeURIComponent(GOOGLE_API_KEY)}`, {
    ...options,
    headers: { Authorization: `Bearer ${state.accessToken}`, "Content-Type": "application/json", ...(options.headers || {}) }
  });
  if (!response.ok) {
    let message = `Google API error ${response.status}`;
    try { message = (await response.json()).error?.message || message; } catch (error) { }
    throw new Error(message);
  }
  return response.status === 204 ? null : response.json();
}

async function findOrCreateAttendanceSheet() {
  const query = `name='${ATTENDANCE_FILE_NAME}' and mimeType='application/vnd.google-apps.spreadsheet' and trashed=false`;
  const files = await googleApiRequest(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(query)}&spaces=drive&fields=files(id,name)`);
  if (files.files.length) return files.files[0].id;
  const created = await googleApiRequest("https://www.googleapis.com/drive/v3/files", {
    method: "POST",
    body: JSON.stringify({ name: ATTENDANCE_FILE_NAME, mimeType: "application/vnd.google-apps.spreadsheet" })
  });
  await googleApiRequest(`https://sheets.googleapis.com/v4/spreadsheets/${created.id}/values/Sheet1!A1:E1?valueInputOption=RAW`, {
    method: "PUT",
    body: JSON.stringify({ values: [["Date", "Time", "Subject/Class", "Student ID/Name", "Attendance Status"]] })
  });
  return created.id;
}

async function appendAttendanceToSheet(spreadsheetId) {
  const now = new Date();
  const rows = state.attendance.map((student) => [
    now.toLocaleDateString(),
    now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    `${state.selectedLecture.subject} | Section ${state.selectedLecture.section} | ${state.selectedLecture.lecture}`,
    `${student.id} / ${student.name}`,
    student.present ? "Present" : "Absent"
  ]);
  await googleApiRequest(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Sheet1!A:E:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`, {
    method: "POST",
    body: JSON.stringify({ values: rows })
  });
}

function renderDashboard() {
  const now = new Date();
  const schedule = (timetable[now.getDay()] || []).filter((item) => item.teacherId === state.teacher.id);
  $("#current-date").textContent = formatDate(now);
  $("#current-time").textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  $("#schedule-count").textContent = `${schedule.length} lecture${schedule.length === 1 ? "" : "s"}`;
  $("#schedule-list").innerHTML = "";
  $("#no-schedule").hidden = schedule.length > 0;

  schedule.forEach((lecture) => {
    const unlocked = getMinutes(now) >= timeToMinutes(lecture.time);
    const row = document.createElement("article");
    row.className = `schedule-item${unlocked ? "" : " locked"}`;
    row.innerHTML = `<div class="schedule-time">${lecture.displayTime}<small>${unlocked ? "Available now" : `Locked until ${lecture.displayTime}`}</small></div><div class="schedule-class"><strong>${lecture.subject}</strong><span>Section ${lecture.section} &middot; ${lecture.lecture}</span></div><button class="lecture-button" type="button" ${unlocked ? "" : "disabled"}>${unlocked ? "Take attendance" : "Locked"}</button>`;
    if (unlocked) row.querySelector("button").addEventListener("click", () => openAttendance(lecture));
    $("#schedule-list").appendChild(row);
  });
}

function openAttendance(lecture) {
  state.selectedLecture = lecture;
  const students = rosters[lecture.section] || [];
  $("#attendance-title").textContent = `Section ${lecture.section}`;
  $("#attendance-subtitle").textContent = `${state.teacher.name}  |  ${lecture.lecture}  |  ${lecture.displayTime}  |  ${lecture.subject}`;
  $("#student-count").textContent = `${students.length} students`;
  $("#student-list").innerHTML = students.map((student) => `<label class="student-row"><input type="checkbox" name="student-${student.id}" value="${student.id}" checked><span class="student-info"><strong>${student.name}</strong><span>${student.id}</span></span></label>`).join("");
  $("#select-all-button").textContent = "Mark all absent";
  showScreen("attendance");
}

function submitAttendance(event) {
  event.preventDefault();
  const students = rosters[state.selectedLecture.section] || [];
  state.attendance = students.map((student) => ({ ...student, present: $(`input[value="${student.id}"]`).checked }));
  renderSummary();
  showScreen("summary");
}

function renderSummary() {
  const lecture = state.selectedLecture;
  const present = state.attendance.filter((student) => student.present);
  const absent = state.attendance.filter((student) => !student.present);
  const percentage = state.attendance.length ? Math.round((present.length / state.attendance.length) * 100) : 0;
  $("#summary-details").textContent = `${state.teacher.name}  |  Section ${lecture.section}  |  ${lecture.lecture}  |  ${formatDate(new Date())}`;
  $("#summary-fraction").textContent = `${present.length}/${state.attendance.length}`;
  $("#summary-percent").textContent = `${percentage}%`;
  $("#summary-progress").style.width = `${percentage}%`;
  $("#present-count").textContent = present.length;
  $("#absent-count").textContent = absent.length;
  renderStudentResults("#present-list", present);
  renderStudentResults("#absent-list", absent);
}

function renderStudentResults(selector, students) {
  $(selector).innerHTML = students.length ? students.map((student) => `<li>${student.name}<span>${student.id}</span></li>`).join("") : "<li class=\"muted\">None</li>";
}

function downloadExcel() {
  if (typeof XLSX === "undefined") { alert("The Excel library could not load. Check your internet connection and try again."); return; }
  const date = new Date().toLocaleDateString();
  const rows = state.attendance.map((student) => ({ Date: date, Section: `Section ${state.selectedLecture.section}`, Teacher: state.teacher.name, Lecture: state.selectedLecture.lecture, Student_ID: student.id, Student_Name: student.name, Status: student.present ? "Present" : "Absent" }));
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, XLSX.utils.json_to_sheet(rows), "Attendance");
  XLSX.writeFile(workbook, `attendance-${state.selectedLecture.section}-${date.replaceAll("/", "-")}.xlsx`);
}

async function saveToServer() {
  if (!requireGoogleSetup()) return;
  const button = $("#server-button");
  button.disabled = true;
  button.textContent = "Saving...";
  try {
    const spreadsheetId = await findOrCreateAttendanceSheet();
    await appendAttendanceToSheet(spreadsheetId);
    alert(`Attendance saved to your Google Sheet: ${ATTENDANCE_FILE_NAME}.`);
    showScreen("dashboard");
    renderDashboard();
  } catch (error) {
    console.error("Google Sheets save failed:", error);
    alert("Could not save attendance to Google Sheets. Check your Google Cloud API setup and permissions.");
  } finally {
    button.disabled = false;
    button.innerHTML = "Save to server <span aria-hidden=\"true\">&#8594;</span>";
  }
}

$("#google-sign-in").addEventListener("click", () => {
  if (!state.tokenClient) initializeGoogleAuth();
  if (state.tokenClient) state.tokenClient.requestAccessToken({ prompt: state.accessToken ? "" : "consent" });
});

$("#logout-button").addEventListener("click", () => {
  if (state.accessToken && window.google?.accounts?.oauth2) google.accounts.oauth2.revoke(state.accessToken, () => {});
  state.teacher = null;
  state.accessToken = null;
  showScreen("login");
});
$("#attendance-back").addEventListener("click", () => showScreen("dashboard"));
$("#attendance-form").addEventListener("submit", submitAttendance);
$("#select-all-button").addEventListener("click", () => { const boxes = [...document.querySelectorAll("#student-list input")]; const markAbsent = boxes.some((box) => box.checked); boxes.forEach((box) => { box.checked = !markAbsent; }); $("#select-all-button").textContent = markAbsent ? "Mark all present" : "Mark all absent"; });
$("#excel-button").addEventListener("click", downloadExcel);
$("#server-button").addEventListener("click", saveToServer);
$("#summary-dashboard-button").addEventListener("click", () => { showScreen("dashboard"); renderDashboard(); });
initializeGoogleAuth();
setInterval(() => { if (!screens.dashboard.hidden && state.teacher) renderDashboard(); }, 30000);
