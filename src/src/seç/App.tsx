
import { useState } from 'react';
import {
  Menu, Search, User, Headphones, Trophy,
  Radio, Gamepad2, ChevronRight, X
} from 'lucide-react';

const sports = ['Futbol', 'Basketbol', 'Voleybol', 'At Yarışı', 'Formula 1'];

export default function App() {
  const [section, setSection] = useState('Spor');
  const [menuOpen, setMenuOpen] = useState(false);

  const sections = [
    { name: 'Spor', icon: Trophy },
    { name: 'Canlı', icon: Radio },
    { name: 'Slot', icon: Gamepad2 },
    { name: 'Casino', icon: Gamepad2 },
    { name: 'Canlı Casino', icon: Radio },
  ];

  return (
    <div className="app">
      <header className="header">
        <button className="icon-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div className="logo">NOVA <span>BET</span></div>
        <div className="header-actions">
          <button className="icon-btn"><Search /></button>
          <button className="login-btn"><User size={17} /> Giriş</button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu">
          {sections.map(item => (
            <button key={item.name} onClick={() => {
              setSection(item.name);
              setMenuOpen(false);
            }}>{item.name}</button>
          ))}
        </div>
      )}

      <nav className="navigation">
        {sections.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              className={section === item.name ? 'nav-item active' : 'nav-item'}
              onClick={() => setSection(item.name)}
            >
              <Icon size={18} /> {item.name}
            </button>
          );
        })}
      </nav>

      <main className="main">
        <section className="welcome">
          <div>
            <div className="eyebrow">NOVA BET PLATFORM</div>
            <h1>Oyunun <span>merkezindesin.</span></h1>
            <p>Spor, canlı karşılaşmalar ve oyun dünyası tek yerde.</p>
          </div>
          <div className="welcome-icon"><Trophy size={54} /></div>
        </section>

        <section className="content-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">KEŞFET</span>
              <h2>{section}</h2>
            </div>
            <span className="status">VERİ BEKLENİYOR</span>
          </div>

          {section === 'Spor' || section === 'Canlı' ? (
            <div className="sport-grid">
              {sports.map((sport, index) => (
                <button className="sport-card" key={sport}>
                  <span className="sport-number">0{index + 1}</span>
                  <Trophy size={24} />
                  <strong>{sport}</strong>
                  <ChevronRight size={18} />
                </button>
              ))}
            </div>
          ) : (
            <div className="empty-panel">
              <Gamepad2 size={38} />
              <h3>{section}</h3>
              <p>Bu bölümün entegrasyonu hazırlanıyor.</p>
            </div>
          )}
        </section>

        <section className="content-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">NOVA DESTEK</span>
              <h2>Size nasıl yardımcı olabiliriz?</h2>
            </div>
            <Headphones size={27} />
          </div>
          <div className="support-panel">
            <div>
              <strong>7/24 müşteri desteği</strong>
              <p>Destek robotu ve müşteri hizmetleri bölümü.</p>
            </div>
            <button onClick={() => alert('Canlı destek entegrasyonu hazırlanıyor.')}>
              Destek <ChevronRight size={17} />
            </button>
          </div>
        </section>

        <footer>NOVA BET · Bilgilendirme ve sanal kullanım platformu</footer>
      </main>
    </div>
  );
}
