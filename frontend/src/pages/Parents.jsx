import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Modal from '../components/Modal';

const Parents = () => {
  const [parents, setParents] = useState([
    { id: 1, name: "Aliyev Vohid", phone: "+998 90 999 88 77", student: "Muhammadali Karimov" },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', student: '' });

  const handleAdd = () => {
    setParents([...parents, { ...formData, id: Date.now() }]);
    setIsModalOpen(false);
    setFormData({ name: '', phone: '', student: '' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Ota-onalar</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><Plus size={18} /> Qo'shish</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>F.I.SH</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Telefon</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Farzandi (Talaba)</th>
            </tr>
          </thead>
          <tbody>
            {parents.map((p) => (
              <tr key={p.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 500 }}>{p.name}</td>
                <td style={{ padding: '16px' }}>{p.phone}</td>
                <td style={{ padding: '16px' }}>{p.student}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Ota-ona qo'shish" onSubmit={handleAdd}>
        <div className="input-group">
          <label className="input-label">F.I.SH</label>
          <input type="text" className="input-field" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Telefon</label>
          <input type="text" className="input-field" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Farzandi (Talaba)</label>
          <input type="text" className="input-field" required value={formData.student} onChange={e => setFormData({...formData, student: e.target.value})} />
        </div>
      </Modal>
    </div>
  );
};

export default Parents;
