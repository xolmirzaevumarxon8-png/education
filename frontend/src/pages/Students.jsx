import React, { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import Modal from '../components/Modal';

const Students = () => {
  const [students, setStudents] = useState([
    { id: 1, name: "Muhammadali Karimov", phone: "+998 90 123 32 33", group: "IELTS Morning", status: "Aktiv" },
    { id: 2, name: "Asalxon Karimova", phone: "+998 93 222 33 44", group: "SAT Evening", status: "Aktiv" },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', group: '', status: 'Aktiv' });

  const handleAdd = () => {
    setStudents([...students, { ...formData, id: Date.now() }]);
    setIsModalOpen(false);
    setFormData({ name: '', phone: '', group: '', status: 'Aktiv' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Talabalar</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><Plus size={18} /> Talaba qo'shish</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>F.I.SH</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Telefon</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Guruh</th>
              <th style={{ padding: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>Holati</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '16px', fontWeight: 500 }}>{student.name}</td>
                <td style={{ padding: '16px' }}>{student.phone}</td>
                <td style={{ padding: '16px' }}>{student.group}</td>
                <td style={{ padding: '16px' }}>
                  <span style={{ 
                    padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 600,
                    backgroundColor: student.status === 'Aktiv' ? '#dcfce7' : '#fee2e2',
                    color: student.status === 'Aktiv' ? '#16a34a' : '#ef4444'
                  }}>{student.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Yangi talaba qo'shish" onSubmit={handleAdd}>
        <div className="input-group">
          <label className="input-label">F.I.SH</label>
          <input type="text" className="input-field" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Telefon</label>
          <input type="text" className="input-field" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Guruh</label>
          <input type="text" className="input-field" required value={formData.group} onChange={e => setFormData({...formData, group: e.target.value})} />
        </div>
      </Modal>
    </div>
  );
};

export default Students;
