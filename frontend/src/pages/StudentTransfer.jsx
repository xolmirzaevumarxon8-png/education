import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Modal from '../components/Modal';

const StudentTransfer = () => {
  const [transfers, setTransfers] = useState([
    { id: 1, student: "Madina Rahimova", from: "IELTS Morning", to: "IELTS Evening", date: "05.07.2024" },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ student: '', from: '', to: '', date: '' });

  const handleAdd = () => {
    setTransfers([...transfers, { ...formData, id: Date.now() }]);
    setIsModalOpen(false);
    setFormData({ student: '', from: '', to: '', date: '' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Talabani guruhdan o'tkazish</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><Plus size={18} /> Ko'chirish</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Talaba</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Eski guruh</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Yangi guruh</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Sana</th>
            </tr>
          </thead>
          <tbody>
            {transfers.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 500 }}>{item.student}</td>
                <td style={{ padding: '16px' }}>{item.from}</td>
                <td style={{ padding: '16px', color: 'var(--primary)', fontWeight: 600 }}>{item.to}</td>
                <td style={{ padding: '16px' }}>{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Boshqa guruhga ko'chirish" onSubmit={handleAdd}>
        <div className="input-group">
          <label className="input-label">Talaba</label>
          <input type="text" className="input-field" required value={formData.student} onChange={e => setFormData({...formData, student: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Eski guruh</label>
          <input type="text" className="input-field" required value={formData.from} onChange={e => setFormData({...formData, from: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Yangi guruh</label>
          <input type="text" className="input-field" required value={formData.to} onChange={e => setFormData({...formData, to: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Sana</label>
          <input type="date" className="input-field" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
        </div>
      </Modal>
    </div>
  );
};

export default StudentTransfer;
