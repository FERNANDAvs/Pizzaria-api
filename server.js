const express = require('express');
const cors = require('cors');
const { MercadoPagoConfig, Preference } = require('mercadopago');

const app = express();
const port = process.env.PORT || 1000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const client = new MercadoPagoConfig({
  accessToken: process.env.MP_TOKEN
});

let pedidos = [];

app.get('/api/pedidos', (req, res) => {
  res.json(pedidos);
});

app.post('/api/pedidos', (req, res) => {
  const { cliente, endereco, telefone, itens, total } = req.body;
  const novoPedido = {
    id: Date.now(),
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

app.put('/api/pedidos/:id', (req, res) => {
  const { status } = req.body;
  const pedido = pedidos.find(p => p.id == req.params.id);
  if (!pedido) return res.json({ erro: 'Pedido não encontrado' });
  pedido.status = status;
  res.json(pedido);
});

app.post('/api/pagar', async (req, res) => {
  try {
    const { total, cliente, telefone, endereco, pizza } = req.body;
    const preference = new Preference(client);
    const resultado = await preference.create({
      body: {
        items: [{
          title: pizza || 'Pedido Pizzaria',
          quantity: 1,
          unit_price: Number(total),
          currency_id: 'BRL'
        }],
        payer: {
          name: cliente,
          phone: { number: telefone },
          address: { street_name: endereco }
        },
        back_urls: {
          success: 'https://pizzaria-api-1.onrender.com',
          failure: 'https://pizzaria-api-1.onrender.com',
          pending: 'https://pizzaria-api-1.onrender.com'
        },
        auto_return: 'approved'
      }
    });
    res.json({ link: resultado.init_point });
  } catch (erro) {
    console.log(erro);
    res.json({ erro: 'Erro ao gerar pagamento' });
  }
});

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});
