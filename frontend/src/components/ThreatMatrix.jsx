import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export default function ThreatMatrix({ alerts }) {
  // Aggregate alerts by severity
  const data = useMemo(() => {
    if (!alerts || alerts.length === 0) return [];
    const counts = alerts.reduce((acc, alert) => {
      acc[alert.severity] = (acc[alert.severity] || 0) + 1;
      return acc;
    }, {});
    
    return [
      { name: 'CRITICAL', value: counts['CRITICAL'] || 0, color: 'var(--severity-crit)' },
      { name: 'HIGH', value: counts['HIGH'] || 0, color: 'var(--severity-high)' },
      { name: 'MEDIUM', value: counts['MEDIUM'] || 0, color: 'var(--severity-med)' },
      { name: 'LOW', value: counts['LOW'] || 0, color: 'var(--severity-low)' }
    ].filter(d => d.value > 0);
  }, [alerts]);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      {data.length === 0 ? (
        <div style={{ margin: 'auto', color: 'var(--text-muted)' }}>No alerts detected yet.</div>
      ) : (
        <div style={{ flex: 1, minHeight: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                stroke="rgba(0,0,0,0)"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--bg-dark)', borderColor: 'var(--panel-border)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--text-main)' }}
              />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
      
      <div style={{ marginTop: '20px' }}>
        <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '10px' }}>Recent Suspect IPs</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {[...new Set(alerts.map(a => a.source_ip))].slice(0, 10).map((ip, i) => (
             <div key={i} style={{ padding: '4px 8px', background: 'rgba(239, 68, 68, 0.1)', color: '#fca5a5', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '4px', fontSize: '0.8rem', fontFamily: 'JetBrains Mono' }}>
               {ip}
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}
