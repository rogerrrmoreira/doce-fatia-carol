import { useState, useMemo } from 'react';
import { massas, recheios, tamanhos } from '../../data/products';
import { useCart } from '../../context/CartContext';
import './CakeConfigurator.css';

export default function CakeConfigurator() {
  const { dispatch } = useCart();
  const [massa, setMassa] = useState(massas[0].id);
  const [selectedRecheios, setSelectedRecheios] = useState([recheios[0].id]);
  const [tamanho, setTamanho] = useState(tamanhos[1].id);
  const [added, setAdded] = useState(false);

  const tamanhoObj = tamanhos.find(t => t.id === tamanho);

  const preco = useMemo(() => {
    const base = tamanhoObj?.precoBase ?? 0;
    const extra = Math.max(0, selectedRecheios.length - 1) * 20;
    return base + extra;
  }, [tamanho, selectedRecheios, tamanhoObj]);

  const toggleRecheio = (id) => {
    setSelectedRecheios(prev => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev; // mínimo 1
        return prev.filter(r => r !== id);
      }
      if (prev.length >= 2) return [prev[1], id]; // máximo 2
      return [...prev, id];
    });
  };

  const handleAdd = () => {
    const massaNome = massas.find(m => m.id === massa)?.nome;
    const recheiosNome = selectedRecheios.map(r => recheios.find(x => x.id === r)?.nome).join(' + ');
    const nome = `Bolo ${massaNome} c/ ${recheiosNome}`;
    const desc = `${tamanhoObj?.nome} (${tamanhoObj?.fatias})`;

    dispatch({
      type: 'ADD_BOLO',
      item: { nome, descricao: desc, preco, tipo: 'bolo' },
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section className="config-section">
      <div className="config-header">
        <h2 className="config-title">Monte seu Bolo</h2>
        <p className="config-sub">Encomenda com até 3 dias de antecedência</p>
      </div>

      <div className="config-card">
        {/* Tamanho */}
        <div className="config-group">
          <label className="config-label">Tamanho</label>
          <div className="size-grid">
            {tamanhos.map(t => (
              <button
                key={t.id}
                className={`size-btn ${tamanho === t.id ? 'active' : ''}`}
                onClick={() => setTamanho(t.id)}
              >
                <span className="size-name">{t.nome}</span>
                <span className="size-fatias">{t.fatias}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Massa */}
        <div className="config-group">
          <label className="config-label">Massa</label>
          <div className="chips">
            {massas.map(m => (
              <button
                key={m.id}
                className={`chip ${massa === m.id ? 'active' : ''}`}
                onClick={() => setMassa(m.id)}
              >
                {m.nome}
              </button>
            ))}
          </div>
        </div>

        {/* Recheio */}
        <div className="config-group">
          <label className="config-label">
            Recheio <span className="config-hint">(até 2 opções · +R$20 pelo 2º)</span>
          </label>
          <div className="chips">
            {recheios.map(r => {
              const sel = selectedRecheios.includes(r.id);
              return (
                <button
                  key={r.id}
                  className={`chip ${sel ? 'active' : ''}`}
                  onClick={() => toggleRecheio(r.id)}
                >
                  {r.nome}
                  {sel && selectedRecheios.indexOf(r.id) > 0 && (
                    <span className="chip-extra"> +R$20</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Preço + CTA */}
        <div className="config-footer">
          <div className="config-price-wrap">
            <span className="config-price-label">Total estimado</span>
            <span className="config-price">
              R$ {preco.toFixed(2).replace('.', ',')}
            </span>
          </div>
          <button
            className={`config-add-btn ${added ? 'added' : ''}`}
            onClick={handleAdd}
          >
            {added ? '✓ Adicionado!' : 'Adicionar ao Pedido'}
          </button>
        </div>
      </div>
    </section>
  );
}
