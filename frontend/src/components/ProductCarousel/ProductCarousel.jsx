import { useState, useRef, useCallback } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Parallax } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { useCart } from '../../context/CartContext';
import { fatias } from '../../data/products';
import './ProductCarousel.css';

export default function ProductCarousel() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const { dispatch, count } = useCart();
  const swiperRef = useRef(null);

  const active = fatias[activeIdx];

  const onSlideChange = useCallback((swiper) => {
    setActiveIdx(swiper.realIndex);
    setAnimKey(k => k + 1);
  }, []);

  const handleAdd = () => {
    dispatch({ type: 'ADD_FATIA', item: active });
    if (navigator.vibrate) navigator.vibrate(30);
  };

  return (
    <section className="hero-section">

      {/* ── Background morphing ── */}
      <div
        className="hero-bg"
        style={{
          background: `
            radial-gradient(ellipse 80% 70% at 50% 30%,
              ${active.themeLight}CC 0%,
              ${active.themeColor}99 50%,
              #0D0D0D 100%)
          `,
        }}
      />

      {/* ── Swiper ── */}
      <Swiper
        modules={[Pagination, Parallax]}
        parallax
        slidesPerView={1.22}
        centeredSlides
        spaceBetween={18}
        speed={520}
        pagination={{ clickable: true, el: '.hero-dots' }}
        onSwiper={(s) => (swiperRef.current = s)}
        onSlideChange={onSlideChange}
        className="hero-swiper"
      >
        {fatias.map((produto) => (
          <SwiperSlide key={produto.id} className="hero-slide">
            <div className="hero-card">
              {produto.tag && (
                <span className="hero-tag">{produto.tag}</span>
              )}
              {/* Parallax image — moves slightly slower than the card */}
              <div
                className="hero-img-wrap"
                data-swiper-parallax="-12%"
              >
                <img
                  src={produto.imagem}
                  alt={produto.nome}
                  className="hero-img"
                  loading="eager"
                />
                {!produto.disponivel && (
                  <div className="hero-sold-out">Esgotado</div>
                )}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ── Product info — animates on slide change ── */}
      <div className="hero-info" key={animKey}>
        <div className="hero-name-row">
          <h2 className="hero-name">{active.nome}</h2>
          <span className="hero-price">
            R$ {active.preco.toFixed(2).replace('.', ',')}
          </span>
        </div>
        <p className="hero-desc">{active.descricao}</p>
      </div>

      {/* ── Dots ── */}
      <div className="hero-dots" />

      {/* ── Add button ── */}
      <div className="hero-actions">
        <button
          className="hero-add-btn"
          onClick={handleAdd}
          disabled={!active.disponivel}
          style={{ background: active.themeLight }}
        >
          <span>+ Adicionar à Sacola</span>
        </button>
      </div>

      {/* ── Mini list below carousel ── */}
      <div className="mini-list-wrap">
        <p className="mini-list-label">Todas as Fatias</p>
        <div className="mini-list">
          {fatias.map((p, i) => (
            <button
              key={p.id}
              className={`mini-item ${i === activeIdx ? 'mini-item-active' : ''}`}
              onClick={() => swiperRef.current?.slideTo(i)}
              style={i === activeIdx ? { borderColor: active.themeLight } : {}}
            >
              <div
                className="mini-img-wrap"
                style={{ background: p.themeColor }}
              >
                <img src={p.imagem} alt={p.nome} className="mini-img" />
              </div>
              <span className="mini-name">{p.nome.split(' ')[0]}</span>
              <span className="mini-price">
                R$ {p.preco.toFixed(0)}
              </span>
            </button>
          ))}
        </div>
      </div>

    </section>
  );
}
