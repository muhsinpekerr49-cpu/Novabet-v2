
import { useEffect, useState } from 'react';
import {
  Trophy, Activity, Radio, Gamepad2, User, Search, Menu, X,
  Globe, RefreshCw, Clock, AlertCircle
} from 'lucide-react';

const API_URL = 'https://ijmeonmzbxpenrxlttrq.supabase.co/functions/v1/sports-data';

const sports = ['Futbol', 'Basketbol', 'Voleybol', 'At Yarışı', 'Formula 1'];

const sections = [
  { id: 'sports', label: 'Spor', icon: Trophy },
  { id: 'live', label: 'Canlı', icon: Radio },
  { id: 'slots', label: 'Slot', icon: Gamepad2 },
  { id: 'casino', label: 'Casino', icon: Gamepad2 },
  { id: 'livecasino', label: 'Canlı Casino', icon: Activity }
];

type Match = {
  fixture?: {
    id: number;
    date: string;
    status?: {
      long?: string;
      short?: string;
      elapsed?: number | null;
    };
  };
  league?: {
    name?: string;
    country?: string;
    logo?: string;
  };
  teams?: {
    home?: { name?: string; logo?: string };
    away?: { name?: string; logo?: string };
  };
  goals?: {
    home?: number | null;
    away?: number | null;
  };
};

export default function App() {
  const [active, setActive] = useState('sports');
  const [selectedSport, setSelectedSport] = useState('Futbol');
  const [menuOpen, setMenuOpen] = useState(false);
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [updated, setUpdated] = useState('');

  async function loadMatches() {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Bağlantı hatası: ${response.status}`);
      }

      const data = await response.json();

      if (data.errors && Object.keys(data.errors).length > 0) {
        throw new Error('API veri sağlayıcısı hata döndürdü.');
      }

      if (!Array.isArray(data.response)) {
        throw new Error('Maç verisi bulunamadı.');
      }

      setMatches(data.response);
      setUpdated(new Date().toLocaleTimeString('tr-TR'));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Maçlar yüklenemedi.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (selectedSport !== 'Futbol') return;

    loadMatches();

    const timer = window.setInterval(loadMatches, 60000);
    return () => window.clearInterval(timer);
  }, [selectedSport]);

  const liveStatuses = ['1H', '2H', 'HT', 'ET', 'P', 'LIVE', 'BT'];

  const liveMatches = matches.filter(match =>
    liveStatuses.includes(match.fixture?.status?.short || '')
  );

  const shownMatches = active === 'live' ? liveMatches : matches;

  const formatTime = (date?: string) => {
    if (!date) return '--:--';
    return new Date(date).toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Europe/Madrid'
    });
  };

  return (
    <div className="nova-app">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #080d18; }
        .nova-app { min-height: 100vh; background: #080d18; color: #f8fafc; font-family: Arial, sans-serif; }
        .topbar { background: #0c1424; border-bottom: 1px solid #253247; position: sticky; top: 0; z-index: 10; }
        .top-inner { max-width: 1200px; margin: auto; padding: 15px 20px; display: flex; justify-content: space-between; align-items: center; gap: 15px; }
        .brand { font-size: 25px; font-weight: 900; white-space: nowrap; }
        .brand span { color: #22d3ee; }
        .nav { display: flex; gap: 8px; flex-wrap: wrap; }
        button { cursor: pointer; }
        .nav button, .mobile-menu button { border: 0; color: #cbd5e1; background: transparent; padding: 10px 12px; border-radius: 9px; font-weight: 600; }
        .nav button.active, .nav button:hover, .mobile-menu button:hover { color: #22d3ee; background: #17283e; }
        .icon-button { background: transparent; border: 0; color: white; padding: 8px; }
        .mobile-menu { display: none; padding: 8px 15px; border-top: 1px solid #253247; }
        .mobile-menu button { display: block; width: 100%; text-align: left; }
        .content { max-width: 1200px; margin: auto; padding: 25px 20px; }
        .hero { border: 1px solid #164e63; border-radius: 16px; padding: 25px; background: linear-gradient(110deg,#102b43,#111827); margin-bottom: 25px; }
        .eyebrow { color: #22d3ee; font-size: 12px; letter-spacing: 3px; font-weight: bold; }
        .hero h1 { font-size: 32px; margin: 10px 0; }
        .muted { color: #94a3b8; }
        .notice { display: inline-block; margin-top: 12px; padding: 8px 12px; border-radius: 30px; background: #064e3b55; color: #6ee7b7; font-size: 12px; border: 1px solid #047857; }
        .section-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin: 20px 0; }
        .section-head h2 { font-size: 21px; margin: 0; }
        .refresh { border: 1px solid #334155; background: #172235; color: white; border-radius: 9px; padding: 10px 14px; }
        .refresh:disabled { opacity: .5; }
        .sports-tabs { display: flex; gap: 9px; overflow-x: auto; padding-bottom: 12px; }
        .sports-tabs button { white-space: nowrap; border: 1px solid #334155; background: #111c2d; color: #cbd5e1; border-radius: 9px; padding: 11px 16px; }
        .sports-tabs button.selected { background: #164e63; color: #67e8f9; border-color: #0891b2; }
        .match-card { background: #111c2d; border: 1px solid #26364b; border-radius: 13px; padding: 17px; margin-bottom: 12px; }
        .league { display: flex; align-items: center; gap: 8px; color: #94a3b8; font-size: 12px; margin-bottom: 15px; }
        .league img { width: 20px; height: 20px; object-fit: contain; }
        .teams { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 12px; }
        .team { display: flex; align-items: center; gap: 10px; min-width: 0; font-weight: 600; }
        .team.away { justify-content: flex-end; text-align: right; }
        .team img { width: 30px; height: 30px; object-fit: contain; }
        .team-name { overflow-wrap: anywhere; }
        .score { font-size: 22px; font-weight: 900; white-space: nowrap; }
        .match-meta { display: flex; justify-content: space-between; gap: 10px; margin-top: 15px; color: #94a3b8; font-size: 12px; }
        .live-tag { color: #f87171; font-weight: bold; }
        .message { border: 1px solid #334155; background: #111c2d; border-radius: 12px; padding: 20px; color: #cbd5e1; margin: 15px 0; }
        .empty { text-align: center; padding: 35px 15px; color: #94a3b8; }
        footer { border-top: 1px solid #253247; margin-top: 45px; padding: 25px 20px; text-align: center; color: #94a3b8; font-size: 13px; }
        footer .brand { margin-bottom: 10px; }
        .mobile-only { display: none; }
        @media(max-width: 760px) {
          .nav { display: none; }
          .mobile-only { display: inline-flex; }
          .mobile-menu { display: block; }
          .content { padding: 18px 13px; }
          .hero { padding: 20px; }
          .hero h1 { font-size: 27px; }
          .team { font-size: 13px; gap: 6px; }
          .team img { width: 23px; height: 23px; }
          .score { font-size: 19px; }
        }
      `}</style>

      <header className="topbar">
        <div className="top-inner">
          <div className="brand">NOVA <span>BET</span></div>

          <nav className="nav">
            {sections.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  className={active === item.id ? 'active' : ''}
                  onClick={() => setActive(item.id)}
                >
                  <Icon size={16} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button className="icon-button mobile-only" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>

          <div className="muted">
            <User size={20} />
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-menu">
            {sections.map(item => (
              <button key={item.id} onClick={() => {
                setActive(item.id);
                setMenuOpen(false);
              }}>
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="content">
        <section className="hero">
          <div className="eyebrow">SPORTS & ENTERTAINMENT</div>
          <h1>NOVA BET</h1>
          <p className="muted">Canlı spor verileri ve maç merkezi</p>
          <div className="notice">
            Bilgilendirme ve eğlence modu · Gerçek para işlemleri kapalı
          </div>
        </section>

        {(active === 'sports' || active === 'live') && (
          <>
            <div className="section-head">
              <h2>{active === 'live' ? 'Canlı Maçlar' : 'Spor Merkezi'}</h2>
              {selectedSport === 'Futbol' && (
                <button className="refresh" onClick={loadMatches} disabled={loading}>
                  <RefreshCw size={14} style={{ verticalAlign: 'middle' }} />
                  {' '}Yenile
                </button>
              )}
            </div>

            <div className="sports-tabs">
              {sports.map(sport => (
                <button
                  key={sport}
                  className={selectedSport === sport ? 'selected' : ''}
                  onClick={() => setSelectedSport(sport)}
                >
                  {sport}
                </button>
              ))}
            </div>

            {selectedSport === 'Futbol' ? (
              <>
                <div className="match-meta">
                  <span>{active === 'live' ? 'Canlı karşılaşmalar' : 'API-Sports gerçek maç verileri'}</span>
                  <span>{updated ? `Son güncelleme: ${updated}` : ''}</span>
                </div>

                {loading && matches.length === 0 && (
                  <div className="message">Maçlar yükleniyor...</div>
                )}

                {error && (
                  <div className="message">
                    <AlertCircle size={17} style={{ verticalAlign: 'middle' }} />
                    {' '}{error}
                  </div>
                )}

                {!loading && !error && shownMatches.length === 0 && (
                  <div className="empty">
                    Bu bölümde şu anda gösterilecek maç bulunmuyor.
                  </div>
                )}

                {shownMatches.map(match => {
                  const status = match.fixture?.status;
                  const isLive = liveStatuses.includes(status?.short || '');

                  return (
                    <article className="match-card" key={match.fixture?.id}>
                      <div className="league">
                        {match.league?.logo && <img src={match.league.logo} alt="" />}
                        <span>{match.league?.country} · {match.league?.name}</span>
                      </div>

                      <div className="teams">
                        <div className="team">
                          {match.teams?.home?.logo && <img src={match.teams.home.logo} alt="" />}
                          <span className="team-name">{match.teams?.home?.name || 'Ev sahibi'}</span>
                        </div>

                        <div className="score">
                          {match.goals?.home ?? 0} - {match.goals?.away ?? 0}
                        </div>

                        <div className="team away">
                          <span className="team-name">{match.teams?.away?.name || 'Deplasman'}</span>
                          {match.teams?.away?.logo && <img src={match.teams.away.logo} alt="" />}
                        </div>
                      </div>

                      <div className="match-meta">
                        <span>
                          {isLive
                            ? <span className="live-tag">● CANLI · {status?.elapsed ?? ''}'</span>
                            : <><Clock size={12} style={{ verticalAlign: 'middle' }} /> {formatTime(match.fixture?.date)}</>
                          }
                        </span>
                        <span>{status?.long || 'Program'}</span>
                      </div>
                    </article>
                  );
                })}
              </>
            ) : (
              <div className="message">
                <h3>{selectedSport}</h3>
                Bu sporun gerçek veri bağlantısı henüz kurulmadı. Veri geldiğinde burada gösterilecek.
              </div>
            )}
          </>
        )}

        {active === 'slots' && (
          <div className="message">
            <h2>Slot Oyunları</h2>
            <p>Oyun kataloğu alanı. Gerçek para ve ödeme işlemleri kapalıdır.</p>
          </div>
        )}

        {active === 'casino' && (
          <div className="message">
            <h2>Casino</h2>
            <p>Casino içerik alanı henüz hazırlanıyor.</p>
          </div>
        )}

        {active === 'livecasino' && (
          <div className="message">
            <h2>Canlı Casino</h2>
            <p>Canlı casino içerik alanı henüz hazırlanıyor.</p>
          </div>
        )}
      </main>

      <footer>
        <div className="brand">NOVA <span>BET</span></div>
        <p>© 2026 NOVA BET · Bilgilendirme ve eğlence platformu</p>
        <p><Globe size={14} style={{ verticalAlign: 'middle' }} /> Türkçe / Español</p>
      </footer>
    </div>
  );
}
