'use client';

import { useState, CSSProperties } from 'react';

/* ——— Data ——— */
const platforms = [
  { id: 'twitter', name: 'Twitter / X', icon: '𝕏' },
  { id: 'instagram', name: 'Instagram', icon: '📷' },
  { id: 'linkedin', name: 'LinkedIn', icon: '💼' },
  { id: 'facebook', name: 'Facebook', icon: '👥' },
];

const sectors = [
  'E-ticaret', 'Teknoloji', 'Fintech', 'Sağlık', 'Eğitim',
  'Gıda & Restoran', 'Moda & Tekstil', 'Otomotiv', 'Gayrimenkul',
  'Spor', 'Medya & Eğlence', 'Turizm & Seyahat',
  'Kozmetik & Güzellik', 'Lojistik', 'Enerji', 'Diğer',
];

/* ——— Inline styles ——— */
const s = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(180deg, #eef2f7 0%, #f5f7fa 50%, #ffffff 100%)',
    display: 'flex',
    justifyContent: 'center',
    padding: '0 16px',
  } as CSSProperties,

  container: {
    width: '100%',
    maxWidth: 680,
    paddingTop: 40,
    paddingBottom: 40,
  } as CSSProperties,

  /* Navbar */
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 32,
    padding: '0 4px',
  } as CSSProperties,

  logo: {
    fontSize: 26,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    color: '#1a1a2e',
  } as CSSProperties,

  logoAccent: {
    color: '#3b82f6',
  } as CSSProperties,

  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '4px 12px',
    borderRadius: 20,
    background: '#eff6ff',
    border: '1px solid #bfdbfe',
    fontSize: 10,
    fontWeight: 700,
    color: '#2563eb',
    letterSpacing: '0.06em',
    textTransform: 'uppercase' as const,
  } as CSSProperties,

  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: '#3b82f6',
  } as CSSProperties,

  /* Card */
  card: {
    background: '#ffffff',
    borderRadius: 20,
    border: '1px solid #e5e7eb',
    boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.06), 0 16px 48px rgba(0,0,0,0.04)',
    padding: 32,
    marginBottom: 20,
  } as CSSProperties,

  /* Labels */
  label: {
    fontSize: 13,
    fontWeight: 600,
    color: '#374151',
    marginBottom: 8,
    display: 'block',
  } as CSSProperties,

  /* Input */
  input: {
    width: '100%',
    padding: '11px 14px',
    fontSize: 14,
    color: '#1a1a2e',
    background: '#f9fafb',
    border: '1.5px solid #e5e7eb',
    borderRadius: 10,
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    fontFamily: 'inherit',
  } as CSSProperties,

  inputFocus: {
    borderColor: '#3b82f6',
    boxShadow: '0 0 0 3px rgba(59,130,246,0.1)',
  } as CSSProperties,

  /* Select */
  select: {
    width: '100%',
    padding: '11px 14px',
    fontSize: 14,
    color: '#1a1a2e',
    background: '#f9fafb',
    border: '1.5px solid #e5e7eb',
    borderRadius: 10,
    outline: 'none',
    appearance: 'none' as const,
    WebkitAppearance: 'none' as const,
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 12px center',
    paddingRight: 36,
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  } as CSSProperties,

  /* Row */
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 12,
    marginBottom: 24,
  } as CSSProperties,

  /* Platform grid */
  platGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 10,
    marginBottom: 24,
  } as CSSProperties,

  platBtn: (active: boolean): CSSProperties => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    padding: '16px 8px',
    borderRadius: 12,
    border: active ? '2px solid #3b82f6' : '1.5px solid #e5e7eb',
    background: active ? '#eff6ff' : '#f9fafb',
    cursor: 'pointer',
    transition: 'all 0.2s',
    color: active ? '#1d4ed8' : '#6b7280',
  }),

  platIcon: {
    fontSize: 22,
    lineHeight: 1,
  } as CSSProperties,

  platName: {
    fontSize: 11,
    fontWeight: 600,
  } as CSSProperties,

  /* Textarea */
  textarea: {
    width: '100%',
    padding: '11px 14px',
    fontSize: 14,
    color: '#1a1a2e',
    background: '#f9fafb',
    border: '1.5px solid #e5e7eb',
    borderRadius: 10,
    outline: 'none',
    resize: 'vertical' as const,
    minHeight: 90,
    lineHeight: 1.6,
    fontFamily: 'inherit',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  } as CSSProperties,

  /* Section gap */
  section: {
    marginBottom: 24,
  } as CSSProperties,

  /* Button */
  btn: (disabled: boolean): CSSProperties => ({
    width: '100%',
    padding: '14px 24px',
    borderRadius: 12,
    border: 'none',
    background: disabled ? '#93c5fd' : 'linear-gradient(135deg, #3b82f6, #2563eb)',
    color: '#fff',
    fontSize: 15,
    fontWeight: 700,
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s',
    opacity: disabled ? 0.6 : 1,
    fontFamily: 'inherit',
  }),

  /* Result */
  resultImg: {
    width: '100%',
    aspectRatio: '16/10',
    objectFit: 'cover' as const,
    borderRadius: '20px 20px 0 0',
  } as CSSProperties,

  resultText: {
    padding: '24px 32px',
  } as CSSProperties,

  resultLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
    fontSize: 11,
    fontWeight: 700,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.08em',
    color: '#16a34a',
  } as CSSProperties,

  resultDot: {
    width: 7,
    height: 7,
    borderRadius: '50%',
    background: '#22c55e',
    boxShadow: '0 0 6px rgba(34,197,94,0.4)',
  } as CSSProperties,

  resultBody: {
    fontSize: 15,
    lineHeight: 1.8,
    color: '#374151',
    whiteSpace: 'pre-wrap' as const,
  } as CSSProperties,

  divider: {
    height: 1,
    background: '#f3f4f6',
    margin: '16px 0',
    border: 'none',
  } as CSSProperties,

  smallBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 5,
    padding: '7px 14px',
    borderRadius: 8,
    border: '1px solid #e5e7eb',
    background: '#f9fafb',
    color: '#6b7280',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.15s',
    fontFamily: 'inherit',
  } as CSSProperties,

  footer: {
    textAlign: 'center' as const,
    padding: '20px 0',
    fontSize: 11,
    color: '#d1d5db',
  } as CSSProperties,
};

/* ——— Component ——— */
export default function Home() {
  const [brand, setBrand] = useState('');
  const [sector, setSector] = useState('');
  const [customSector, setCustomSector] = useState('');
  const [platform, setPlatform] = useState('twitter');
  const [topic, setTopic] = useState('');
  const [referenceContent, setReferenceContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ text: string; imageUrl: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const effectiveSector = sector === 'Diğer' ? customSector : sector;

  const handleGenerate = async () => {
    if (!brand) return alert('Lütfen bir şirket adı girin!');
    if (!topic) return alert('Lütfen bir konu girin!');
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brand, sector: effectiveSector, platform, topic, referenceContent }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (error: any) {
      alert('Hata oluştu: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result?.text) return;
    await navigator.clipboard.writeText(result.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    if (!result?.imageUrl) return;
    try {
      const r = await fetch(result.imageUrl);
      const blob = await r.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `socialai-${brand}-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch {
      window.open(result.imageUrl, '_blank');
    }
  };

  return (
    <div style={s.page}>
      <div style={s.container}>

        {/* ——— Navbar ——— */}
        <nav style={s.nav}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={s.logo}>
              Social<span style={s.logoAccent}>AI</span>
            </span>
            <span style={s.badge}>
              <span style={s.badgeDot} />
              AI Powered
            </span>
          </div>
        </nav>

        {/* ——— Card ——— */}
        <div style={s.card}>

          {/* Company & Sector */}
          <div style={s.row}>
            <div>
              <label style={s.label}>Şirket Adı</label>
              <input
                style={s.input}
                placeholder="örn: Nike, Migros"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                onFocus={(e) => { e.target.style.borderColor = '#3b82f6'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <div>
              <label style={s.label}>Sektör</label>
              <select
                style={s.select}
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                onFocus={(e) => { e.target.style.borderColor = '#3b82f6'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
              >
                <option value="" disabled>Sektör seçin</option>
                {sectors.map((sec) => (
                  <option key={sec} value={sec}>{sec}</option>
                ))}
              </select>
            </div>
          </div>

          {sector === 'Diğer' && (
            <div style={{ marginBottom: 24 }}>
              <input
                style={s.input}
                placeholder="Sektörünüzü yazın..."
                value={customSector}
                onChange={(e) => setCustomSector(e.target.value)}
              />
            </div>
          )}

          {/* Platform */}
          <div style={s.section}>
            <label style={s.label}>Platform</label>
            <div style={s.platGrid}>
              {platforms.map((p) => (
                <button
                  key={p.id}
                  style={s.platBtn(platform === p.id)}
                  onClick={() => setPlatform(p.id)}
                  onMouseEnter={(e) => {
                    if (platform !== p.id) {
                      (e.currentTarget as HTMLElement).style.borderColor = '#d1d5db';
                      (e.currentTarget as HTMLElement).style.background = '#f3f4f6';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (platform !== p.id) {
                      (e.currentTarget as HTMLElement).style.borderColor = '#e5e7eb';
                      (e.currentTarget as HTMLElement).style.background = '#f9fafb';
                    }
                  }}
                >
                  <span style={s.platIcon}>{p.icon}</span>
                  <span style={s.platName}>{p.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Reference */}
          <div style={s.section}>
            <label style={s.label}>
              Referans İçerikler{' '}
              <span style={{ color: '#9ca3af', fontWeight: 400, fontSize: 12 }}>(opsiyonel)</span>
            </label>
            <textarea
              style={s.textarea}
              placeholder={"Eski postları veya profil linklerini yapıştırın...\nAI markanızın dilini öğrenir."}
              value={referenceContent}
              onChange={(e) => setReferenceContent(e.target.value)}
              onFocus={(e) => { e.target.style.borderColor = '#3b82f6'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            />
          </div>

          {/* Topic */}
          <div style={{ marginBottom: 28 }}>
            <label style={s.label}>Konu</label>
            <input
              style={s.input}
              placeholder="Ne hakkında içerik üretilsin?"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              onFocus={(e) => { e.target.style.borderColor = '#3b82f6'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)'; }}
              onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            />
          </div>

          {/* Generate */}
          <button
            style={s.btn(loading || !brand || !topic)}
            onClick={handleGenerate}
            disabled={loading || !brand || !topic}
            onMouseEnter={(e) => {
              if (!loading && brand && topic) {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 20px rgba(59,130,246,0.3)';
              }
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = 'none';
              (e.currentTarget as HTMLElement).style.boxShadow = 'none';
            }}
          >
            {loading ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <span style={{
                  display: 'inline-block', width: 17, height: 17,
                  border: '2.5px solid rgba(255,255,255,0.3)',
                  borderTopColor: '#fff', borderRadius: '50%',
                  animation: 'spin 0.55s linear infinite',
                }} />
                Üretiliyor...
              </span>
            ) : (
              'İçerik Üret →'
            )}
          </button>
        </div>

        {/* ——— Loading ——— */}
        {loading && (
          <div style={{ ...s.card, textAlign: 'center', padding: 32 }}>
            <div style={{ fontSize: 30, marginBottom: 8, animation: 'pulse 1.8s ease-in-out infinite' }}>✨</div>
            <p style={{ fontSize: 14, color: '#6b7280', fontWeight: 500 }}>AI markanızı analiz ediyor...</p>
            <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 4 }}>Bu 15-30 saniye sürebilir</p>
          </div>
        )}

        {/* ——— Result ——— */}
        {result && (
          <div style={{ ...s.card, padding: 0, overflow: 'hidden', animation: 'fadeIn 0.4s ease-out' }}>
            {result.imageUrl && (
              <div style={{ position: 'relative' }}>
                <img src={result.imageUrl} alt="AI görseli" style={s.resultImg} />
                <button
                  style={{ ...s.smallBtn, position: 'absolute', bottom: 12, right: 12, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)' }}
                  onClick={handleDownload}
                >
                  📥 İndir
                </button>
              </div>
            )}
            <div style={s.resultText}>
              <div style={s.resultLabel}>
                <span style={s.resultDot} />
                Oluşturulan Metin
              </div>
              <p style={s.resultBody}>{result.text}</p>
              <hr style={s.divider} />
              <button style={s.smallBtn} onClick={handleCopy}>
                {copied ? '✅ Kopyalandı!' : '📋 Metni Kopyala'}
              </button>
            </div>
          </div>
        )}

        {/* ——— Footer ——— */}
        <footer style={s.footer}>
          Powered by GPT-4 Turbo & DALL·E 3 — SocialAI © 2026
        </footer>

      </div>
    </div>
  );
}
