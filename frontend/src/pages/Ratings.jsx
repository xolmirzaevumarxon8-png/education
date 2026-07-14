import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Modal from '../components/Modal';

const Ratings = () => {
  const [data, setData] = useState([
    { id: 1, name: "Muhammadali Karimov", homework: 9, quiz: 10, speaking: 8, listening: 9, total: 36 },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', homework: 0, quiz: 0, speaking: 0, listening: 0 });

  const handleAdd = () => {
    const total = Number(formData.homework) + Number(formData.quiz) + Number(formData.speaking) + Number(formData.listening);
    setData([...data, { ...formData, total, id: Date.now() }]);
    setIsModalOpen(false);
    setFormData({ name: '', homework: 0, quiz: 0, speaking: 0, listening: 0 });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Baholar (Ratings)</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><Plus size={18} /> Baho kiritish</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', fontWeight: 600, textAlign: 'left' }}>Talaba</th>
              <th style={{ padding: '16px', fontWeight: 600 }}>Uy ishi</th>
              <th style={{ padding: '16px', fontWeight: 600 }}>Quiz</th>
              <th style={{ padding: '16px', fontWeight: 600 }}>Speaking</th>
              <th style={{ padding: '16px', fontWeight: 600 }}>Listening</th>
              <th style={{ padding: '16px', fontWeight: 600 }}>Jami ball</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', textAlign: 'left', fontWeight: 500 }}>{item.name}</td>
                <td style={{ padding: '16px' }}>{item.homework}</td>
                <td style={{ padding: '16px' }}>{item.quiz}</td>
                <td style={{ padding: '16px' }}>{item.speaking}</td>
                <td style={{ padding: '16px' }}>{item.listening}</td>
                <td style={{ padding: '16px', fontWeight: 'bold', color: 'var(--primary)' }}>{item.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Baho kiritish" onSubmit={handleAdd}>
        <div className="input-group">
          <label className="input-label">Talaba</label>
          <input type="text" className="input-field" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="input-group">
            <label className="input-label">Uy ishi</label>
            <input type="number" className="input-field" required value={formData.homework} onChange={e => setFormData({...formData, homework: e.target.value})} />
          </div>
          <div className="input-group">
            <label className="input-label">Quiz</label>
            <input type="number" className="input-field" required value={formData.quiz} onChange={e => setFormData({...formData, quiz: e.target.value})} />
          </div>
          <div className="input-group">
            <label className="input-label">Speaking</label>
            <input type="number" className="input-field" required value={formData.speaking} onChange={e => setFormData({...formData, speaking: e.target.value})} />
          </div>
          <div className="input-group">
            <label className="input-label">Listening</label>
            <input type="number" className="input-field" required value={formData.listening} onChange={e => setFormData({...formData, listening: e.target.value})} />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Ratings;
