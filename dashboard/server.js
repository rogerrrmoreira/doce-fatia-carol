const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3002;

const DATA = {
  produtos: path.join(__dirname, 'data/produtos.json'),
  pedidos: path.join(__dirname, 'data/pedidos.json'),
};

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const write = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2));

// ─── PRODUTOS ────────────────────────────────
app.get('/api/produtos', (_, res) => res.json(read(DATA.produtos)));

app.post('/api/produtos', (req, res) => {
  const produtos = read(DATA.produtos);
  const novo = { ...req.body, id: Date.now(), disponivel: true };
  produtos.push(novo);
  write(DATA.produtos, produtos);
  res.status(201).json(novo);
});

app.patch('/api/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const produtos = read(DATA.produtos).map(p =>
    p.id === id ? { ...p, ...req.body } : p
  );
  write(DATA.produtos, produtos);
  res.json(produtos.find(p => p.id === id));
});

app.delete('/api/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  const produtos = read(DATA.produtos).filter(p => p.id !== id);
  write(DATA.produtos, produtos);
  res.json({ ok: true });
});

// ─── PEDIDOS ─────────────────────────────────
app.get('/api/pedidos', (_, res) => res.json(read(DATA.pedidos)));

app.post('/api/pedidos', (req, res) => {
  const pedidos = read(DATA.pedidos);
  const novo = {
    ...req.body,
    id: Date.now(),
    status: 'novo',
    criadoEm: new Date().toISOString(),
  };
  pedidos.unshift(novo);
  write(DATA.pedidos, pedidos);
  res.status(201).json(novo);
});

app.patch('/api/pedidos/:id/status', (req, res) => {
  const id = Number(req.params.id);
  const pedidos = read(DATA.pedidos).map(p =>
    p.id === id ? { ...p, status: req.body.status } : p
  );
  write(DATA.pedidos, pedidos);
  res.json({ ok: true });
});

// SSE para notificações em tempo real
const clients = new Set();

app.get('/api/eventos', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  clients.add(res);
  req.on('close', () => clients.delete(res));
});

// Middleware para notificar clientes SSE ao criar pedido
app.use((req, res, next) => {
  const origJson = res.json.bind(res);
  if (req.method === 'POST' && req.path === '/api/pedidos') {
    res.json = (data) => {
      clients.forEach(c => c.write(`data: ${JSON.stringify({ tipo: 'novo_pedido', pedido: data })}\n\n`));
      return origJson(data);
    };
  }
  next();
});

app.listen(PORT, () => {
  console.log(`\n🎂 Dashboard Doce Fatia rodando em http://localhost:${PORT}\n`);
});
