import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LeadExplorer from './components/LeadExplorer';
import LeadDetail from './components/LeadDetail';
import Crawler from './components/Crawler';
import ActivityFeed from './components/ActivityFeed';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [selectedLead, setSelectedLead] = useState(null);

  const handleSelectLead = (lead) => {
    setSelectedLead(lead);
  };

  const handleNavigate = (p) => {
    setPage(p);
    if (p !== 'leads') setSelectedLead(null);
  };

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar active={page} onNav={handleNavigate} />
      <main style={{ flex: 1, overflowY: 'auto', background: 'var(--bg)' }}>
        {page === 'dashboard' && (
          <Dashboard onNavigate={handleNavigate} onSelectLead={handleSelectLead} />
        )}
        {page === 'leads' && (
          <LeadExplorer onSelectLead={handleSelectLead} selectedLead={selectedLead} />
        )}
        {page === 'crawler' && <Crawler />}
        {page === 'activity' && <ActivityFeed />}
      </main>

      {selectedLead && (
        <LeadDetail lead={selectedLead} onClose={() => setSelectedLead(null)} />
      )}
    </div>
  );
}
