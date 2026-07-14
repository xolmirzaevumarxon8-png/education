import React from 'react';

const Reports = () => {
  return (
    <div>
      <h2 style={{ marginBottom: '24px' }}>Hisobotlar (Reports)</h2>
      <div className="card">
        <h3>Moliya statistikasi</h3>
        <div style={{ height: '300px', display: 'flex', alignItems: 'flex-end', gap: '20px', marginTop: '20px', borderBottom: '1px solid var(--border)' }}>
          {/* Dummy Bar Chart */}
          <div style={{ width: '40px', height: '40%', backgroundColor: 'var(--primary)', borderRadius: '4px 4px 0 0' }}></div>
          <div style={{ width: '40px', height: '70%', backgroundColor: 'var(--primary)', borderRadius: '4px 4px 0 0' }}></div>
          <div style={{ width: '40px', height: '50%', backgroundColor: 'var(--primary)', borderRadius: '4px 4px 0 0' }}></div>
          <div style={{ width: '40px', height: '90%', backgroundColor: 'var(--primary)', borderRadius: '4px 4px 0 0' }}></div>
          <div style={{ width: '40px', height: '60%', backgroundColor: 'var(--primary)', borderRadius: '4px 4px 0 0' }}></div>
        </div>
        <div style={{ display: 'flex', gap: '30px', marginTop: '10px', color: 'var(--text-muted)' }}>
          <span>Yanvar</span>
          <span>Fevral</span>
          <span>Mart</span>
          <span>Aprel</span>
          <span>May</span>
        </div>
      </div>
    </div>
  );
};

export default Reports;
