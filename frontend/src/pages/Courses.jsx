import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Modal from '../components/Modal';

const Courses = () => {
  const [courses, setCourses] = useState([
    { id: 1, name: "IELTS", duration: "3 oy", price: "2 500 000 so'm", status: "Aktiv" },
    { id: 2, name: "CEFR", duration: "6 oy", price: "1 800 000 so'm", status: "Aktiv" },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', duration: '', price: '', status: 'Aktiv' });

  const handleAdd = () => {
    setCourses([...courses, { ...formData, id: Date.now() }]);
    setIsModalOpen(false);
    setFormData({ name: '', duration: '', price: '', status: 'Aktiv' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Kurslar</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><Plus size={18} /> Kurs qo'shish</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Kurs nomi</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Davomiyligi</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Narxi</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Holati</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 500 }}>{course.name}</td>
                <td style={{ padding: '16px' }}>{course.duration}</td>
                <td style={{ padding: '16px', fontWeight: 500 }}>{course.price}</td>
                <td style={{ padding: '16px' }}>
                  <span style={{ 
                    padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 600,
                    backgroundColor: course.status === 'Aktiv' ? '#dcfce7' : '#fee2e2',
                    color: course.status === 'Aktiv' ? '#16a34a' : '#ef4444'
                  }}>{course.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Yangi kurs qo'shish" onSubmit={handleAdd}>
        <div className="input-group">
          <label className="input-label">Kurs nomi</label>
          <input type="text" className="input-field" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Davomiyligi (oy)</label>
          <input type="text" className="input-field" required value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Narxi</label>
          <input type="text" className="input-field" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
        </div>
      </Modal>
    </div>
  );
};

export default Courses;
