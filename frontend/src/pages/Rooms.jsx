import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Modal from '../components/Modal';

const Rooms = () => {
  const [rooms, setRooms] = useState([
    { id: 1, name: "1-Xona", capacity: 20, status: "Bo'sh" },
    { id: 2, name: "IT Lab", capacity: 15, status: "Band" },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', capacity: '', status: "Bo'sh" });

  const handleAdd = () => {
    setRooms([...rooms, { ...formData, id: Date.now() }]);
    setIsModalOpen(false);
    setFormData({ name: '', capacity: '', status: "Bo'sh" });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Xonalar</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><Plus size={18} /> Xona qo'shish</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Xona nomi</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Sig'imi</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Holati</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((r) => (
              <tr key={r.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 500 }}>{r.name}</td>
                <td style={{ padding: '16px' }}>{r.capacity} kishi</td>
                <td style={{ padding: '16px' }}>{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Xona qo'shish" onSubmit={handleAdd}>
        <div className="input-group">
          <label className="input-label">Xona nomi/raqami</label>
          <input type="text" className="input-field" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">O'quvchi sig'imi</label>
          <input type="number" className="input-field" required value={formData.capacity} onChange={e => setFormData({...formData, capacity: e.target.value})} />
        </div>
      </Modal>
    </div>
  );
};

export default Rooms;
