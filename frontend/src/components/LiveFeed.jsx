import React from 'react';

export default function LiveFeed({ logs }) {
  if (!logs || logs.length === 0) {
    return <div style={{ color: 'var(--text-muted)', fontStyle: 'italic', padding: '20px' }}>Waiting for connection...</div>;
  }

  const getTypeColor = (type) => {
    switch(type) {
      case 'LOGIN': return 'var(--accent-blue)';
      case 'API_REQUEST': return 'var(--accent-cyan)';
      default: return 'var(--text-muted)';
    }
  };

  return (
    <div style={{ overflowY: 'auto', flex: 1, paddingRight: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {logs.map((L, i) => (
        <div key={i} className="animate-slide-in log-font" style={{ 
          background: 'rgba(0,0,0,0.3)', 
          padding: '8px 12px', 
          borderRadius: '6px',
          borderLeft: `3px solid ${getTypeColor(L.type)}`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
          color: 'var(--text-main)',
          fontSize: '0.8rem'
        }}>
          <span style={{ color: 'var(--text-muted)', minWidth: '70px', display: 'inline-block' }}>
            {new Date(L.timestamp).toLocaleTimeString([], {hour12: false})}
          </span>
          <span style={{ minWidth: '90px', color: getTypeColor(L.type), fontWeight: 'bold' }}>{L.type}</span>
          <span style={{ color: '#fb7185', flex: 1 }}>{L.ip}</span>
          <span style={{ color: 'var(--text-muted)', flex: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
             {L.endpoint || L.user_agent || L.user}
          </span>
          {L.status && (
            <span style={{ 
              background: L.status === 'SUCCESS' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
              color: L.status === 'SUCCESS' ? '#10b981' : '#ef4444',
              padding: '2px 6px',
              borderRadius: '4px',
              fontSize: '0.7rem',
              fontWeight: 'bold'
            }}>
              {L.status}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
