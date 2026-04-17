import { CheckCircle, Phone, Calendar, Star, Globe, User, Clock } from 'lucide-react';

const ACTIVITY = [
  { id: 1, type: 'new_lead', time: '2 min ago', text: 'New lead detected: Anjali Patel (Plantar Fasciitis) from Lybrate Community', icon: Star, color: '#fef3cd', iconColor: '#92400e' },
  { id: 2, type: 'new_lead', time: '14 min ago', text: 'New lead detected: Rohan Desai (ACL Tear) from IndianBodybuilding.com', icon: Star, color: '#fef3cd', iconColor: '#92400e' },
  { id: 3, type: 'appointment', time: '1 hr ago', text: 'Appointment confirmed with Sunita Patil for Post Hip Replacement physio assessment', icon: Calendar, color: '#d4f5c2', iconColor: '#15803d' },
  { id: 4, type: 'call', time: '2 hrs ago', text: 'Follow-up call logged with Vikram Nair - Interested in Frozen Shoulder treatment plan', icon: Phone, color: 'var(--primary)', iconColor: '#0369a1' },
  { id: 5, type: 'crawl', time: '3 hrs ago', text: 'Crawl completed: 14 forums scanned, 2,847 threads analyzed, 2 new leads extracted', icon: Globe, color: '#e0d5f5', iconColor: '#5b21b6' },
  { id: 6, type: 'appointment', time: '5 hrs ago', text: 'Appointment confirmed with Rajesh Kumar (wife\'s TKR recovery) for initial assessment', icon: Calendar, color: '#d4f5c2', iconColor: '#15803d' },
  { id: 7, type: 'call', time: '8 hrs ago', text: 'Arjun Mehta contacted - expressed strong interest in chronic back pain program', icon: Phone, color: 'var(--primary)', iconColor: '#0369a1' },
  { id: 8, type: 'new_lead', time: '1 day ago', text: 'High priority lead: Rajesh Kumar (Post-TKR) - Score 89% from MedPlus Health Forum', icon: Star, color: '#fef3cd', iconColor: '#92400e' },
  { id: 9, type: 'crawl', time: '1 day ago', text: 'Keyword alert: spike in "knee replacement recovery" queries across 3 forums (+42%)', icon: Globe, color: '#e0d5f5', iconColor: '#5b21b6' },
  { id: 10, type: 'new_lead', time: '2 days ago', text: 'New lead: Priya Sharma (Knee OA) - Urgency signal detected in HealthKart Community post', icon: Star, color: '#fef3cd', iconColor: '#92400e' },
  { id: 11, type: 'new_lead', time: '2 days ago', text: 'New lead: Meena Krishnamurthy (Cervical C5-C6) - WFH related, mentioned looking for nearby clinic', icon: Star, color: '#fef3cd', iconColor: '#92400e' },
  { id: 12, type: 'crawl', time: '3 days ago', text: 'Weekly crawl summary: 8 qualified leads, ₹0 acquisition cost, avg score 86%', icon: Globe, color: '#e0d5f5', iconColor: '#5b21b6' },
];

export default function ActivityFeed() {
  return (
    <div style={{ padding: '28px 32px', maxWidth: 800 }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Activity Feed</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Real-time pipeline events — leads, calls, appointments, crawls</p>
      </div>

      <div style={{
        background: 'var(--surface)',
        border: '1.5px solid var(--border)',
        borderRadius: 'var(--radius)',
        overflow: 'hidden',
      }}>
        {ACTIVITY.map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={item.id} style={{
              display: 'flex', gap: 14, padding: '14px 20px',
              borderBottom: i < ACTIVITY.length - 1 ? '1px solid var(--border)' : 'none',
              alignItems: 'flex-start',
            }}>
              <div style={{
                width: 34, height: 34, borderRadius: 8, flexShrink: 0,
                background: item.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginTop: 1,
              }}>
                <Icon size={14} color={item.iconColor} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.5 }}>{item.text}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Clock size={9} /> {item.time}
                </div>
              </div>
              <div style={{
                fontSize: 9, fontWeight: 700,
                padding: '2px 8px', borderRadius: 20,
                background: 'var(--surface2)',
                color: 'var(--text-muted)',
                flexShrink: 0, textTransform: 'uppercase', letterSpacing: '0.05em',
              }}>
                {item.type.replace('_', ' ')}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
