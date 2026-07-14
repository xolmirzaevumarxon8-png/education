import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Modal from '../components/Modal';

const CallLogs = () => {
  const [logs, setLogs] = useState([
    { id: 1, caller: "+998 90 123 45 67", receiver: "Admin", duration: "02:30", status: "Qabul qilingan", date: "01.07.2024 10:00" },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ caller: '', receiver: '', duration: '', status: 'Qabul qilingan', date: '' });

  const handleAdd = () => {
    setLogs([...logs, { ...formData, id: Date.now() }]);
    setIsModalOpen(false);
    setFormData({ caller: '', receiver: '', duration: '', status: 'Qabul qilingan', date: '' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Qo'ng'iroqlar tarixi</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><Plus size={18} /> Qo'ng'iroq qo'shish</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Raqam</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Qabul qiluvchi</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Vaqti</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Holati</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Sana</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 500 }}>{item.caller}</td>
                <td style={{ padding: '16px' }}>{item.receiver}</td>
                <td style={{ padding: '16px' }}>{item.duration}</td>
                <td style={{ padding: '16px' }}>
                  <span style={{ 
                    padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 600,
                    backgroundColor: item.status === 'Qabul qilingan' ? '#dcfce7' : '#fee2e2',
                    color: item.status === 'Qabul qilingan' ? '#16a34a' : '#ef4444'
                  }}>{item.status}</span>
                </td>
                <td style={{ padding: '16px' }}>{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Qo'ng'iroq qo'shish" onSubmit={handleAdd}>
        <div className="input-group">
          <label className="input-label">Qo'ng'iroq qiluvchi raqam</label>
          <input type="text" className="input-field" required value={formData.caller} onChange={e => setFormData({...formData, caller: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Qabul qiluvchi</label>
          <input type="text" className="input-field" required value={formData.receiver} onChange={e => setFormData({...formData, receiver: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Davomiyligi</label>
          <input type="text" className="input-field" required value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Holati</label>
          <select className="input-field" required value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
            <option value="Qabul qilingan">Qabul qilingan</option>
            <option value="O'tkazib yuborilgan">O'tkazib yuborilgan</option>
          </select>
        </div>
        <div className="input-group">
          <label className="input-label">Sana</label>
          <input type="datetime-local" className="input-field" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
        </div>
      </Modal>
    </div>
  );
};

export default CallLogs;
