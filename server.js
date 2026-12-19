app.put('/api/pedidos/:id', (req, res) => {
  const { status } = req.body;
  const pedido = pedidos.find(p => p.id == req.params.id);
  if (!pedido) return res.json({ erro: 'Pedido não encontrado' });
  pedido.status = status;
  res.json(pedido);
});
