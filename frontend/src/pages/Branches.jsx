import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Modal from '../components/Modal';

const Branches = () => {
  const [branches, setBranches] = useState([
    { id: 1, name: "Tashkent Center", address: "Toshkent, Chilonzor", phone: "+998 90 123 45 67", status: "Aktiv" },
    { id: 2, name: "Samarkand Branch", address: "Samarqand", phone: "+998 93 123 45 67", status: "Aktiv" },
    { id: 3, name: "Bukhara Branch", address: "Buxoro", phone: "+998 97 123 45 67", status: "Aktiv" },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', address: '', phone: '', status: 'Aktiv' });

  const handleAdd = () => {
    const newBranch = { ...formData, id: Date.now() };
    setBranches([...branches, newBranch]);
    setIsModalOpen(false);
    setFormData({ name: '', address: '', phone: '', status: 'Aktiv' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Filiallar</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><Plus size={18} /> Filial qo'shish</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Nomi</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Manzil</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Telefon</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Holat</th>
            </tr>
          </thead>
          <tbody>
            {branches.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 500, color: 'var(--primary)' }}>{item.name}</td>
                <td style={{ padding: '16px' }}>{item.address}</td>
                <td style={{ padding: '16px' }}>{item.phone}</td>
                <td style={{ padding: '16px' }}>
                  <span style={{ 
                    padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 600,
                    backgroundColor: item.status === 'Aktiv' ? '#dcfce7' : '#fee2e2',
                    color: item.status === 'Aktiv' ? '#16a34a' : '#ef4444'
                  }}>{item.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Yangi filial qo'shish" onSubmit={handleAdd}>
        <div className="input-group">
          <label className="input-label">Filial nomi</label>
          <input type="text" className="input-field" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Manzil</label>
          <input type="text" className="input-field" required value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Telefon raqam</label>
          <input type="text" className="input-field" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Holati</label>
          <select className="input-field" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
            <option value="Aktiv">Aktiv</option>
            <option value="Nofaol">Nofaol</option>
          </select>
        </div>
      </Modal>
    </div>
  );
};

export default Branches;
