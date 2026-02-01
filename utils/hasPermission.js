const permissionMap = {
  super_admin: ["*"],

  academic_admin: [
    "courses",
    "students",
    "live_classes",
    "attendance",
  ],

  finance_admin: [
    "fees",
    "payments",
    "receipts",
  ],

  payroll_admin: ["payroll"],

  teacher: ["teacher_dashboard"],
  student: ["student_dashboard"],
  parent: ["parent_dashboard"],
};

export const hasPermission = (role, permission) => {
  if (!permissionMap[role]) return false;

  return (
    permissionMap[role].includes("*") ||
    permissionMap[role].includes(permission)
  );
};