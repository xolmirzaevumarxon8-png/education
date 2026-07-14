import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Modal from '../components/Modal';

const Groups = () => {
  const [groups, setGroups] = useState([
    { id: 1, name: "IELTS Morning", course: "IELTS", teacher: "Abdulaziz Karimov", start: "01.06.2024", end: "01.09.2024", status: "Aktiv" },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', course: '', teacher: '', start: '', end: '', status: 'Aktiv' });

  const handleAdd = () => {
    setGroups([...groups, { ...formData, id: Date.now() }]);
    setIsModalOpen(false);
    setFormData({ name: '', course: '', teacher: '', start: '', end: '', status: 'Aktiv' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Guruhlar</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><Plus size={18} /> Guruh qo'shish</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Guruh nomi</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Kurs</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>O'qituvchi</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Boshlanish</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Tugash</th>
            </tr>
          </thead>
          <tbody>
            {groups.map((group) => (
              <tr key={group.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 500, color: 'var(--primary)' }}>{group.name}</td>
                <td style={{ padding: '16px' }}>{group.course}</td>
                <td style={{ padding: '16px' }}>{group.teacher}</td>
                <td style={{ padding: '16px' }}>{group.start}</td>
                <td style={{ padding: '16px' }}>{group.end}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Guruh yaratish" onSubmit={handleAdd}>
        <div className="input-group">
          <label className="input-label">Guruh nomi</label>
          <input type="text" className="input-field" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Kurs</label>
          <input type="text" className="input-field" required value={formData.course} onChange={e => setFormData({...formData, course: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">O'qituvchi</label>
          <input type="text" className="input-field" required value={formData.teacher} onChange={e => setFormData({...formData, teacher: e.target.value})} />
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <div className="input-group" style={{ flex: 1 }}>
            <label className="input-label">Boshlanish</label>
            <input type="date" className="input-field" required value={formData.start} onChange={e => setFormData({...formData, start: e.target.value})} />
          </div>
          <div className="input-group" style={{ flex: 1 }}>
            <label className="input-label">Tugash</label>
            <input type="date" className="input-field" required value={formData.end} onChange={e => setFormData({...formData, end: e.target.value})} />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Groups;
