const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public'));

let pedidos = [
  {
    id: 1,
    cliente: "Otávio",
    endereco: "Rua 4",
    telefone: "99999",
    itens: [{ pizzaId: 2, nome: "Calabresa", quantidade: 1 }],
    total: 39.90,
    status: "recebido"
  }
];

app.get('/api/pedidos', (req, res) => {
  res.json(pedidos);
});

app.post('/api/pedidos', (req, res) => {
  const { cliente, endereco, telefone, itens, total } = req.body;
  const novoPedido = {
    id: pedidos.length + 1,
    cliente,
    endereco,
    telefone,
    itens,
    total,
    status: "recebido"
  };
  pedidos.push(novoPedido);
  res.json(novoPedido);
});

app.post('/api/status', (req, res) => {
  const { id, status } = req.body;
  const pedido = pedidos.find(p => p.id === id);

  if(!pedido) {
    return res.status(404).json({ erro: "não achou" });
  }

  pedido.status = status;
  res.json(pedido);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🔥 Pizzaria rodando na porta ${PORT}`);
});

