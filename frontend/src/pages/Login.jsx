import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('ADMIN');
  const [emailOrLogin, setEmailOrLogin] = useState('admin@edu.uz');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');

  const testAccounts = {
    'ADMIN': { emailOrLogin: 'admin@edu.uz', password: 'admin123', firstName: 'Admin', lastName: 'Adminov' },
    'MANAGER': { emailOrLogin: 'manager@edu.uz', password: 'manager123', firstName: 'Menejer', lastName: 'Menejerov' },
    'TEACHER': { emailOrLogin: 'teacher@edu.uz', password: 'teacher123', firstName: 'Oqituvchi', lastName: 'Oqituvchiyev' },
    'STUDENT': { emailOrLogin: 'student@edu.uz', password: 'student123', firstName: 'Talaba', lastName: 'Talababayev' },
    'PARENT': { emailOrLogin: 'parent@edu.uz', password: 'parent123', firstName: 'Ota', lastName: 'Ota-onayev' },
  };

  const handleRoleChange = (e) => {
    const selectedRole = e.target.value;
    setRole(selectedRole);
    setEmailOrLogin(testAccounts[selectedRole].emailOrLogin);
    setPassword(testAccounts[selectedRole].password);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!emailOrLogin || !password) {
      setError("Email va parolni kiriting");
      return;
    }
    
    // Vaqtinchalik backend tayyor bo'lmagani uchun to'g'ridan-to'g'ri tizimga kiritamiz (Test uchun)
    localStorage.setItem('token', 'test-token');
    
    const acc = testAccounts[role];
    localStorage.setItem('user', JSON.stringify({ role: role, firstName: acc.firstName, lastName: acc.lastName }));
    navigate('/');
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-left-content">
          <GraduationCap size={80} color="white" style={{ marginBottom: '20px' }} />
          <h1>Learning Center</h1>
          <p>Boshqaruv Tizimi</p>
          <p style={{ marginTop: '20px', fontSize: '14px', opacity: 0.8 }}>
            Eng yaxshi ta'lim, eng yaxshi boshqaruv asosi
          </p>
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-form-container">
          <h2>Tizimga kirish</h2>
          <p>Hisobingizga kiring</p>

          {error && <div style={{ color: 'var(--danger)', marginBottom: '16px' }}>{error}</div>}

          <form onSubmit={handleLogin}>
            
            <div className="input-group">
              <label className="input-label">Rolni tanlang (Faqat test uchun)</label>
              <select 
                className="input-field" 
                value={role}
                onChange={handleRoleChange}
              >
                <option value="ADMIN">Admin</option>
                <option value="MANAGER">Menejer</option>
                <option value="TEACHER">O'qituvchi</option>
                <option value="STUDENT">Talaba</option>
                <option value="PARENT">Ota-ona</option>
              </select>
            </div>

            <div className="input-group">
              <label className="input-label">Email yoki Login</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="misol@edu.uz" 
                value={emailOrLogin}
                onChange={(e) => setEmailOrLogin(e.target.value)}
                required
              />
            </div>
            
            <div className="input-group">
              <label className="input-label">Parol</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type={showPassword ? "text" : "password"} 
                  className="input-field" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ 
                    position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', 
                    background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' 
                  }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', fontSize: '14px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                /> 
                Meni eslab qol
              </label>
              <a href="#" style={{ color: 'var(--primary)', textDecoration: 'none' }} onClick={(e) => { e.preventDefault(); alert('Parolni tiklash oynasi ochildi (Test)') }}>Parolni unutdingizmi?</a>
            </div>

            <button type="submit" className="btn btn-primary btn-full">Kirish</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
