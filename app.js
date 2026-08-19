const SCRIPT_URL = "YOUR_GOOGLE_SCRIPT_URL_HERE";

const teachers = [
  { id: "teacher1", password: "pass1", name: "Prof. BP (Web Tech)" },
  { id: "teacher2", password: "pass2", name: "Prof. JC (C Programming)" },
  { id: "teacher3", password: "pass3", name: "Prof. CN (OAT & CF)" },
  { id: "teacher4", password: "pass4", name: "Prof. NO (Discrete Math)" },
  { id: "teacher5", password: "pass5", name: "Prof. KL (IDLF)" },
  { id: "teacher6", password: "pass6", name: "Prof. VD (BCS)" },
  { id: "teacher7", password: "pass7", name: "Prof. VIS (CI/CD)" }
];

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


const state = { teacher: null, selectedLecture: null, attendance: [] };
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
  if (SCRIPT_URL === "YOUR_GOOGLE_SCRIPT_URL_HERE") { alert("Add your Google Apps Script Web App URL to SCRIPT_URL in app.js before saving to the server."); return; }
  const button = $("#server-button");
  button.disabled = true;
  button.textContent = "Saving...";
  const payload = { date: new Date().toISOString(), teacher: state.teacher.name, teacherId: state.teacher.id, section: state.selectedLecture.section, lecture: state.selectedLecture.lecture, roster: state.attendance };
  try {
    await fetch(SCRIPT_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
    alert("Attendance saved to the server successfully.");
    showScreen("dashboard");
    renderDashboard();
  } catch (error) {
    alert("Could not save attendance. Please check the Apps Script URL and try again.");
  } finally {
    button.disabled = false;
    button.innerHTML = "Save to server <span aria-hidden=\"true\">&#8594;</span>";
  }
}

$("#login-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const teacher = teachers.find((item) => item.id === $("#teacher-id").value.trim() && item.password === $("#teacher-password").value);
  if (!teacher) { $("#login-error").textContent = "Invalid Teacher ID or password."; return; }
  state.teacher = teacher;
  $("#login-error").textContent = "";
  $("#teacher-name").textContent = teacher.name;
  $("#heading-teacher").textContent = teacher.name.replace("Professor ", "");
  $("#teacher-avatar").textContent = teacher.name.split(" ").map((part) => part[0]).join("");
  showScreen("dashboard");
  renderDashboard();
});

$("#logout-button").addEventListener("click", () => { state.teacher = null; $("#login-form").reset(); showScreen("login"); });
$("#attendance-back").addEventListener("click", () => showScreen("dashboard"));
$("#attendance-form").addEventListener("submit", submitAttendance);
$("#select-all-button").addEventListener("click", () => { const boxes = [...document.querySelectorAll("#student-list input")]; const markAbsent = boxes.some((box) => box.checked); boxes.forEach((box) => { box.checked = !markAbsent; }); $("#select-all-button").textContent = markAbsent ? "Mark all present" : "Mark all absent"; });
$("#excel-button").addEventListener("click", downloadExcel);
$("#server-button").addEventListener("click", saveToServer);
$("#summary-dashboard-button").addEventListener("click", () => { showScreen("dashboard"); renderDashboard(); });
setInterval(() => { if (!screens.dashboard.hidden && state.teacher) renderDashboard(); }, 30000);
