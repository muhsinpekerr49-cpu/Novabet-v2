import { useState } from 'react';
import {
  Trophy, Activity, Radio, Gamepad2, Headphones,
  User, Menu, Search, Globe, ChevronRight
} from 'lucide-react';

const sports = [
  { name: 'Futbol', icon: '⚽' },
  { name: 'Basketbol', icon: '🏀' },
  { name: 'Voleybol', icon: '🏐' },
  { name: 'At Yarışı', icon: '🏇' },
  { name: 'Formula 1', icon: '🏎️' }
];

export default function App() {
  const [section, setSection] = useState('Spor');
  const [sport, setSport] = useState('Futbol');

  const nav = [
    { name: 'Spor', icon: Trophy },
    { name: 'Canlı', icon: Radio },
    { name: 'Slot', icon: Gamepad2 },
    { name: 'Casino', icon: Activity },
    { name: 'Canlı Casino', icon: Globe }
  ];

  return (
    <main className="app">
      <header className="topbar">
        <div className="brand"><span>N</span> NOVA BET</div>
        <div className="header-actions">
          <button aria-label="Ara"><Search /></button>
          <button aria-label="Hesap"><User /></button>
          <button aria-label="Menü"><Menu /></button>
        </div>
      </header>

      <nav className="navigation">
        {nav.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              className={section === item.name ? 'active' : ''}
              onClick={() => setSection(item.name)}
            >
              <Icon size={18} />
              {item.name}
            </button>
          );
        })}
      </nav>

      <section className="hero">
        <div>
          <span className="eyebrow">NOVA BET PLATFORM</span>
          <h1>Oyunun merkezine<br />hoş geldin.</h1>
          <p>Canlı spor, skorlar ve oyun dünyası.</p>
        </div>
        <Trophy className="hero-icon" />
      </section>

      {section === 'Spor' || section === 'Canlı' ? (
        <>
          <div className="section-title">
            <div>
              <span className="eyebrow">SPOR MERKEZİ</span>
              <h2>{section === 'Canlı' ? 'Canlı karşılaşmalar' : 'Spor dalları'}</h2>
            </div>
            <Activity />
          </div>

          <div className="sports">
            {sports.map(item => (
              <button
                key={item.name}
                onClick={() => setSport(item.name)}
                className={sport === item.name ? 'sport selected' : 'sport'}
              >
                <span>{item.icon}</span>
                {item.name}
              </button>
            ))}
          </div>

          <div className="section-title">
            <h2>{sport} karşılaşmaları</h2>
            <span className="status">GERÇEK VERİ BEKLENİYOR</span>
          </div>

          <div className="empty">
            <Radio size={30} />
            <h3>Henüz karşılaşma verisi yok</h3>
            <p>Gerçek sağlayıcı bağlantısı yapıldığında maçlar ve canlı skorlar burada gösterilecek.</p>
          </div>
        </>
      ) : (
        <div className="empty game-empty">
          <Gamepad2 size={35} />
          <h2>{section}</h2>
          <p>Gerçek oyun sağlayıcısı bağlantısı henüz yapılmadı. Sahte oyun veya sonuç gösterilmiyor.</p>
        </div>
      )}

      <section className="support">
        <Headphones size={24} />
        <div>
          <strong>7/24 NOVA DESTEK</strong>
          <p>Yapay zekâ ve canlı müşteri desteği</p>
        </div>
        <ChevronRight />
      </section>

      <footer>NOVA BET © 2026 · Sanal kullanım · Gerçek para işlemleri kapalıdır.</footer>
    </main>
  );
}
