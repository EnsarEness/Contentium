'use client';

import { useState, useEffect, useCallback, CSSProperties } from 'react';
import { CONTRACT_ADDRESS, CONTRACT_ABI, MONAD_TESTNET } from './lib/contract';
import { BrowserProvider, Contract, formatEther, parseEther } from 'ethers';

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

/* ——— Styles ——— */
const S: Record<string, CSSProperties> = {
  page: { minHeight: '100vh', background: 'linear-gradient(180deg, #eef2f7 0%, #f5f7fa 50%, #fff 100%)', display: 'flex', justifyContent: 'center', padding: '0 16px' },
  wrap: { width: '100%', maxWidth: 680, paddingTop: 40, paddingBottom: 40 },
  nav: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28, padding: '0 4px', flexWrap: 'wrap' as const, gap: 12 },
  logo: { fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em', color: '#1a1a2e' },
  logoA: { color: '#3b82f6' },
  badge: { display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', borderRadius: 20, background: '#eff6ff', border: '1px solid #bfdbfe', fontSize: 10, fontWeight: 700, color: '#2563eb', letterSpacing: '0.06em', textTransform: 'uppercase' as const },
  card: { background: '#fff', borderRadius: 20, border: '1px solid #e5e7eb', boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.06), 0 16px 48px rgba(0,0,0,0.04)', padding: 32, marginBottom: 20 },
  label: { fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8, display: 'block' },
  input: { width: '100%', padding: '11px 14px', fontSize: 14, color: '#1a1a2e', background: '#f9fafb', border: '1.5px solid #e5e7eb', borderRadius: 10, outline: 'none', fontFamily: 'inherit', transition: 'border-color 0.2s, box-shadow 0.2s' },
  select: { width: '100%', padding: '11px 14px', fontSize: 14, color: '#1a1a2e', background: '#f9fafb', border: '1.5px solid #e5e7eb', borderRadius: 10, outline: 'none', appearance: 'none' as const, WebkitAppearance: 'none' as const, backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', paddingRight: 36, cursor: 'pointer', fontFamily: 'inherit', transition: 'border-color 0.2s' },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 },
  pGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 24 },
  ta: { width: '100%', padding: '11px 14px', fontSize: 14, color: '#1a1a2e', background: '#f9fafb', border: '1.5px solid #e5e7eb', borderRadius: 10, outline: 'none', resize: 'vertical' as const, minHeight: 90, lineHeight: 1.6, fontFamily: 'inherit', transition: 'border-color 0.2s' },
  sec: { marginBottom: 24 },
  ft: { textAlign: 'center' as const, padding: '20px 0', fontSize: 11, color: '#d1d5db' },
};

const focusH = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { e.target.style.borderColor = '#3b82f6'; e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)'; };
const blurH = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; };

const platStyle = (on: boolean): CSSProperties => ({
  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, padding: '16px 8px', borderRadius: 12,
  border: on ? '2px solid #3b82f6' : '1.5px solid #e5e7eb', background: on ? '#eff6ff' : '#f9fafb',
  cursor: 'pointer', transition: 'all 0.2s', color: on ? '#1d4ed8' : '#6b7280',
});

const btnStyle = (dis: boolean): CSSProperties => ({
  width: '100%', padding: '14px 24px', borderRadius: 12, border: 'none',
  background: dis ? '#93c5fd' : 'linear-gradient(135deg, #3b82f6, #2563eb)', color: '#fff',
  fontSize: 15, fontWeight: 700, cursor: dis ? 'not-allowed' : 'pointer',
  opacity: dis ? 0.6 : 1, fontFamily: 'inherit', transition: 'all 0.2s',
});

/* ——— Component ——— */
export default function Home() {
  // Form state
  const [brand, setBrand] = useState('');
  const [sector, setSector] = useState('');
  const [customSector, setCustomSector] = useState('');
  const [platform, setPlatform] = useState('twitter');
  const [topic, setTopic] = useState('');
  const [referenceContent, setReferenceContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ text: string; imageUrl: string } | null>(null);
  const [copied, setCopied] = useState(false);

  // Wallet state
  const [account, setAccount] = useState<string | null>(null);
  const [ctmBalance, setCtmBalance] = useState<string>('0');
  const [buying, setBuying] = useState(false);
  const [buyAmount, setBuyAmount] = useState('0.1');

  const effectiveSector = sector === 'Diğer' ? customSector : sector;

  // ——— Wallet functions ——— 
  const getProvider = () => {
    if (typeof window !== 'undefined' && (window as any).ethereum) {
      return new BrowserProvider((window as any).ethereum);
    }
    return null;
  };

  const switchToMonad = async () => {
    const ethereum = (window as any).ethereum;
    try {
      await ethereum.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: MONAD_TESTNET.chainId }] });
    } catch (err: any) {
      if (err.code === 4902) {
        await ethereum.request({ method: 'wallet_addEthereumChain', params: [MONAD_TESTNET] });
      }
    }
  };

  const fetchBalance = useCallback(async (addr: string) => {
    const provider = getProvider();
    if (!provider) return;
    const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, await provider.getSigner());
    const bal = await contract.balanceOf(addr);
    setCtmBalance(formatEther(bal));
  }, []);

  const connectWallet = async () => {
    const provider = getProvider();
    if (!provider) return alert('MetaMask yüklü değil!');
    await switchToMonad();
    const accounts = await provider.send('eth_requestAccounts', []);
    setAccount(accounts[0]);
    await fetchBalance(accounts[0]);
  };

  const handleBuyTokens = async () => {
    if (!account) return;
    setBuying(true);
    try {
      const provider = getProvider()!;
      const signer = await provider.getSigner();
      const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
      const tx = await contract.buyTokens({ value: parseEther(buyAmount) });
      await tx.wait();
      await fetchBalance(account);
    } catch (err: any) {
      alert('Token alım hatası: ' + (err.reason || err.message));
    } finally {
      setBuying(false);
    }
  };

  const handleGenerate = async () => {
    if (!brand) return alert('Lütfen bir şirket adı girin!');
    if (!topic) return alert('Lütfen bir konu girin!');
    if (!account) return alert('Önce cüzdan bağlayın!');

    // Spend tokens on-chain first
    try {
      const provider = getProvider()!;
      const signer = await provider.getSigner();
      const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      setLoading(true);
      setResult(null);

      const tx = await contract.spendForContent();
      await tx.wait();
      await fetchBalance(account);
    } catch (err: any) {
      setLoading(false);
      return alert('Token yetersiz veya işlem hatası: ' + (err.reason || err.message));
    }

    // Generate content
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
      alert('İçerik üretim hatası: ' + error.message);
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

  // Auto-connect if already connected
  useEffect(() => {
    const check = async () => {
      const provider = getProvider();
      if (!provider) return;
      const accounts = await provider.send('eth_accounts', []);
      if (accounts.length > 0) {
        setAccount(accounts[0]);
        fetchBalance(accounts[0]);
      }
    };
    check();
  }, [fetchBalance]);

  return (
    <div style={S.page}>
      <div style={S.wrap}>

        {/* ——— Navbar ——— */}
        <nav style={S.nav}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={S.logo}>Social<span style={S.logoA}>AI</span></span>
            <span style={S.badge}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#3b82f6' }} />
              Monad Testnet
            </span>
          </div>

          {/* Wallet */}
          {!account ? (
            <button
              onClick={connectWallet}
              style={{
                padding: '8px 18px', borderRadius: 10, border: 'none',
                background: 'linear-gradient(135deg, #3b82f6, #2563eb)', color: '#fff',
                fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
              }}
            >
              🦊 Cüzdan Bağla
            </button>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                padding: '6px 14px', borderRadius: 10, background: '#f0fdf4', border: '1px solid #bbf7d0',
                fontSize: 13, fontWeight: 700, color: '#15803d',
              }}>
                💰 {parseFloat(ctmBalance).toFixed(1)} CTM
              </div>
              <div style={{
                padding: '6px 14px', borderRadius: 10, background: '#f9fafb', border: '1px solid #e5e7eb',
                fontSize: 12, fontWeight: 600, color: '#6b7280',
              }}>
                {account.slice(0, 6)}...{account.slice(-4)}
              </div>
            </div>
          )}
        </nav>

        {/* ——— Token Purchase Card ——— */}
        {account && (
          <div style={{ ...S.card, padding: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' as const, gap: 12 }}>
            <div>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#1a1a2e', marginBottom: 4 }}>
                🪙 Token Satın Al
              </p>
              <p style={{ fontSize: 12, color: '#9ca3af' }}>
                1 MON = 10 CTM · Her içerik üretimi 5 CTM
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input
                type="number"
                step="0.1"
                min="0.01"
                value={buyAmount}
                onChange={(e) => setBuyAmount(e.target.value)}
                style={{ ...S.input, width: 90, textAlign: 'center' }}
              />
              <span style={{ fontSize: 12, color: '#6b7280', fontWeight: 600 }}>MON</span>
              <button
                onClick={handleBuyTokens}
                disabled={buying}
                style={{
                  padding: '8px 18px', borderRadius: 10, border: 'none',
                  background: buying ? '#93c5fd' : '#3b82f6', color: '#fff',
                  fontSize: 13, fontWeight: 700, cursor: buying ? 'not-allowed' : 'pointer',
                  fontFamily: 'inherit', opacity: buying ? 0.6 : 1,
                }}
              >
                {buying ? '⏳ İşleniyor...' : '💳 Satın Al'}
              </button>
            </div>
          </div>
        )}

        {/* ——— Main Form Card ——— */}
        <div style={S.card}>

          {/* Company & Sector */}
          <div style={S.row}>
            <div>
              <label style={S.label}>Şirket Adı</label>
              <input style={S.input} placeholder="örn: Nike, Migros" value={brand} onChange={(e) => setBrand(e.target.value)} onFocus={focusH} onBlur={blurH} />
            </div>
            <div>
              <label style={S.label}>Sektör</label>
              <select style={S.select} value={sector} onChange={(e) => setSector(e.target.value)} onFocus={focusH} onBlur={blurH}>
                <option value="" disabled>Sektör seçin</option>
                {sectors.map((s) => (<option key={s} value={s}>{s}</option>))}
              </select>
            </div>
          </div>

          {sector === 'Diğer' && (
            <div style={{ marginBottom: 24 }}>
              <input style={S.input} placeholder="Sektörünüzü yazın..." value={customSector} onChange={(e) => setCustomSector(e.target.value)} onFocus={focusH} onBlur={blurH} />
            </div>
          )}

          {/* Platform */}
          <div style={S.sec}>
            <label style={S.label}>Platform</label>
            <div style={S.pGrid}>
              {platforms.map((p) => (
                <button key={p.id} style={platStyle(platform === p.id)} onClick={() => setPlatform(p.id)}>
                  <span style={{ fontSize: 22, lineHeight: 1 }}>{p.icon}</span>
                  <span style={{ fontSize: 11, fontWeight: 600 }}>{p.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Reference */}
          <div style={S.sec}>
            <label style={S.label}>Referans İçerikler <span style={{ color: '#9ca3af', fontWeight: 400, fontSize: 12 }}>(opsiyonel)</span></label>
            <textarea style={S.ta} placeholder={"Eski postları yapıştırın...\nAI markanızın dilini öğrenir."} value={referenceContent} onChange={(e) => setReferenceContent(e.target.value)} onFocus={focusH} onBlur={blurH} />
          </div>

          {/* Topic */}
          <div style={{ marginBottom: 28 }}>
            <label style={S.label}>Konu</label>
            <input style={S.input} placeholder="Ne hakkında içerik üretilsin?" value={topic} onChange={(e) => setTopic(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleGenerate()} onFocus={focusH} onBlur={blurH} />
          </div>

          {/* Generate */}
          <button style={btnStyle(loading || !brand || !topic || !account)} onClick={handleGenerate} disabled={loading || !brand || !topic || !account}>
            {loading ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <span style={{ display: 'inline-block', width: 17, height: 17, border: '2.5px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.55s linear infinite' }} />
                Token harcandı, içerik üretiliyor...
              </span>
            ) : !account ? (
              '🔒 Önce Cüzdan Bağlayın'
            ) : (
              'İçerik Üret — 5 CTM →'
            )}
          </button>
        </div>

        {/* ——— Loading ——— */}
        {loading && (
          <div style={{ ...S.card, textAlign: 'center', padding: 32 }}>
            <div style={{ fontSize: 30, marginBottom: 8, animation: 'pulse 1.8s ease-in-out infinite' }}>🤖</div>
            <p style={{ fontSize: 14, color: '#6b7280', fontWeight: 500 }}>AI markanızı analiz ediyor...</p>
            <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 4 }}>Bu 15-30 saniye sürebilir</p>
          </div>
        )}

        {/* ——— Result ——— */}
        {result && (
          <div style={{ ...S.card, padding: 0, overflow: 'hidden', animation: 'fadeIn 0.4s ease-out' }}>
            {result.imageUrl && (
              <div style={{ position: 'relative' }}>
                <img src={result.imageUrl} alt="AI görseli" style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover' }} />
                <button
                  onClick={handleDownload}
                  style={{ position: 'absolute', bottom: 12, right: 12, padding: '7px 14px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)', fontSize: 13, fontWeight: 600, color: '#374151', cursor: 'pointer', fontFamily: 'inherit' }}
                >
                  📥 İndir
                </button>
              </div>
            )}
            <div style={{ padding: '24px 32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#16a34a' }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 6px rgba(34,197,94,0.4)' }} />
                Oluşturulan Metin
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: '#374151', whiteSpace: 'pre-wrap' }}>{result.text}</p>
              <hr style={{ height: 1, background: '#f3f4f6', margin: '16px 0', border: 'none' }} />
              <button onClick={handleCopy} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '7px 14px', borderRadius: 8, border: '1px solid #e5e7eb', background: '#f9fafb', color: '#6b7280', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                {copied ? '✅ Kopyalandı!' : '📋 Metni Kopyala'}
              </button>
            </div>
          </div>
        )}

        <footer style={S.ft}>Powered by GPT-4 Turbo & DALL·E 3 on Monad — Contentium © 2026</footer>
      </div>
    </div>
  );
}
