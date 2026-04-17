import { Users, TrendingUp, Globe, Calendar, CheckCircle, Clock, Star, Zap } from 'lucide-react';
import { STATS, FORUMS, LEADS } from '../data/leads';

function StatCard({ icon: Icon, label, value, sub, color, bg }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1.5px solid var(--border)',
      borderRadius: 'var(--radius)',
      padding: '18px 20px',
      display: 'flex', flexDirection: 'column', gap: 10,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>{label}</span>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: bg || 'var(--primary)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={16} color={color || '#0369a1'} />
        </div>
      </div>
      <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{sub}</div>}
    </div>
  );
}

function ForumRow({ forum }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '10px 0',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{
        width: 32, height: 32, borderRadius: 8,
        background: forum.color, display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        fontWeight: 700, fontSize: 11,
        color: 'var(--text-secondary)',
        flexShrink: 0,
      }}>{forum.icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{forum.name}</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{forum.threads.toLocaleString()} threads scanned</div>
      </div>
      <div style={{
        fontSize: 12, fontWeight: 700,
        background: 'var(--secondary-light)',
        color: '#15803d', borderRadius: 20,
        padding: '2px 10px',
      }}>{forum.leads} lead{forum.leads > 1 ? 's' : ''}</div>
    </div>
  );
}

function RecentLeadRow({ lead, onClick }) {
  const statusColors = {
    'New': { bg: '#e0f2fe', text: '#0369a1' },
    'Contacted': { bg: '#fef3cd', text: '#92400e' },
    'Appointment Set': { bg: 'var(--secondary-light)', text: '#15803d' },
  };
  const sc = statusColors[lead.status] || statusColors['New'];
  return (
    <div
      onClick={() => onClick(lead)}
      style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '10px 0', cursor: 'pointer',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{
        width: 34, height: 34, borderRadius: 8,
        background: lead.avatarColor,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: 700, fontSize: 12, color: lead.avatarText, flexShrink: 0,
      }}>{lead.avatar}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{lead.name}</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{lead.condition}</div>
      </div>
      <div style={{
        fontSize: 10, fontWeight: 700,
        background: sc.bg, color: sc.text,
        borderRadius: 20, padding: '2px 9px', whiteSpace: 'nowrap',
      }}>{lead.status}</div>
      <div style={{ fontSize: 12, fontWeight: 700, color: '#0369a1', minWidth: 28, textAlign: 'right' }}>{lead.score}</div>
    </div>
  );
}

export default function Dashboard({ onNavigate, onSelectLead }) {
  return (
    <div style={{ padding: '28px 32px', maxWidth: 1100, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)' }}>Lead Intelligence Dashboard</h1>
          <div style={{
            fontSize: 11, fontWeight: 600,
            background: 'var(--secondary-light)', color: '#15803d',
            borderRadius: 20, padding: '3px 10px',
          }}>LIVE</div>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>
          Real-time orthopedic & physiotherapy leads from public health forums · Last crawl: Today 8:00 AM
        </p>
      </div>

      {/* Stat Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 16, marginBottom: 28,
      }}>
        <StatCard icon={Users} label="Total Leads" value={STATS.totalLeads} sub="This week" />
        <StatCard icon={Zap} label="New Leads" value={STATS.newLeads} sub="Awaiting contact" bg="#e0f2fe" color="#0369a1" />
        <StatCard icon={Calendar} label="Appointments" value={STATS.appointmentSet} sub="Confirmed" bg="var(--secondary-light)" color="#15803d" />
        <StatCard icon={Star} label="Avg. Lead Score" value={`${STATS.avgScore}%`} sub="Quality index" bg="#fef3cd" color="#92400e" />
      </div>

      {/* Second Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Forums */}
        <div style={{
          background: 'var(--surface)',
          border: '1.5px solid var(--border)',
          borderRadius: 'var(--radius)',
          padding: '20px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <div style={{ fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Globe size={15} color="#0369a1" /> Forums Monitored
            </div>
            <button onClick={() => onNavigate('crawler')} style={{
              fontSize: 11, color: '#0369a1', background: 'var(--primary)',
              border: 'none', borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontWeight: 600,
            }}>View All</button>
          </div>
          {FORUMS.map(f => <ForumRow key={f.name} forum={f} />)}
        </div>

        {/* Recent Leads */}
        <div style={{
          background: 'var(--surface)',
          border: '1.5px solid var(--border)',
          borderRadius: 'var(--radius)',
          padding: '20px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <div style={{ fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
              <TrendingUp size={15} color="#0369a1" /> Recent Leads
            </div>
            <button onClick={() => onNavigate('leads')} style={{
              fontSize: 11, color: '#0369a1', background: 'var(--primary)',
              border: 'none', borderRadius: 6, padding: '4px 10px', cursor: 'pointer', fontWeight: 600,
            }}>View All</button>
          </div>
          {LEADS.slice(0, 6).map(lead => (
            <RecentLeadRow key={lead.id} lead={lead} onClick={(l) => { onNavigate('leads'); onSelectLead(l); }} />
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div style={{
        marginTop: 24, padding: '12px 16px',
        background: '#fff8e1', border: '1px solid #ffd740',
        borderRadius: 8, fontSize: 11, color: '#7a5200',
        display: 'flex', alignItems: 'flex-start', gap: 8,
      }}>
        <span style={{ fontWeight: 700, flexShrink: 0 }}>⚠ Demo Mode:</span>
        <span>This application uses realistic simulated data for demonstration purposes. In production, the crawler would collect actual public forum posts with proper compliance to platform terms of service and applicable data privacy regulations.</span>
      </div>
    </div>
  );
}
