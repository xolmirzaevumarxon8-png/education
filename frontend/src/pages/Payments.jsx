import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Modal from '../components/Modal';

const Payments = () => {
  const [payments, setPayments] = useState([
    { id: 1, student: "Muhammadali Karimov", date: "01.07.2026", amount: "2 500 000 so'm", type: "Click", status: "To'landi" },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ student: '', date: '', amount: '', type: 'Naqd', status: "To'landi" });

  const handleAdd = () => {
    setPayments([...payments, { ...formData, id: Date.now() }]);
    setIsModalOpen(false);
    setFormData({ student: '', date: '', amount: '', type: 'Naqd', status: "To'landi" });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>To'lovlar tarixi</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><Plus size={18} /> To'lov qabul qilish</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>ID</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Talaba</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Sana</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Summa</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>To'lov turi</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Holat</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px' }}>#{p.id}</td>
                <td style={{ padding: '16px', fontWeight: 500 }}>{p.student}</td>
                <td style={{ padding: '16px' }}>{p.date}</td>
                <td style={{ padding: '16px', fontWeight: 600 }}>{p.amount}</td>
                <td style={{ padding: '16px' }}>{p.type}</td>
                <td style={{ padding: '16px' }}>
                  <span style={{ 
                    padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 600,
                    backgroundColor: p.status === "To'landi" ? '#dcfce7' : '#fef3c7',
                    color: p.status === "To'landi" ? '#16a34a' : '#d97706'
                  }}>{p.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="To'lov qabul qilish" onSubmit={handleAdd}>
        <div className="input-group">
          <label className="input-label">Talaba</label>
          <input type="text" className="input-field" required value={formData.student} onChange={e => setFormData({...formData, student: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Summa</label>
          <input type="text" className="input-field" required value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Turi</label>
          <select className="input-field" required value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
            <option value="Naqd">Naqd</option>
            <option value="Click">Click</option>
            <option value="Payme">Payme</option>
          </select>
        </div>
        <div className="input-group">
          <label className="input-label">Sana</label>
          <input type="date" className="input-field" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
        </div>
      </Modal>
    </div>
  );
};

export default Payments;
