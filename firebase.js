const admin = require("firebase-admin");

// =====================================
// 1. CARREGAR A VARIÁVEL DO RAILWAY
// =====================================
let rawKey = process.env.FIREBASE_KEY;

if (!rawKey) {
  console.error("❌ ERRO: Variável FIREBASE_KEY não encontrada no Railway!");
  process.exit(1); // para tudo, firebase sem chave não funciona
}

let serviceAccount;

try {
  // Ajusta quebras de linha para a private_key
  rawKey = rawKey.replace(/\\n/g, "\n");

  // Faz o parse do JSON
  serviceAccount = JSON.parse(rawKey);
} catch (e) {
  console.error("❌ ERRO AO PARSEAR FIREBASE_KEY:");
  console.error(e.message);
  process.exit(1);
}

// =====================================
// 2. INICIALIZAR FIREBASE
// =====================================
try {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: "https://rei-da-pizza-whatsapp-default-rtdb.firebaseio.com"
  });

  console.log("🔥 Firebase conectado com sucesso!");
} catch (e) {
  console.error("❌ ERRO AO INICIALIZAR FIREBASE:");
  console.error(e.message);
  process.exit(1);
}

module.exports = admin.database();
