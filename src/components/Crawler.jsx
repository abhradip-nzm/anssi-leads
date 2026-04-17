import { useState, useEffect } from 'react';
import { Globe, RefreshCw, CheckCircle, AlertCircle, Clock, Zap, TrendingUp } from 'lucide-react';
import { FORUMS } from '../data/leads';

const CRAWL_LOG = [
  { time: '08:00:12', forum: 'HealthKart Community', action: 'Scanning new threads...', status: 'done', threads: 47 },
  { time: '08:00:34', forum: 'Practo Q&A', action: 'Found 3 potential leads', status: 'done', threads: 62 },
  { time: '08:01:02', forum: 'Reddit r/medical_india', action: 'Analyzing posts for intent signals', status: 'done', threads: 103 },
  { time: '08:01:45', forum: 'IndianBodybuilding.com', action: 'Filtering: sports injury threads', status: 'done', threads: 38 },
  { time: '08:02:11', forum: 'MomJunction Forum', action: 'NLP scoring - cervical/spine queries', status: 'done', threads: 29 },
  { time: '08:02:44', forum: 'Quora Health', action: 'Extracting contact signals', status: 'done', threads: 44 },
  { time: '08:03:10', forum: 'Lybrate Community', action: 'Deep scan: physiotherapy intent', status: 'done', threads: 31 },
  { time: '08:03:55', forum: 'MedPlus Health Forum', action: 'Found 1 high-priority lead', status: 'done', threads: 28 },
  { time: '08:04:20', forum: 'Netmeds Health Talk', action: 'Scanning new threads...', status: 'done', threads: 19 },
  { time: '08:04:58', forum: 'Tata 1mg Community', action: 'Processing 12 orthopedic posts', status: 'done', threads: 52 },
  { time: '08:05:30', forum: '1mg Health Queries', action: 'Low relevance - skipping', status: 'skip', threads: 8 },
  { time: '08:06:01', forum: 'PharmEasy Ask Doctor', action: 'Analyzing musculoskeletal queries', status: 'done', threads: 23 },
  { time: '08:06:44', forum: 'Apollo 247 Forum', action: 'Scanning new threads...', status: 'done', threads: 35 },
  { time: '08:07:10', forum: 'DocPrime Community', action: 'NLP intent match: 2 leads found', status: 'done', threads: 18 },
];

const KEYWORDS = [
  { keyword: 'knee pain', hits: 312, leads: 3, color: '#e0f2fe', text: '#0369a1' },
  { keyword: 'physiotherapy', hits: 289, leads: 2, color: '#d4f5c2', text: '#15803d' },
  { keyword: 'lower back pain', hits: 241, leads: 2, color: '#fef3cd', text: '#92400e' },
  { keyword: 'orthopedic', hits: 198, leads: 1, color: 'var(--primary)', text: '#0369a1' },
  { keyword: 'ACL tear', hits: 87, leads: 1, color: '#fde8d8', text: '#9a3412' },
  { keyword: 'frozen shoulder', hits: 76, leads: 1, color: '#e0d5f5', text: '#5b21b6' },
  { keyword: 'hip replacement', hits: 64, leads: 1, color: '#d5f0e8', text: '#065f46' },
  { keyword: 'cervical spondylosis', hits: 59, leads: 1, color: '#fde8d8', text: '#9a3412' },
  { keyword: 'plantar fasciitis', hits: 43, leads: 1, color: '#fef3cd', text: '#92400e' },
  { keyword: 'sciatica', hits: 112, leads: 0, color: '#f5f5f5', text: '#888' },
];

export default function Crawler() {
  const [running, setRunning] = useState(false);
  const [logItems, setLogItems] = useState(CRAWL_LOG);
  const [progress, setProgress] = useState(100);

  const simulateCrawl = () => {
    setRunning(true);
    setLogItems([]);
    setProgress(0);
    let i = 0;
    const interval = setInterval(() => {
      if (i < CRAWL_LOG.length) {
        setLogItems(prev => [...prev, CRAWL_LOG[i]]);
        setProgress(Math.round(((i + 1) / CRAWL_LOG.length) * 100));
        i++;
      } else {
        clearInterval(interval);
        setRunning(false);
        setProgress(100);
      }
    }, 280);
  };

  return (
    <div style={{ padding: '28px 32px', maxWidth: 1100, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Web Crawler Console</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Monitor health forum scanning and lead extraction pipeline</p>
        </div>
        <button
          onClick={simulateCrawl}
          disabled={running}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '10px 20px', borderRadius: 10,
            background: running ? 'var(--border)' : 'var(--secondary)',
            color: running ? 'var(--text-muted)' : '#fff',
            fontWeight: 700, fontSize: 13, cursor: running ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s',
          }}
        >
          <RefreshCw size={14} style={{ animation: running ? 'spin 1s linear infinite' : 'none' }} />
          {running ? 'Crawling...' : 'Run Crawl Now'}
        </button>
      </div>

      {/* Progress */}
      <div style={{
        background: 'var(--surface)',
        border: '1.5px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '16px 20px',
        marginBottom: 20,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>
            {running ? 'Crawl in progress...' : 'Last crawl complete'}
          </span>
          <span style={{ fontSize: 12, fontWeight: 700, color: running ? 'var(--secondary-dark)' : '#0369a1' }}>{progress}%</span>
        </div>
        <div style={{ height: 6, borderRadius: 3, background: 'var(--border)', overflow: 'hidden' }}>
          <div style={{
            height: '100%', borderRadius: 3,
            background: running ? 'var(--secondary)' : 'var(--primary-darker)',
            width: `${progress}%`,
            transition: 'width 0.3s ease',
          }} />
        </div>
        <div style={{ display: 'flex', gap: 24, marginTop: 10, flexWrap: 'wrap' }}>
          {[
            { label: 'Forums Scanned', val: '14' },
            { label: 'Threads Analyzed', val: '2,847' },
            { label: 'Leads Extracted', val: '8' },
            { label: 'Duration', val: '7m 10s' },
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{s.label}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{s.val}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20 }}>
        {/* Crawl Log */}
        <div style={{
          background: 'var(--surface)',
          border: '1.5px solid var(--border)',
          borderRadius: 'var(--radius)',
          overflow: 'hidden',
        }}>
          <div style={{
            padding: '12px 16px',
            borderBottom: '1px solid var(--border)',
            background: '#1a2e3b',
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: running ? '#60d835' : '#888', animation: running ? 'pulse 1s infinite' : 'none' }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: '#cfeafa', fontFamily: 'monospace' }}>crawler.log</span>
          </div>
          <div style={{
            background: '#1e3a4a', minHeight: 340, maxHeight: 400,
            overflowY: 'auto', padding: '12px',
            fontFamily: 'monospace',
          }}>
            {logItems.map((item, i) => (
              <div key={i} style={{ marginBottom: 6, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 10, color: '#60d835', flexShrink: 0, marginTop: 1 }}>{item.time}</span>
                <div>
                  <span style={{ fontSize: 11, color: '#cfeafa', fontWeight: 600 }}>[{item.forum}] </span>
                  <span style={{ fontSize: 11, color: item.status === 'skip' ? '#f5a623' : '#a8d8f0' }}>{item.action}</span>
                  {item.threads > 0 && item.status !== 'skip' && (
                    <span style={{ fontSize: 10, color: '#60d835', marginLeft: 6 }}>+{item.threads} threads</span>
                  )}
                </div>
              </div>
            ))}
            {running && (
              <div style={{ display: 'flex', gap: 4, marginTop: 6 }}>
                {[0.1, 0.2, 0.3].map(d => (
                  <div key={d} style={{
                    width: 4, height: 4, borderRadius: '50%', background: '#60d835',
                    animation: `bounce 1s ${d}s infinite`,
                  }} />
                ))}
              </div>
            )}
            {!running && logItems.length === 0 && (
              <div style={{ color: '#7a98aa', fontSize: 12, padding: '20px 0', textAlign: 'center' }}>
                Press "Run Crawl Now" to start
              </div>
            )}
          </div>
        </div>

        {/* Keywords + Forums */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Keyword hits */}
          <div style={{
            background: 'var(--surface)',
            border: '1.5px solid var(--border)',
            borderRadius: 'var(--radius)',
            padding: '16px',
          }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Zap size={13} color="var(--secondary-dark)" /> Keyword Signal Hits
            </div>
            {KEYWORDS.map(kw => (
              <div key={kw.keyword} style={{ marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                  <span style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 500 }}>{kw.keyword}</span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{kw.hits} hits</span>
                    {kw.leads > 0 && (
                      <span style={{ fontSize: 10, fontWeight: 700, color: '#15803d', background: '#d4f5c2', borderRadius: 10, padding: '0 6px' }}>{kw.leads}</span>
                    )}
                  </div>
                </div>
                <div style={{ height: 4, borderRadius: 2, background: 'var(--border)', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', borderRadius: 2,
                    background: kw.leads > 0 ? 'var(--secondary)' : 'var(--primary-dark)',
                    width: `${Math.min(100, (kw.hits / 320) * 100)}%`,
                  }} />
                </div>
              </div>
            ))}
          </div>

          {/* Forum status */}
          <div style={{
            background: 'var(--surface)',
            border: '1.5px solid var(--border)',
            borderRadius: 'var(--radius)',
            padding: '16px',
          }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Globe size={13} color="#0369a1" /> Active Forum Sources
            </div>
            {FORUMS.slice(0, 5).map(f => (
              <div key={f.name} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '6px 0', borderBottom: '1px solid var(--border)',
              }}>
                <CheckCircle size={12} color="#15803d" />
                <span style={{ fontSize: 11, color: 'var(--text-secondary)', flex: 1 }}>{f.name}</span>
                <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{f.threads} threads</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
      `}</style>
    </div>
  );
}
