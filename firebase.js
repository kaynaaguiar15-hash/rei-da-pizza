const admin = require("firebase-admin");

let rawKey = process.env.FIREBASE_KEY;

if (!rawKey) {
  console.error("❌ FIREBASE_KEY ausente");
  process.exit(1);
}

try {
  const decoded = Buffer.from(rawKey, "base64").toString("utf8");
  const serviceAccount = JSON.parse(decoded);

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: "https://rei-da-pizza-whatsapp-default-rtdb.firebaseio.com"
  });

  console.log("🔥 Firebase conectado via BASE64!");
} catch (e) {
  console.error("❌ ERRO ao carregar firebase KEY:", e.message);
  process.exit(1);
}

module.exports = admin.database();
