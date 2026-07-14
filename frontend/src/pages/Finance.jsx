import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Modal from '../components/Modal';

const Finance = () => {
  const [finances, setFinances] = useState([
    { id: 1, type: "Kirim", amount: "5 000 000 so'm", description: "Oylik to'lovlar tushumi", date: "01.07.2024" },
    { id: 2, type: "Chiqim", amount: "2 000 000 so'm", description: "Ijara to'lovi", date: "02.07.2024" },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ type: 'Kirim', amount: '', description: '', date: '' });

  const handleAdd = () => {
    setFinances([...finances, { ...formData, id: Date.now() }]);
    setIsModalOpen(false);
    setFormData({ type: 'Kirim', amount: '', description: '', date: '' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Moliya (Kirim-Chiqim)</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><Plus size={18} /> Kirim/Chiqim qo'shish</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Turi</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Summa</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Izoh</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Sana</th>
            </tr>
          </thead>
          <tbody>
            {finances.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 600, color: item.type === 'Kirim' ? '#16a34a' : '#ef4444' }}>{item.type}</td>
                <td style={{ padding: '16px', fontWeight: 'bold' }}>{item.amount}</td>
                <td style={{ padding: '16px' }}>{item.description}</td>
                <td style={{ padding: '16px' }}>{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Moliya ma'lumoti qo'shish" onSubmit={handleAdd}>
        <div className="input-group">
          <label className="input-label">Turi</label>
          <select className="input-field" required value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
            <option value="Kirim">Kirim</option>
            <option value="Chiqim">Chiqim</option>
          </select>
        </div>
        <div className="input-group">
          <label className="input-label">Summa</label>
          <input type="text" className="input-field" required value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Izoh</label>
          <input type="text" className="input-field" required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Sana</label>
          <input type="date" className="input-field" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
        </div>
      </Modal>
    </div>
  );
};

export default Finance;
