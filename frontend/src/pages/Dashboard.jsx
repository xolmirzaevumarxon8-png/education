import React from 'react';
import { Users, Building2, BookOpen, GraduationCap } from 'lucide-react';

const StatCard = ({ title, value, icon, color }) => (
  <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
    <div style={{ 
      width: '60px', 
      height: '60px', 
      borderRadius: '12px', 
      backgroundColor: `${color}15`, 
      color: color,
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center' 
    }}>
      {icon}
    </div>
    <div>
      <div style={{ color: 'var(--text-muted)', fontSize: '14px', fontWeight: 500 }}>{title}</div>
      <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--text-main)' }}>{value}</div>
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div>
      <h2 style={{ marginBottom: '24px' }}>Bosh sahifa (Dashboard)</h2>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
        gap: '24px',
        marginBottom: '24px'
      }}>
        <StatCard title="Jami Talabalar" value="1,248" icon={<GraduationCap size={32} />} color="#6366f1" />
        <StatCard title="Aktiv Guruhlar" value="28" icon={<Users size={32} />} color="#22c55e" />
        <StatCard title="O'qituvchilar" value="24" icon={<BookOpen size={32} />} color="#f59e0b" />
        <StatCard title="Filiallar" value="6" icon={<Building2 size={32} />} color="#ec4899" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div className="card">
          <h3 style={{ marginBottom: '16px' }}>Oxirgi to'lovlar</h3>
          <p style={{ color: 'var(--text-muted)' }}>Tez kunda jadval qo'shiladi...</p>
        </div>
        <div className="card">
          <h3 style={{ marginBottom: '16px' }}>Davomat statistikasi</h3>
          <p style={{ color: 'var(--text-muted)' }}>Tez kunda chart qo'shiladi...</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
