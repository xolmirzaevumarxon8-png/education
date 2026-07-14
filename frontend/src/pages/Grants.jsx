import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Modal from '../components/Modal';

const Grants = () => {
  const [grants, setGrants] = useState([
    { id: 1, student: "Muhammadali Karimov", type: "100% Grant", period: "6 oy", status: "Aktiv" },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ student: '', type: '', period: '', status: 'Aktiv' });

  const handleAdd = () => {
    setGrants([...grants, { ...formData, id: Date.now() }]);
    setIsModalOpen(false);
    setFormData({ student: '', type: '', period: '', status: 'Aktiv' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Grantlar</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><Plus size={18} /> Grant ajratish</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Talaba</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Turi</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Muddat</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Holat</th>
            </tr>
          </thead>
          <tbody>
            {grants.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 500 }}>{item.student}</td>
                <td style={{ padding: '16px' }}>{item.type}</td>
                <td style={{ padding: '16px' }}>{item.period}</td>
                <td style={{ padding: '16px' }}>
                  <span style={{ 
                    padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 600,
                    backgroundColor: '#dcfce7', color: '#16a34a'
                  }}>{item.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Grant ajratish" onSubmit={handleAdd}>
        <div className="input-group">
          <label className="input-label">Talaba</label>
          <input type="text" className="input-field" required value={formData.student} onChange={e => setFormData({...formData, student: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Grant turi</label>
          <input type="text" className="input-field" required value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Muddati</label>
          <input type="text" className="input-field" required value={formData.period} onChange={e => setFormData({...formData, period: e.target.value})} />
        </div>
      </Modal>
    </div>
  );
};

export default Grants;
