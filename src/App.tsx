
import { useState } from 'react';
import {
  Trophy, Activity, Radio, Gamepad2, Headphones,
  User, Search, Menu, X, Globe, ChevronRight
} from 'lucide-react';

const sports = [
  'Futbol',
  'Basketbol',
  'Voleybol',
  'At Yarışı',
  'Formula 1'
];

const sections = [
  { id: 'sports', label: 'Spor', icon: Trophy },
  { id: 'live', label: 'Canlı', icon: Radio },
  { id: 'slots', label: 'Slot', icon: Gamepad2 },
  { id: 'casino', label: 'Casino', icon: Gamepad2 },
  { id: 'livecasino', label: 'Canlı Casino', icon: Activity }
];

export default function App() {
  const [active, setActive] = useState('sports');
  const [selectedSport, setSelectedSport] = useState('Futbol');
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">
      <header className="header">
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div className="logo">NOVA <span>BET</span></div>
        <div className="header-actions">
          <button className="icon-button"><Search /></button>
          <button className="login-button"><User size={17} /> Giriş</button>
        </div>
      </header>

      <nav className="navigation">
        {sections.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={active === item.id ? 'nav-item active' : 'nav-item'}
              onClick={() => setActive(item.id)}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {menuOpen && (
        <aside className="side-menu">
          <h3>NOVA BET</h3>
          <button onClick={() => setActive('sports')}>Sporlar</button>
          <button onClick={() => setActive('live')}>Canlı karşılaşmalar</button>
          <button onClick={() => setActive('slots')}>Slot oyunları</button>
          <button onClick={() => setActive('casino')}>Casino</button>
          <button onClick={() => setActive('livecasino')}>Canlı casino</button>
          <button>Hesabım</button>
          <button>Destek merkezi</button>
        </aside>
      )}

      <main className="main">
        <section className="welcome">
          <div>
            <div className="eyebrow">NOVA BET PLATFORM</div>
            <h1>Sporun ve eğlencenin<br /><span>yeni merkezi.</span></h1>
            <p>Canlı skorlar, karşılaşmalar ve oyun dünyası.</p>
          </div>
          <div className="welcome-icon"><Trophy size={58} /></div>
        </section>

        {active === 'sports' || active === 'live' ? (
          <>
            <div className="section-heading">
              <div>
                <span className="eyebrow">{active === 'live' ? 'GERÇEK ZAMANLI' : 'SPOR MERKEZİ'}</span>
                <h2>{active === 'live' ? 'Canlı karşılaşmalar' : 'Spor dalları'}</h2>
              </div>
              <span className="status"><i /> VERİ BEKLENİYOR</span>
            </div>

            <div className="sports-list">
              {sports.map(sport => (
                <button
                  key={sport}
                  className={selectedSport === sport ? 'sport selected' : 'sport'}
                  onClick={() => setSelectedSport(sport)}
                >
                  <Trophy size={19} />
                  <span>{sport}</span>
                  <ChevronRight size={16} />
                </button>
              ))}
            </div>

            <section className="empty-panel">
              <div className="empty-icon"><Activity size={30} /></div>
              <h3>{selectedSport}</h3>
              <p>Gerçek karşılaşma verileri henüz bağlanmadı.</p>
              <span>Veri sağlayıcısı bağlantısı bekleniyor</span>
            </section>
          </>
        ) : (
          <section className="empty-panel">
            <div className="empty-icon"><Gamepad2 size={30} /></div>
            <h2>{sections.find(s => s.id === active)?.label}</h2>
            <p>Bu bölümün gerçek sağlayıcı entegrasyonu hazırlanıyor.</p>
            <span>Henüz oyun veya sahte içerik gösterilmiyor.</span>
          </section>
        )}

        <section className="support-panel">
          <div className="support-icon"><Headphones size={25} /></div>
          <div>
            <h3>7/24 NOVA Destek</h3>
            <p>Yapay zekâ ve canlı destek merkezi</p>
          </div>
          <ChevronRight />
        </section>
      </main>

      <footer>
        <div className="logo">NOVA <span>BET</span></div>
        <p>© 2026 NOVA BET · Bilgilendirme ve eğlence platformu</p>
        <div className="footer-language"><Globe size={15} /> Türkçe / Español</div>
      </footer>
    </div>
  );
}
