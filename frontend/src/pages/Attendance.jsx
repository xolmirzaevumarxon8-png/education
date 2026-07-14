import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Modal from '../components/Modal';

const Attendance = () => {
  const [data, setData] = useState([
    { id: 1, name: "Muhammadali Karimov", date: "01.07.2026", status: "Keldi" },
    { id: 2, name: "Asalxon Karimova", date: "01.07.2026", status: "Keldi" },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', date: '', status: 'Keldi' });

  const handleAdd = () => {
    setData([...data, { ...formData, id: Date.now() }]);
    setIsModalOpen(false);
    setFormData({ name: '', date: '', status: 'Keldi' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Davomat (Attendance)</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><Plus size={18} /> Davomat olish</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', fontWeight: 600 }}>Talaba</th>
              <th style={{ padding: '16px', fontWeight: 600 }}>Sana</th>
              <th style={{ padding: '16px', fontWeight: 600 }}>Holat</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px' }}>{item.name}</td>
                <td style={{ padding: '16px' }}>{item.date}</td>
                <td style={{ padding: '16px' }}>
                  <span style={{ 
                    padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 600,
                    backgroundColor: item.status === 'Keldi' ? '#dcfce7' : '#fef3c7',
                    color: item.status === 'Keldi' ? '#16a34a' : '#d97706'
                  }}>{item.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Davomat olish" onSubmit={handleAdd}>
        <div className="input-group">
          <label className="input-label">Talaba</label>
          <input type="text" className="input-field" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Sana</label>
          <input type="date" className="input-field" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Holat</label>
          <select className="input-field" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
            <option value="Keldi">Keldi</option>
            <option value="Sababli">Sababli</option>
            <option value="Kelmay qoldi">Kelmay qoldi</option>
          </select>
        </div>
      </Modal>
    </div>
  );
};

export default Attendance;
