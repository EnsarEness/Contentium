'use client';

import { useState, useEffect, useCallback, CSSProperties } from 'react';
import { CONTRACT_ADDRESS, CONTRACT_ABI, MONAD_TESTNET } from './lib/contract';
import { BrowserProvider, Contract, formatEther, parseEther } from 'ethers';

/* ——— SVG Icons ——— */
const XIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>;
const InstaIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>;
const LinkedInIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>;
const FBIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>;

const platforms = [
  { id: 'twitter', name: 'X', Icon: XIcon },
  { id: 'instagram', name: 'Instagram', Icon: InstaIcon },
  { id: 'linkedin', name: 'LinkedIn', Icon: LinkedInIcon },
  { id: 'facebook', name: 'Facebook', Icon: FBIcon },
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

  // History state
  interface HistoryItem {
    id: string;
    brand: string;
    topic: string;
    text: string;
    imageUrl?: string;
    isLiked: boolean;
    isDisliked?: boolean;
    dislikeReason?: string;
    timestamp: number;
  }
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Feedback Modal State
  const [dislikeModalOpenId, setDislikeModalOpenId] = useState<string | null>(null);
  const [tempDislikeReason, setTempDislikeReason] = useState('');

  // Load history on mount
  useEffect(() => {
    try {
      // Clear history on mount specifically for this session
      localStorage.removeItem('socialAI_history');
      setHistory([]);
    } catch (e) {
      console.error('Failed to load history', e);
    }
  }, []);

  // Save history on change
  useEffect(() => {
    try {
      localStorage.setItem('socialAI_history', JSON.stringify(history));
    } catch (e) {
      console.error('Failed to save history', e);
    }
  }, [history]);

  const toggleLike = (id: string) => {
    setHistory(prev => prev.map(item =>
      item.id === id ? { ...item, isLiked: !item.isLiked, isDisliked: false } : item
    ));
  };

  const toggleDislike = (id: string, currentDislikeStatus: boolean | undefined) => {
    if (currentDislikeStatus) {
      // If already disliked, toggle it off immediately
      setHistory(prev => prev.map(item =>
        item.id === id ? { ...item, isDisliked: false, dislikeReason: undefined } : item
      ));
    } else {
      // Open modal to get reason
      setTempDislikeReason('');
      setDislikeModalOpenId(id);
    }
  };

  const saveDislikeReason = () => {
    if (dislikeModalOpenId) {
      setHistory(prev => prev.map(item =>
        item.id === dislikeModalOpenId
          ? { ...item, isDisliked: true, isLiked: false, dislikeReason: tempDislikeReason }
          : item
      ));
    }
    setDislikeModalOpenId(null);
  };

  const cancelDislike = () => {
    setDislikeModalOpenId(null);
  };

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
      // Extract liked contents from history
      const likedContents = history
        .filter(item => item.isLiked)
        .map(item => item.text);

      const dislikedContents = history
        .filter(item => item.isDisliked)
        .map(item => ({ text: item.text, reason: item.dislikeReason }));

      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brand, sector: effectiveSector, platform, topic, referenceContent, likedContents, dislikedContents }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      setResult(data);

      // Add to history
      const newItem: HistoryItem = {
        id: Date.now().toString(),
        brand,
        topic,
        text: data.text,
        imageUrl: data.imageUrl,
        isLiked: false,
        timestamp: Date.now(),
      };
      setHistory(prev => [newItem, ...prev]);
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
            <span style={S.logo}>Contenti<span style={S.logoA}>um</span></span>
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
                  <p.Icon />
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

              {/* Share & Copy buttons */}
              <p style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
                Paylaş veya Kopyala
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {/* Twitter/X */}
                <button
                  onClick={async () => {
                    // Önce görseli indir
                    if (result.imageUrl) {
                      try {
                        const r = await fetch(result.imageUrl);
                        const blob = await r.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `contentium-${brand}-${Date.now()}.png`;
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        window.URL.revokeObjectURL(url);
                      } catch { }
                    }
                    // Sonra Twitter'ı aç
                    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(result.text)}`;
                    window.open(url, '_blank', 'width=600,height=400');
                  }}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '8px 16px', borderRadius: 8, border: '1px solid #e5e7eb', background: '#f9fafb', color: '#374151', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s' }}
                >
                  <XIcon /> X'te Paylaş
                </button>

                {/* LinkedIn */}
                <button
                  onClick={() => {
                    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://contentium.ai')}&summary=${encodeURIComponent(result.text)}`;
                    window.open(url, '_blank', 'width=600,height=500');
                  }}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '8px 16px', borderRadius: 8, border: '1px solid #e5e7eb', background: '#f9fafb', color: '#374151', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}
                >
                  <LinkedInIcon /> LinkedIn'de Paylaş
                </button>

                {/* Facebook */}
                <button
                  onClick={() => {
                    const url = `https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(result.text)}`;
                    window.open(url, '_blank', 'width=600,height=500');
                  }}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '8px 16px', borderRadius: 8, border: '1px solid #e5e7eb', background: '#f9fafb', color: '#374151', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}
                >
                  <FBIcon /> Facebook'ta Paylaş
                </button>

                {/* Instagram - copy & open */}
                <button
                  onClick={async () => {
                    await navigator.clipboard.writeText(result.text);
                    alert('Metin kopyalandı! Instagram açılıyor, yapıştırıp paylaşabilirsiniz.');
                    window.open('https://www.instagram.com/', '_blank');
                  }}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '8px 16px', borderRadius: 8, border: '1px solid #e5e7eb', background: '#f9fafb', color: '#374151', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}
                >
                  <InstaIcon /> Instagram'a Kopyala
                </button>

                {/* Copy */}
                <button onClick={handleCopy} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '8px 16px', borderRadius: 8, border: '1px solid #e5e7eb', background: '#f9fafb', color: '#6b7280', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                  {copied ? '✅ Kopyalandı!' : '📋 Kopyala'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ——— History ——— */}
        {history.length > 0 && (
          <div style={{ marginTop: 40, animation: 'fadeIn 0.5s ease-out' }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1a1a2e', marginBottom: 16, paddingLeft: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>🕒</span> İçerik Geçmişim
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
              {history.map((item) => (
                <div key={item.id} style={{ ...S.card, padding: 20, marginBottom: 0, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <div>
                      <span style={{ fontSize: 13, fontWeight: 700, color: '#3b82f6' }}>{item.brand}</span>
                      <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>{new Date(item.timestamp).toLocaleDateString()} - {item.topic}</p>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        onClick={() => toggleLike(item.id)}
                        style={{
                          background: item.isLiked ? '#f0fdf4' : '#f9fafb',
                          border: `1px solid ${item.isLiked ? '#bbf7d0' : '#e5e7eb'}`,
                          color: item.isLiked ? '#16a34a' : '#9ca3af',
                          padding: '6px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                          transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 4
                        }}
                        title={item.isLiked ? "Tarz olarak kullanılıyor" : "Bu tarzı sevdim, örnek al"}
                      >
                        {item.isLiked ? '❤️ Beğendin' : '🤍'}
                      </button>
                      <button
                        onClick={() => toggleDislike(item.id, item.isDisliked)}
                        style={{
                          background: item.isDisliked ? '#fef2f2' : '#f9fafb',
                          border: `1px solid ${item.isDisliked ? '#fecaca' : '#e5e7eb'}`,
                          color: item.isDisliked ? '#ef4444' : '#9ca3af',
                          padding: '6px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                          transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 4
                        }}
                        title={item.isDisliked ? "Bu tarzdan uzak durulacak" : "Bu tarzı sevmedim, bundan kaçın"}
                      >
                        {item.isDisliked ? '💔 Beğenmedin' : '🖤'}
                      </button>
                    </div>
                  </div>

                  {/* Dislike context display element */}
                  {item.isDisliked && item.dislikeReason && (
                    <div style={{ padding: '6px 10px', fontSize: 11, background: '#fef2f2', borderLeft: '3px solid #ef4444', color: '#b91c1c', marginBottom: 10, borderRadius: '0 4px 4px 0' }}>
                      <strong>Sebep: </strong> {item.dislikeReason}
                    </div>
                  )}

                  {/* Dislike Modal Inline */}
                  {dislikeModalOpenId === item.id && (
                    <div style={{ marginBottom: 12, background: '#fff', padding: 12, borderRadius: 10, border: '1px solid #e5e7eb', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', animation: 'fadeIn 0.2s' }}>
                      <p style={{ fontSize: 12, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Neden beğenmediniz? (Örn: Çok resmi, emojiler abartılı vs.)</p>
                      <input
                        type="text"
                        value={tempDislikeReason}
                        onChange={(e) => setTempDislikeReason(e.target.value)}
                        placeholder="Sebebini yaz..."
                        autoFocus
                        style={{ ...S.input, padding: '8px 10px', fontSize: 13, marginBottom: 8 }}
                      />
                      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                        <button onClick={cancelDislike} style={{ padding: '6px 12px', borderRadius: 6, fontSize: 11, fontWeight: 600, background: '#f3f4f6', color: '#4b5563', border: 'none', cursor: 'pointer' }}>İptal</button>
                        <button onClick={saveDislikeReason} style={{ padding: '6px 12px', borderRadius: 6, fontSize: 11, fontWeight: 600, background: '#ef4444', color: '#fff', border: 'none', cursor: 'pointer' }}>Kaydet</button>
                      </div>
                    </div>
                  )}

                  <div style={{
                    fontSize: 13, color: '#374151', lineHeight: 1.6, whiteSpace: 'pre-wrap',
                    flex: 1, maxHeight: 120, overflowY: 'auto', marginBottom: 12,
                    padding: '8px 12px', background: '#f9fafb', borderRadius: 8, border: '1px solid #f3f4f6'
                  }}>
                    {item.text}
                  </div>

                  {item.imageUrl && (
                    <img src={item.imageUrl} alt="Geçmiş görsel" style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 8 }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <footer style={S.ft}>Powered by GPT-4 Turbo & DALL·E 3 on Monad — Contentium © 2026</footer>
      </div>
    </div>
  );
}
