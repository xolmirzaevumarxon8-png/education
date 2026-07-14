import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Modal from '../components/Modal';

const Teachers = () => {
  const [teachers, setTeachers] = useState([
    { id: 1, name: "Abdulaziz Karimov", subject: "IELTS", phone: "+998 90 123 45 67", salary: "5 000 000 so'm", status: "Aktiv" },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', subject: '', phone: '', salary: '', status: 'Aktiv' });

  const handleAdd = () => {
    setTeachers([...teachers, { ...formData, id: Date.now() }]);
    setIsModalOpen(false);
    setFormData({ name: '', subject: '', phone: '', salary: '', status: 'Aktiv' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>O'qituvchilar</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><Plus size={18} /> O'qituvchi qo'shish</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>F.I.SH</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Fan</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Telefon</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Oylik</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((t) => (
              <tr key={t.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 500 }}>{t.name}</td>
                <td style={{ padding: '16px' }}>{t.subject}</td>
                <td style={{ padding: '16px' }}>{t.phone}</td>
                <td style={{ padding: '16px' }}>{t.salary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="O'qituvchi qo'shish" onSubmit={handleAdd}>
        <div className="input-group">
          <label className="input-label">F.I.SH</label>
          <input type="text" className="input-field" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Fan / Kurs</label>
          <input type="text" className="input-field" required value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Telefon</label>
          <input type="text" className="input-field" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Oylik/Foiz</label>
          <input type="text" className="input-field" required value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} />
        </div>
      </Modal>
    </div>
  );
};

export default Teachers;
