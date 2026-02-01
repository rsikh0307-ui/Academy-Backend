const cron = require("node-cron");
const db = require("../config/db");

/* =====================================================
   AUTO ABSENT MARKING
   Runs every 15 minutes
===================================================== */
cron.schedule("*/15 * * * *", async () => {
  try {
    console.log("⏰ Auto absent check running...");

    // 1️⃣ Get started live classes (5 min passed)
    const [classes] = await db.promise().query(`
      SELECT id, course_id
      FROM live_classes
      WHERE start_time <= DATE_SUB(NOW(), INTERVAL 5 MINUTE)
      AND status = 'live'
    `);

    for (const cls of classes) {

      // 2️⃣ Get enrolled students
      const [students] = await db.promise().query(
        `SELECT student_id
         FROM student_courses
         WHERE course_id = ?`,
        [cls.course_id]
      );

      for (const stu of students) {

        // 3️⃣ Check attendance
        const [[exists]] = await db.promise().query(
          `SELECT id FROM attendance
           WHERE student_id = ? AND live_class_id = ?`,
          [stu.student_id, cls.id]
        );

        // 4️⃣ Mark ABSENT if not present
        if (!exists) {
          await db.promise().query(
            `INSERT INTO attendance
             (student_id, live_class_id, status)
             VALUES (?, ?, 'absent')`,
            [stu.student_id, cls.id]
          );

          console.log(
            `❌ Student ${stu.student_id} marked ABSENT for class ${cls.id}`
          );
        }
      }
    }
  } catch (err) {
    console.error("Auto absent failed:", err);
  }
});
