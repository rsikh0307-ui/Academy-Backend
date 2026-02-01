const admin = require("firebase-admin");
const db = require("../config/db");

admin.initializeApp({
  credential: admin.credential.cert(require("../firebase.json"))
});

exports.sendPush = async (user_id, title, body) => {
  const [devices] = await db.promise().query(
    `SELECT device_token FROM user_devices WHERE user_id=?`,
    [user_id]
  );

  const tokens = devices.map(d => d.device_token);

  if (!tokens.length) return;

  await admin.messaging().sendEachForMulticast({
    tokens,
    notification: { title, body }
  });
};