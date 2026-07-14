import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Modal from '../components/Modal';

const Discounts = () => {
  const [discounts, setDiscounts] = useState([
    { id: 1, student: "Asalxon Karimova", amount: "10%", reason: "A'lochi", status: "Tasdiqlangan" },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ student: '', amount: '', reason: '', status: 'Tasdiqlangan' });

  const handleAdd = () => {
    setDiscounts([...discounts, { ...formData, id: Date.now() }]);
    setIsModalOpen(false);
    setFormData({ student: '', amount: '', reason: '', status: 'Tasdiqlangan' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Chegirmalar</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><Plus size={18} /> Chegirma qo'shish</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Talaba</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Miqdor</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Sabab</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Holati</th>
            </tr>
          </thead>
          <tbody>
            {discounts.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 500 }}>{item.student}</td>
                <td style={{ padding: '16px' }}>{item.amount}</td>
                <td style={{ padding: '16px' }}>{item.reason}</td>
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

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Chegirma kiritish" onSubmit={handleAdd}>
        <div className="input-group">
          <label className="input-label">Talaba</label>
          <input type="text" className="input-field" required value={formData.student} onChange={e => setFormData({...formData, student: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Miqdor (Summa yoki %)</label>
          <input type="text" className="input-field" required value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Sabab</label>
          <input type="text" className="input-field" required value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})} />
        </div>
      </Modal>
    </div>
  );
};

export default Discounts;
