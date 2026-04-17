import { X, Phone, Mail, MapPin, ExternalLink, MessageCircle, Calendar, Star, Tag, User, Clock } from 'lucide-react';

function SeverityBadge({ severity }) {
  const map = {
    High: { bg: '#fee2e2', color: '#991b1b' },
    Medium: { bg: '#fef3cd', color: '#92400e' },
    Low: { bg: '#d4f5c2', color: '#15803d' },
  };
  const s = map[severity] || map.Medium;
  return (
    <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 20, background: s.bg, color: s.color }}>
      {severity}
    </span>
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
    <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 10px', borderRadius: 20, background: s.bg, color: s.color }}>
      {status}
    </span>
  );
}

function ConvMessage({ msg }) {
  const isUser = msg.role === 'user';
  return (
    <div style={{
      marginBottom: 12,
      display: 'flex', flexDirection: 'column',
      alignItems: isUser ? 'flex-start' : 'flex-end',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4,
      }}>
        {isUser && (
          <div style={{
            width: 22, height: 22, borderRadius: 6,
            background: 'var(--primary)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontSize: 9, fontWeight: 700, color: '#0369a1',
          }}>👤</div>
        )}
        <span style={{ fontSize: 10, fontWeight: 600, color: isUser ? '#0369a1' : 'var(--text-muted)' }}>
          @{msg.username}
        </span>
        <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{msg.time}</span>
        {!isUser && (
          <div style={{
            width: 22, height: 22, borderRadius: 6,
            background: '#f5f5f5', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontSize: 9,
          }}>💬</div>
        )}
      </div>
      <div style={{
        maxWidth: '90%',
        background: isUser ? 'var(--primary)' : 'var(--surface2)',
        border: `1px solid ${isUser ? 'var(--primary-dark)' : 'var(--border)'}`,
        borderRadius: isUser ? '4px 12px 12px 12px' : '12px 4px 12px 12px',
        padding: '10px 13px',
        fontSize: 12, lineHeight: 1.6, color: 'var(--text-primary)',
      }}>
        {msg.text}
      </div>
      <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 3 }}>
        👍 {msg.likes} likes
      </div>
    </div>
  );
}

export default function LeadDetail({ lead, onClose }) {
  if (!lead) return null;

  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'rgba(0,0,0,0.35)',
      display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-end',
    }} onClick={onClose}>
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: 520, height: '100vh', background: 'var(--surface)',
          boxShadow: '-8px 0 40px rgba(0,0,0,0.15)',
          display: 'flex', flexDirection: 'column',
          animation: 'slideIn 0.25s ease',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{
          padding: '18px 20px',
          borderBottom: '1.5px solid var(--border)',
          background: 'var(--primary)',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: lead.avatarColor,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, fontSize: 15, color: lead.avatarText,
              }}>{lead.avatar}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, color: 'var(--text-primary)' }}>{lead.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{lead.age}y · {lead.gender} · {lead.location}</div>
              </div>
            </div>
            <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4 }}>
              <X size={20} />
            </button>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <StatusBadge status={lead.status} />
            <SeverityBadge severity={lead.severity} />
            <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 20, background: 'rgba(255,255,255,0.7)', color: '#1a2e3b' }}>
              Score: {lead.score}%
            </span>
          </div>
        </div>

        {/* Scrollable Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '18px 20px' }}>
          {/* Contact Info */}
          <div style={{
            background: 'var(--surface2)',
            border: '1px solid var(--border)',
            borderRadius: 10, padding: '14px 16px', marginBottom: 16,
          }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 10, letterSpacing: '0.05em' }}>CONTACT INFORMATION</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={13} color="#0369a1" />
                <span style={{ fontSize: 13, color: '#0369a1', fontWeight: 500 }}>{lead.email}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={13} color="#15803d" />
                <span style={{ fontSize: 13, color: '#15803d', fontWeight: 600 }}>{lead.phone}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={13} color="var(--text-muted)" />
                <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{lead.location}</span>
              </div>
            </div>
          </div>

          {/* Condition */}
          <div style={{
            background: 'var(--surface2)',
            border: '1px solid var(--border)',
            borderRadius: 10, padding: '14px 16px', marginBottom: 16,
          }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 10, letterSpacing: '0.05em' }}>CLINICAL INTEREST</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>{lead.condition}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {lead.tags.map(tag => (
                <span key={tag} style={{
                  fontSize: 10, fontWeight: 500,
                  background: 'var(--primary)', color: '#0369a1',
                  borderRadius: 20, padding: '2px 9px',
                  display: 'flex', alignItems: 'center', gap: 3,
                }}>
                  <Tag size={9} />{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Source */}
          <div style={{
            background: 'var(--surface2)',
            border: '1px solid var(--border)',
            borderRadius: 10, padding: '14px 16px', marginBottom: 16,
          }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 10, letterSpacing: '0.05em' }}>SOURCE FORUM</div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 8,
                  background: 'var(--primary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: 11, color: '#0369a1',
                }}>{lead.sourceIcon}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{lead.source}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Thread #{lead.threadId}</div>
                </div>
              </div>
              <a href={lead.sourceUrl} target="_blank" rel="noreferrer" style={{
                display: 'flex', alignItems: 'center', gap: 4,
                fontSize: 11, color: '#0369a1', textDecoration: 'none',
                background: 'var(--primary)', padding: '4px 10px', borderRadius: 6,
              }}>
                <ExternalLink size={10} /> View Forum
              </a>
            </div>
            <div style={{
              marginTop: 10, padding: '8px 10px',
              background: '#fff', border: '1px solid var(--border)',
              borderRadius: 6, fontSize: 12, color: 'var(--text-secondary)',
              fontStyle: 'italic',
            }}>
              "{lead.threadTitle}"
            </div>
            <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--text-muted)' }}>
              <Clock size={10} /> Posted: {formatDate(lead.postedAt)}
            </div>
          </div>

          {/* Conversation */}
          <div style={{ marginBottom: 16 }}>
            <div style={{
              fontSize: 11, fontWeight: 700, color: 'var(--text-muted)',
              marginBottom: 12, letterSpacing: '0.05em',
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <MessageCircle size={11} /> FORUM CONVERSATION
            </div>
            {lead.conversation.map((msg, i) => <ConvMessage key={i} msg={msg} />)}
          </div>
        </div>

        {/* Action Bar */}
        <div style={{
          padding: '14px 20px',
          borderTop: '1.5px solid var(--border)',
          background: 'var(--surface)',
          display: 'flex', gap: 10,
          flexShrink: 0,
        }}>
          <button style={{
            flex: 1, padding: '10px',
            background: 'var(--primary)', color: '#0369a1',
            borderRadius: 8, fontWeight: 600, fontSize: 13,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}>
            <Phone size={14} /> Call Lead
          </button>
          <button style={{
            flex: 1, padding: '10px',
            background: 'var(--secondary)', color: '#fff',
            borderRadius: 8, fontWeight: 600, fontSize: 13,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}>
            <Calendar size={14} /> Book Appointment
          </button>
          <button style={{
            padding: '10px 14px',
            background: 'var(--surface2)', color: 'var(--text-secondary)',
            border: '1px solid var(--border)',
            borderRadius: 8, fontWeight: 600, fontSize: 13,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}>
            <Mail size={14} /> Email
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
