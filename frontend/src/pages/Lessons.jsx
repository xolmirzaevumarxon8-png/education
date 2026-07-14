import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Modal from '../components/Modal';

const Lessons = () => {
  const [lessons, setLessons] = useState([
    { id: 1, group: "IELTS Morning", topic: "Present Simple", date: "01.07.2024", homework: "Workbook pg 12" },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ group: '', topic: '', date: '', homework: '' });

  const handleAdd = () => {
    setLessons([...lessons, { ...formData, id: Date.now() }]);
    setIsModalOpen(false);
    setFormData({ group: '', topic: '', date: '', homework: '' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Darslar ro'yxati</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><Plus size={18} /> Dars qo'shish</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Guruh</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Mavzu</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Sana</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Uy ishi</th>
            </tr>
          </thead>
          <tbody>
            {lessons.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 500 }}>{item.group}</td>
                <td style={{ padding: '16px' }}>{item.topic}</td>
                <td style={{ padding: '16px' }}>{item.date}</td>
                <td style={{ padding: '16px' }}>{item.homework}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Yangi dars qo'shish" onSubmit={handleAdd}>
        <div className="input-group">
          <label className="input-label">Guruh</label>
          <input type="text" className="input-field" required value={formData.group} onChange={e => setFormData({...formData, group: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Mavzu</label>
          <input type="text" className="input-field" required value={formData.topic} onChange={e => setFormData({...formData, topic: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Sana</label>
          <input type="date" className="input-field" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Uy ishi</label>
          <input type="text" className="input-field" required value={formData.homework} onChange={e => setFormData({...formData, homework: e.target.value})} />
        </div>
      </Modal>
    </div>
  );
};

export default Lessons;
