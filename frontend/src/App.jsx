import React, { useState, useEffect } from 'react';
import LiveFeed from './components/LiveFeed';
import ThreatMatrix from './components/ThreatMatrix';
import AlertGrid from './components/AlertGrid';
import './index.css';

function App() {
  const [logs, setLogs] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8000/ws/alerts');

    ws.onopen = () => {
      setConnected(true);
      console.log('Connected to SIEM Backend');
    };

    ws.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        if (message.type === 'SYNC_ALERTS') {
          setAlerts(message.data);
        } else if (message.type === 'SYNC_LOGS') {
          setLogs(message.data);
        } else if (message.type === 'NEW_ALERT') {
          setAlerts((prev) => [message.data, ...prev].slice(0, 50));
        } else if (message.type === 'NEW_LOG') {
          setLogs((prev) => [message.data, ...prev].slice(0, 100));
        }
      } catch (e) {
        console.error("Failed to parse websocket message", e);
      }
    };

    ws.onclose = () => {
      setConnected(false);
      console.log('Disconnected from SIEM Backend');
    };

    return () => ws.close();
  }, []);

  const triggerSimulation = async () => {
    try {
      await fetch('http://localhost:8000/api/simulate', { method: 'POST' });
    } catch (e) {
      console.error('Failed to start simulation', e);
    }
  };

  return (
    <div style={{ padding: '20px', minHeight: '100vh', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--panel-border)', paddingBottom: '15px' }}>
        <div>
          <h1 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.8rem', fontWeight: '600' }}>SIEM Threat Detection System</h1>
          <p style={{ margin: '5px 0 0 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>Real-time Security Operations Center</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ 
              width: '10px', height: '10px', borderRadius: '50%', 
              background: connected ? '#10b981' : '#ef4444',
              boxShadow: connected ? '0 0 10px #10b981' : '0 0 10px #ef4444'
            }}></div>
            <span style={{ color: connected ? '#10b981' : '#ef4444', fontWeight: '500', fontSize: '0.9rem' }}>
              {connected ? 'System Online' : 'System Offline'}
            </span>
          </div>
          <button 
            onClick={triggerSimulation}
            style={{ 
              padding: '10px 20px', 
              background: 'var(--accent-blue)', 
              color: 'white', 
              border: 'none', 
              borderRadius: '6px', 
              cursor: 'pointer',
              fontWeight: '600',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-1px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            Trigger Simulation
          </button>
        </div>
      </header>

      <div style={{ display: 'flex', gap: '20px', height: '420px', flexShrink: 0 }}>
        {/* Left Column: Live Feed */}
        <div style={{ flex: 1, background: 'var(--bg-panel)', border: '1px solid var(--panel-border)', borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h2 style={{ fontSize: '1.2rem', margin: 0, color: 'var(--text-main)', fontWeight: '600' }}>Live Network Feed</h2>
            <span style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-blue)', padding: '4px 10px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' }}>
              {logs.length} Events
            </span>
          </div>
          <LiveFeed logs={logs} />
        </div>

        {/* Right Column: Threat Matrix */}
        <div style={{ flex: 1, background: 'var(--bg-panel)', border: '1px solid var(--panel-border)', borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h2 style={{ fontSize: '1.2rem', margin: 0, color: 'var(--text-main)', fontWeight: '600' }}>Threat Matrix</h2>
            <span style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--severity-crit)', padding: '4px 10px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' }}>
              {alerts.length} Alerts
            </span>
          </div>
          <ThreatMatrix alerts={alerts} />
        </div>
      </div>

      {/* Bottom Row: Alert Grid */}
      <div style={{ background: 'var(--bg-panel)', border: '1px solid var(--panel-border)', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
        <h2 style={{ fontSize: '1.2rem', margin: '0 0 15px 0', color: 'var(--text-main)', fontWeight: '600' }}>Detected Alerts Log</h2>
        <AlertGrid alerts={alerts} />
      </div>
    </div>
  );
}

export default App;
