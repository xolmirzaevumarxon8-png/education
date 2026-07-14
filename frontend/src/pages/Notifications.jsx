import React, { useState } from 'react';
import { Plus, Bell } from 'lucide-react';
import Modal from '../components/Modal';

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Yangi talaba", message: "Muhammadali tizimga qo'shildi", date: "01.07.2024 10:00" },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ title: '', message: '', date: '' });

  const handleAdd = () => {
    setNotifications([...notifications, { ...formData, id: Date.now() }]);
    setIsModalOpen(false);
    setFormData({ title: '', message: '', date: '' });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Bildirishnomalar</h2>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}><Plus size={18} /> Bildirishnoma yuborish</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {notifications.map((item) => (
          <div key={item.id} className="card" style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: 'var(--sidebar-active)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bell size={20} />
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ margin: '0 0 4px 0' }}>{item.title}</h4>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '14px' }}>{item.message}</p>
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.date}</div>
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Bildirishnoma yuborish" onSubmit={handleAdd}>
        <div className="input-group">
          <label className="input-label">Sarlavha</label>
          <input type="text" className="input-field" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Xabar matni</label>
          <textarea className="input-field" rows="4" required value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>
        </div>
        <div className="input-group">
          <label className="input-label">Sana</label>
          <input type="datetime-local" className="input-field" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
        </div>
      </Modal>
    </div>
  );
};

export default Notifications;
