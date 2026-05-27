const API = 'http://localhost:3002/api';
let editingId = null;

// ─── NAVEGAÇÃO ────────────────────────────
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${tab}`).classList.add('active');
    if (tab === 'pedidos') loadPedidos();
  });
});

// ─── PRODUTOS ────────────────────────────
async function loadProdutos() {
  const grid = document.getElementById('produtos-grid');
  try {
    const res = await fetch(`${API}/produtos`);
    const produtos = await res.json();
    grid.innerHTML = produtos.length === 0
      ? '<p class="loading">Nenhum produto cadastrado.</p>'
      : produtos.map(renderProdutoCard).join('');
  } catch {
    grid.innerHTML = '<p class="loading">Erro ao conectar ao servidor.</p>';
  }
}

function renderProdutoCard(p) {
  return `
  <div class="produto-card" id="card-${p.id}">
    <div class="produto-card-top">
      <div class="produto-nome">${p.nome}</div>
      <div class="produto-preco">R$ ${Number(p.preco).toFixed(2).replace('.', ',')}</div>
    </div>
    <p class="produto-desc">${p.descricao || '—'}</p>
    <div class="produto-card-bottom">
      <span class="produto-cat">${p.categoria}</span>
      <div class="toggle-wrap">
        <label class="toggle" title="${p.disponivel ? 'Desativar' : 'Ativar'} produto">
          <input type="checkbox" ${p.disponivel ? 'checked' : ''}
            onchange="toggleDisponivel(${p.id}, this.checked)" />
          <span class="toggle-slider"></span>
        </label>
        <span class="toggle-label">${p.disponivel ? 'Ativo' : 'Inativo'}</span>
      </div>
    </div>
    <div class="produto-actions">
      <button class="btn-icon btn-edit" onclick="editProduto(${p.id})" title="Editar">✏️</button>
      <button class="btn-icon btn-delete" onclick="deleteProduto(${p.id})" title="Excluir">🗑️</button>
    </div>
  </div>`;
}

async function toggleDisponivel(id, disponivel) {
  await fetch(`${API}/produtos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ disponivel }),
  });
  showToast(disponivel ? '✅ Produto ativado' : '⏸️ Produto desativado');
  const label = document.querySelector(`#card-${id} .toggle-label`);
  if (label) label.textContent = disponivel ? 'Ativo' : 'Inativo';
}

async function editProduto(id) {
  const res = await fetch(`${API}/produtos`);
  const produtos = await res.json();
  const p = produtos.find(x => x.id === id);
  if (!p) return;
  editingId = id;
  document.getElementById('modal-title').textContent = 'Editar Produto';
  document.getElementById('f-nome').value = p.nome;
  document.getElementById('f-preco').value = p.preco;
  document.getElementById('f-categoria').value = p.categoria;
  document.getElementById('f-desc').value = p.descricao || '';
  document.getElementById('f-id').value = id;
  openModal();
}

async function deleteProduto(id) {
  if (!confirm('Excluir este produto?')) return;
  await fetch(`${API}/produtos/${id}`, { method: 'DELETE' });
  showToast('🗑️ Produto removido');
  loadProdutos();
}

async function saveProduto(e) {
  e.preventDefault();
  const data = {
    nome: document.getElementById('f-nome').value.trim(),
    preco: parseFloat(document.getElementById('f-preco').value),
    categoria: document.getElementById('f-categoria').value,
    descricao: document.getElementById('f-desc').value.trim(),
  };

  if (editingId) {
    await fetch(`${API}/produtos/${editingId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    showToast('✅ Produto atualizado!');
  } else {
    await fetch(`${API}/produtos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    showToast('✅ Produto adicionado!');
  }
  closeModal();
  loadProdutos();
}

// ─── MODAL ───────────────────────────────
function openModal() {
  editingId = null;
  document.getElementById('modal-overlay').classList.remove('hidden');
}

function closeModal(e) {
  if (e && e.target !== document.getElementById('modal-overlay')) return;
  document.getElementById('modal-overlay').classList.add('hidden');
  document.getElementById('form-produto').reset();
  document.getElementById('modal-title').textContent = 'Novo Produto';
  editingId = null;
}

// ─── PEDIDOS ─────────────────────────────
async function loadPedidos() {
  const list = document.getElementById('pedidos-list');
  try {
    const res = await fetch(`${API}/pedidos`);
    const pedidos = await res.json();
    const novos = pedidos.filter(p => p.status === 'novo').length;
    const badge = document.getElementById('badge-novos');
    badge.style.display = novos > 0 ? 'inline' : 'none';
    badge.textContent = novos;

    list.innerHTML = pedidos.length === 0
      ? `<div class="pedido-empty"><p>📦</p><p>Nenhum pedido ainda</p></div>`
      : pedidos.map(renderPedidoCard).join('');
  } catch {
    list.innerHTML = '<p class="loading">Erro ao conectar ao servidor.</p>';
  }
}

function renderPedidoCard(p) {
  const hora = new Date(p.criadoEm).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
  const statusMap = { novo: 'Novo 🔔', em_preparo: 'Em Preparo 👩‍🍳', entregue: 'Entregue ✅' };
  return `
  <div class="pedido-card ${p.status}">
    <div class="pedido-top">
      <span class="pedido-nome">Pedido #${String(p.id).slice(-4)}</span>
      <span class="pedido-hora">${hora}</span>
    </div>
    <div class="pedido-itens">${p.itens || p.descricao || '—'}</div>
    <div class="pedido-actions">
      <span class="status-badge status-${p.status}">${statusMap[p.status] || p.status}</span>
      <span class="pedido-total">R$ ${Number(p.total || 0).toFixed(2).replace('.', ',')}</span>
      ${p.status === 'novo' ? `<button class="btn-primary" style="padding:8px 16px;font-size:13px" onclick="updateStatus(${p.id},'em_preparo')">Confirmar</button>` : ''}
      ${p.status === 'em_preparo' ? `<button class="btn-primary" style="padding:8px 16px;font-size:13px;background:#2E7D32" onclick="updateStatus(${p.id},'entregue')">Entregue</button>` : ''}
    </div>
  </div>`;
}

async function updateStatus(id, status) {
  await fetch(`${API}/pedidos/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  showToast(status === 'em_preparo' ? '👩‍🍳 Pedido em preparo!' : '✅ Pedido entregue!');
  loadPedidos();
}

// ─── SSE — notificações em tempo real ────
function connectSSE() {
  const es = new EventSource(`${API}/eventos`);
  es.onmessage = (e) => {
    const data = JSON.parse(e.data);
    if (data.tipo === 'novo_pedido') {
      showToast('🔔 Novo pedido recebido!');
      playAlert();
      loadPedidos();
      const badge = document.getElementById('badge-novos');
      badge.style.display = 'inline';
      badge.textContent = (parseInt(badge.textContent) || 0) + 1;
    }
  };
  es.onerror = () => setTimeout(connectSSE, 5000);
}

function playAlert() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [440, 550, 660].forEach((freq, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.frequency.value = freq;
      o.type = 'sine';
      g.gain.setValueAtTime(0.3, ctx.currentTime + i * 0.18);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.18 + 0.3);
      o.start(ctx.currentTime + i * 0.18);
      o.stop(ctx.currentTime + i * 0.18 + 0.3);
    });
  } catch {}
}

// ─── TOAST ───────────────────────────────
function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

// ─── INIT ─────────────────────────────────
loadProdutos();
connectSSE();
