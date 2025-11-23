const admin = require("firebase-admin");

// A chave secreta vem das variáveis do Railway
const serviceAccount = JSON.parse(process.env.FIREBASE_KEY);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://rei-da-pizza-whatsapp-default-rtdb.firebaseio.com"
});

const db = admin.database();

module.exports = db;
