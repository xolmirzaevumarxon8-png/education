import React from 'react';

const Settings = () => {
  return (
    <div>
      <h2 style={{ marginBottom: '24px' }}>Sozlamalar</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div className="card">
          <h3>Markaz ma'lumotlari</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Tizim nomi, manzil va aloqa ma'lumotlari</p>
          <button className="btn" style={{ border: '1px solid var(--border)', width: '100%' }}>O'zgartirish</button>
        </div>
        <div className="card">
          <h3>To'lov turlari</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Naqd, Click, Payme integratsiyalari</p>
          <button className="btn" style={{ border: '1px solid var(--border)', width: '100%' }}>Sozlash</button>
        </div>
        <div className="card">
          <h3>Rollar va ruxsatlar</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Foydalanuvchi huquqlarini cheklash</p>
          <button className="btn" style={{ border: '1px solid var(--border)', width: '100%' }}>Boshqarish</button>
        </div>
        <div className="card">
          <h3>Tizim ko'rinishi</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Dark mode, til va ranglar</p>
          <button className="btn" style={{ border: '1px solid var(--border)', width: '100%' }}>O'zgartirish</button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
