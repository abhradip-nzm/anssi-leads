import { Activity, Users, Globe, BarChart2, Settings, RefreshCw, Zap } from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart2 },
  { id: 'leads', label: 'Lead Explorer', icon: Users },
  { id: 'crawler', label: 'Web Crawler', icon: Globe },
  { id: 'activity', label: 'Activity Feed', icon: Activity },
];

export default function Sidebar({ active, onNav }) {
  return (
    <aside style={{
      width: 240,
      minHeight: '100vh',
      background: 'var(--surface)',
      borderRight: '1.5px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '0',
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{
        padding: '24px 20px 20px',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'var(--primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Zap size={18} color="#0369a1" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)', lineHeight: 1.2 }}>Anssi</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.05em' }}>LEAD INTELLIGENCE</div>
          </div>
        </div>
      </div>

      {/* Crawl Status Badge */}
      <div style={{
        margin: '14px 16px 8px',
        background: 'var(--secondary-light)',
        borderRadius: 8,
        padding: '8px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}>
        <div style={{
          width: 7, height: 7, borderRadius: '50%',
          background: 'var(--secondary)',
          boxShadow: '0 0 0 2px #d4f5c2',
          animation: 'pulse 2s infinite',
        }} />
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#15803d' }}>Crawler Active</div>
          <div style={{ fontSize: 10, color: '#3d7c2a' }}>14 forums monitored</div>
        </div>
        <RefreshCw size={12} color="#15803d" style={{ marginLeft: 'auto' }} />
      </div>

      {/* Nav */}
      <nav style={{ padding: '8px 12px', flex: 1 }}>
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNav(item.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                width: '100%', padding: '9px 10px',
                borderRadius: 8, marginBottom: 2,
                background: isActive ? 'var(--primary)' : 'transparent',
                color: isActive ? '#0369a1' : 'var(--text-secondary)',
                fontWeight: isActive ? 600 : 400,
                fontSize: 13,
                transition: 'all 0.15s',
                cursor: 'pointer',
              }}
            >
              <Icon size={16} />
              {item.label}
              {item.id === 'leads' && (
                <span style={{
                  marginLeft: 'auto', fontSize: 10, fontWeight: 700,
                  background: 'var(--secondary)', color: '#fff',
                  borderRadius: 20, padding: '1px 7px',
                }}>8</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div style={{
        padding: '16px',
        borderTop: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'var(--primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, fontSize: 12, color: '#0369a1',
          }}>AW</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600 }}>Anssi Wellness</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Mumbai HQ</div>
          </div>
          <Settings size={14} color="var(--text-muted)" style={{ marginLeft: 'auto', cursor: 'pointer' }} />
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </aside>
  );
}
