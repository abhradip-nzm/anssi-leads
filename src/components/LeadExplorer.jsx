import { useState } from 'react';
import { Search, Filter, ChevronDown, Phone, Mail, Eye } from 'lucide-react';
import { LEADS } from '../data/leads';

const CONDITIONS = ['All', 'Knee', 'Back', 'Hip', 'Shoulder', 'Cervical', 'Sports'];
const STATUSES = ['All', 'New', 'Contacted', 'Appointment Set'];
const SEVERITIES = ['All', 'High', 'Medium', 'Low'];

function ScoreBar({ score }) {
  const color = score >= 90 ? '#15803d' : score >= 75 ? '#0369a1' : '#92400e';
  const bg = score >= 90 ? '#d4f5c2' : score >= 75 ? 'var(--primary)' : '#fef3cd';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{
        width: 52, height: 5, borderRadius: 3,
        background: 'var(--border)', overflow: 'hidden',
      }}>
        <div style={{ width: `${score}%`, height: '100%', background: color, borderRadius: 3 }} />
      </div>
      <span style={{ fontSize: 11, fontWeight: 700, color }}>{score}</span>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    'New': { bg: '#e0f2fe', color: '#0369a1' },
    'Contacted': { bg: '#fef3cd', color: '#92400e' },
    'Appointment Set': { bg: '#d4f5c2', color: '#15803d' },
  };
  const s = map[status] || map['New'];
  return (
    <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 20, background: s.bg, color: s.color, whiteSpace: 'nowrap' }}>
      {status}
    </span>
  );
}

function SeverityDot({ severity }) {
  const colors = { High: '#e55353', Medium: '#f5a623', Low: '#60d835' };
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--text-secondary)' }}>
      <span style={{ width: 7, height: 7, borderRadius: '50%', background: colors[severity] || '#888', display: 'inline-block' }} />
      {severity}
    </span>
  );
}

export default function LeadExplorer({ onSelectLead, selectedLead }) {
  const [search, setSearch] = useState('');
  const [condFilter, setCondFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('score');

  const filtered = LEADS
    .filter(l => {
      const q = search.toLowerCase();
      const matchSearch = !q || l.name.toLowerCase().includes(q) || l.condition.toLowerCase().includes(q) || l.location.toLowerCase().includes(q);
      const matchCond = condFilter === 'All' || l.condition.toLowerCase().includes(condFilter.toLowerCase()) || l.tags.some(t => t.toLowerCase().includes(condFilter.toLowerCase()));
      const matchStatus = statusFilter === 'All' || l.status === statusFilter;
      const matchSev = severityFilter === 'All' || l.severity === severityFilter;
      return matchSearch && matchCond && matchStatus && matchSev;
    })
    .sort((a, b) => {
      if (sortBy === 'score') return b.score - a.score;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'date') return new Date(b.postedAt) - new Date(a.postedAt);
      return 0;
    });

  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  return (
    <div style={{ padding: '28px 32px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Lead Explorer</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>
          {filtered.length} leads found from health forum crawls
        </p>
      </div>

      {/* Filters */}
      <div style={{
        background: 'var(--surface)',
        border: '1.5px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '14px 16px',
        marginBottom: 16,
        display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center',
      }}>
        {/* Search */}
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={13} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, condition, location..."
            style={{
              width: '100%', padding: '8px 10px 8px 30px',
              border: '1px solid var(--border)', borderRadius: 8,
              fontSize: 12, background: 'var(--surface2)',
              color: 'var(--text-primary)',
            }}
          />
        </div>

        {/* Condition Filter */}
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {CONDITIONS.map(c => (
            <button key={c} onClick={() => setCondFilter(c)} style={{
              fontSize: 11, padding: '5px 11px',
              borderRadius: 20,
              background: condFilter === c ? 'var(--primary-dark)' : 'var(--surface2)',
              color: condFilter === c ? '#0369a1' : 'var(--text-muted)',
              border: `1px solid ${condFilter === c ? 'var(--primary-darker)' : 'var(--border)'}`,
              fontWeight: condFilter === c ? 600 : 400,
              cursor: 'pointer',
            }}>{c}</button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{
            fontSize: 12, padding: '6px 10px', borderRadius: 8,
            border: '1px solid var(--border)', background: 'var(--surface2)',
            color: 'var(--text-primary)', cursor: 'pointer',
          }}>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
          <select value={severityFilter} onChange={e => setSeverityFilter(e.target.value)} style={{
            fontSize: 12, padding: '6px 10px', borderRadius: 8,
            border: '1px solid var(--border)', background: 'var(--surface2)',
            color: 'var(--text-primary)', cursor: 'pointer',
          }}>
            {SEVERITIES.map(s => <option key={s}>{s}</option>)}
          </select>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
            fontSize: 12, padding: '6px 10px', borderRadius: 8,
            border: '1px solid var(--border)', background: 'var(--surface2)',
            color: 'var(--text-primary)', cursor: 'pointer',
          }}>
            <option value="score">Sort: Score</option>
            <option value="date">Sort: Date</option>
            <option value="name">Sort: Name</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div style={{
        background: 'var(--surface)',
        border: '1.5px solid var(--border)',
        borderRadius: 'var(--radius)',
        overflow: 'hidden', flex: 1,
        overflowY: 'auto',
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--surface2)', borderBottom: '1.5px solid var(--border)' }}>
              {['Lead', 'Condition', 'Location', 'Source', 'Severity', 'Score', 'Status', 'Date', 'Actions'].map(h => (
                <th key={h} style={{
                  padding: '10px 14px', textAlign: 'left',
                  fontSize: 10, fontWeight: 700, color: 'var(--text-muted)',
                  letterSpacing: '0.06em',
                  whiteSpace: 'nowrap',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(lead => (
              <tr
                key={lead.id}
                onClick={() => onSelectLead(lead)}
                style={{
                  borderBottom: '1px solid var(--border)',
                  cursor: 'pointer',
                  background: selectedLead?.id === lead.id ? 'var(--primary)' : 'transparent',
                  transition: 'background 0.1s',
                }}
                onMouseEnter={e => { if (selectedLead?.id !== lead.id) e.currentTarget.style.background = 'var(--surface2)'; }}
                onMouseLeave={e => { if (selectedLead?.id !== lead.id) e.currentTarget.style.background = 'transparent'; }}
              >
                <td style={{ padding: '12px 14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 8,
                      background: lead.avatarColor, flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, fontSize: 11, color: lead.avatarText,
                    }}>{lead.avatar}</div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>{lead.name}</div>
                      <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{lead.age}y · {lead.gender}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '12px 14px' }}>
                  <div style={{ fontSize: 12, color: 'var(--text-primary)', fontWeight: 500, maxWidth: 130 }}>{lead.condition}</div>
                </td>
                <td style={{ padding: '12px 14px' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{lead.location}</div>
                </td>
                <td style={{ padding: '12px 14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{
                      width: 22, height: 22, borderRadius: 5,
                      background: 'var(--primary)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 8, fontWeight: 700, color: '#0369a1',
                    }}>{lead.sourceIcon}</div>
                    <span style={{ fontSize: 10, color: 'var(--text-secondary)', maxWidth: 90, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{lead.source}</span>
                  </div>
                </td>
                <td style={{ padding: '12px 14px' }}><SeverityDot severity={lead.severity} /></td>
                <td style={{ padding: '12px 14px' }}><ScoreBar score={lead.score} /></td>
                <td style={{ padding: '12px 14px' }}><StatusBadge status={lead.status} /></td>
                <td style={{ padding: '12px 14px' }}>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{formatDate(lead.postedAt)}</span>
                </td>
                <td style={{ padding: '12px 14px' }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button onClick={e => { e.stopPropagation(); onSelectLead(lead); }} style={{
                      width: 26, height: 26, borderRadius: 6,
                      background: 'var(--primary)', border: 'none', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Eye size={12} color="#0369a1" />
                    </button>
                    <button onClick={e => e.stopPropagation()} style={{
                      width: 26, height: 26, borderRadius: 6,
                      background: '#d4f5c2', border: 'none', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Phone size={12} color="#15803d" />
                    </button>
                    <button onClick={e => e.stopPropagation()} style={{
                      width: 26, height: 26, borderRadius: 6,
                      background: '#fef3cd', border: 'none', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Mail size={12} color="#92400e" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No leads match your filters
          </div>
        )}
      </div>
    </div>
  );
}
