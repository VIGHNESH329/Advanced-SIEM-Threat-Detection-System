import React from 'react';
import { AlertTriangle, AlertCircle, AlertOctagon } from 'lucide-react';

export default function AlertGrid({ alerts }) {
  const getSeverityIcon = (sev) => {
    switch (sev.toUpperCase()) {
      case 'CRITICAL': return <AlertOctagon size={16} color="var(--severity-crit)" />;
      case 'HIGH': return <AlertTriangle size={16} color="var(--severity-high)" />;
      case 'MEDIUM': return <AlertCircle size={16} color="var(--severity-med)" />;
      case 'LOW': default: return <AlertCircle size={16} color="var(--severity-low)" />;
    }
  };

  const getSeverityColor = (sev) => {
    switch (sev.toUpperCase()) {
      case 'CRITICAL': return '#fca5a5';
      case 'HIGH': return '#fca5a5';
      case 'MEDIUM': return '#fcd34d';
      case 'LOW': default: return '#93c5fd';
    }
  };

  if (!alerts || alerts.length === 0) {
    return <div style={{ color: 'var(--text-muted)', fontStyle: 'italic', padding: '20px' }}>Awaiting events...</div>;
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid var(--panel-border)', color: 'var(--text-muted)' }}>
            <th style={{ padding: '12px 8px', fontWeight: '500' }}>Timestamp</th>
            <th style={{ padding: '12px 8px', fontWeight: '500' }}>Severity</th>
            <th style={{ padding: '12px 8px', fontWeight: '500' }}>Rule Triggered</th>
            <th style={{ padding: '12px 8px', fontWeight: '500' }}>Source IP</th>
            <th style={{ padding: '12px 8px', fontWeight: '500' }}>MITRE ATT&CK</th>
          </tr>
        </thead>
        <tbody>
          {alerts.map((a, i) => (
            <tr key={a.id || i} className="animate-slide-in" style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
              <td style={{ padding: '12px 8px', fontFamily: 'JetBrains Mono, monospace' }}>{new Date(a.timestamp).toLocaleTimeString()}</td>
              <td style={{ padding: '12px 8px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: getSeverityColor(a.severity), fontWeight: 600 }}>
                  {getSeverityIcon(a.severity)} {a.severity}
                </span>
              </td>
              <td style={{ padding: '12px 8px' }}>{a.title}</td>
              <td style={{ padding: '12px 8px', fontFamily: 'JetBrains Mono, monospace', color: 'var(--accent-cyan)' }}>{a.source_ip}</td>
              <td style={{ padding: '12px 8px' }}>
                <span style={{ background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  {a.mitre_id} - {a.mitre_tactic}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
