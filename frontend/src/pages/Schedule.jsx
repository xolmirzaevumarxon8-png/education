import React from 'react';

const Schedule = () => {
  const schedule = [
    { time: "09:00 - 10:30", monday: "IELTS Morning", tuesday: "", wednesday: "IELTS Morning", thursday: "", friday: "IELTS Morning", saturday: "" },
    { time: "11:00 - 12:30", monday: "", tuesday: "SAT Morning", wednesday: "", thursday: "SAT Morning", friday: "", saturday: "SAT Morning" },
    { time: "14:00 - 15:30", monday: "IT Foundation", tuesday: "", wednesday: "IT Foundation", thursday: "", friday: "IT Foundation", saturday: "" },
    { time: "16:00 - 17:30", monday: "", tuesday: "CEFR Evening", wednesday: "", thursday: "CEFR Evening", friday: "", saturday: "CEFR Evening" },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: '24px' }}>Dars jadvali</h2>
      
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Vaqt</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Dushanba</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Seshanba</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Chorshanba</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Payshanba</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Juma</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Shanba</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((row, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 600, borderRight: '1px solid var(--border)' }}>{row.time}</td>
                <td style={{ padding: '16px' }}>
                  {row.monday && <div style={{ backgroundColor: '#e0e7ff', color: '#4338ca', padding: '8px', borderRadius: '4px', fontSize: '13px' }}>{row.monday}</div>}
                </td>
                <td style={{ padding: '16px' }}>
                  {row.tuesday && <div style={{ backgroundColor: '#dcfce7', color: '#16a34a', padding: '8px', borderRadius: '4px', fontSize: '13px' }}>{row.tuesday}</div>}
                </td>
                <td style={{ padding: '16px' }}>
                  {row.wednesday && <div style={{ backgroundColor: '#e0e7ff', color: '#4338ca', padding: '8px', borderRadius: '4px', fontSize: '13px' }}>{row.wednesday}</div>}
                </td>
                <td style={{ padding: '16px' }}>
                  {row.thursday && <div style={{ backgroundColor: '#dcfce7', color: '#16a34a', padding: '8px', borderRadius: '4px', fontSize: '13px' }}>{row.thursday}</div>}
                </td>
                <td style={{ padding: '16px' }}>
                  {row.friday && <div style={{ backgroundColor: '#e0e7ff', color: '#4338ca', padding: '8px', borderRadius: '4px', fontSize: '13px' }}>{row.friday}</div>}
                </td>
                <td style={{ padding: '16px' }}>
                  {row.saturday && <div style={{ backgroundColor: '#dcfce7', color: '#16a34a', padding: '8px', borderRadius: '4px', fontSize: '13px' }}>{row.saturday}</div>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Schedule;
