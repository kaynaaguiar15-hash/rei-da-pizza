require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const db = require("./firebase");

const app = express();
app.use(bodyParser.json());

// -------------------------------------------------------
// 🟢 ROTA RAIZ (para testar se a API está funcionando)
// -------------------------------------------------------
app.get("/", (req, res) => {
  res.send("API do Rei da Pizza funcionando! 🍕🔥");
});

// -------------------------------------------------------
// 🟢 WEBHOOK DO WHATSAPP
// Aqui o WhatsApp vai enviar TODAS as mensagens recebidas
// -------------------------------------------------------
app.post("/webhook-whatsapp", async (req, res) => {
  const mensagem = req.body;

  console.log("📩 Mensagem recebida do WhatsApp:");
  console.log(JSON.stringify(mensagem, null, 2));

  // Exemplo de estrutura esperada:
  // {
  //   nome: "...",
  //   telefone: "...",
  //   sabores: [...],
  //   bebida: "...",
  //   bairro: "...",
  //   pagamento: "Pix",
  //   total: 80
  // }

  const pedido = {
    nome: mensagem.nome || "Desconhecido",
    telefone: mensagem.telefone || "Sem número",
    sabores: mensagem.sabores || [],
    tamanho: mensagem.tamanho || "Grande",
    borda: mensagem.borda || null,
    bebida: mensagem.bebida || null,
    brotoDoce: mensagem.brotoDoce || false,
    bairro: mensagem.bairro || "Não informado",
    taxaEntrega: mensagem.taxaEntrega || 0,
    formaPagamento: mensagem.pagamento || "Pix",
    total: mensagem.total || 0,
    origem: mensagem.origem || "WhatsApp",
    dataHora: new Date().toISOString()
  };

  try {
    const novoPedidoRef = db.ref("pedidos").push();
    await novoPedidoRef.set(pedido);

    console.log("✅ Pedido salvo com sucesso!");
    res.sendStatus(200);
  } catch (error) {
    console.error("❌ Erro ao salvar pedido:", error);
    res.sendStatus(500);
  }
});

// -------------------------------------------------------
// 🟢 ROTA PARA CRIAR PEDIDO VIA API (teste com CURL)
// -------------------------------------------------------
app.post("/criar-pedido", async (req, res) => {
  const p = req.body;

  if (!p.telefone || !p.sabores) {
    return res.status(400).json({ error: "Faltou informação" });
  }

  const novoPedido = {
    nome: p.nome || "Cliente",
    telefone: p.telefone,
    sabores: p.sabores,
    bairro: p.bairro || "Sem bairro",
    total: p.total || 0,
    dataHora: new Date().toISOString()
  };

  try {
    const ref = db.ref("pedidos").push();
    await ref.set(novoPedido);
    res.json({ ok: true, id: ref.key });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// -------------------------------------------------------
// 🟢 INICIAR SERVIDOR
// -------------------------------------------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
