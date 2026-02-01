module.exports = {
  super_admin: ["*"],

  academic_admin: [
    "courses",
    "students",
    "teachers",
    "live_classes",
    "attendance",
  ],

  finance_admin: [
    "fees",
    "payments",
    "receipts",
  ],

  payroll_admin: [
    "payroll",
  ],

  teacher: [
    "teacher_dashboard",
    "teacher_classes",
    "teacher_attendance",
  ],

  student: [
    "student_dashboard",
    "student_classes",
    "student_attendance",
  ],

  parent: [
    "parent_dashboard",
    "parent_attendance",
    "parent_fees",
  ],
};