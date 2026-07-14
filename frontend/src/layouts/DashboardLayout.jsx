import React, { useEffect, useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Building2, UserCheck, Users, GraduationCap, 
  BookOpen, DoorOpen, Component, Calendar, Book, ClipboardList, 
  Star, CreditCard, Tag, Gift, Repeat, DollarSign, PhoneCall, 
  PieChart, Bell, Settings, LogOut, Moon, Sun, ChevronDown
} from 'lucide-react';

const DashboardLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState({ role: 'STUDENT', firstName: 'Foydalanuvchi', lastName: '' });
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const getNavItems = (role) => {
    // Har bir modul uchun qaysi rollar ko'rishi mumkinligini belgilaymiz (Hozircha admin hammasini)
    const allItems = [
      { path: '/', label: 'Dashboard', icon: <LayoutDashboard size={20} />, roles: ['ADMIN', 'MANAGER', 'TEACHER', 'STUDENT', 'PARENT'] },
      { path: '/branches', label: 'Branches', icon: <Building2 size={20} />, roles: ['ADMIN'] },
      { path: '/teachers', label: 'Teachers', icon: <UserCheck size={20} />, roles: ['ADMIN', 'MANAGER'] },
      { path: '/parents', label: 'Parents', icon: <Users size={20} />, roles: ['ADMIN', 'MANAGER'] },
      { path: '/students', label: 'Students', icon: <GraduationCap size={20} />, roles: ['ADMIN', 'MANAGER', 'TEACHER'] },
      { path: '/courses', label: 'Courses', icon: <BookOpen size={20} />, roles: ['ADMIN', 'MANAGER', 'STUDENT'] },
      { path: '/rooms', label: 'Rooms', icon: <DoorOpen size={20} />, roles: ['ADMIN', 'MANAGER'] },
      { path: '/groups', label: 'Groups', icon: <Users size={20} />, roles: ['ADMIN', 'MANAGER', 'TEACHER'] },
      { path: '/student-groups', label: 'Student Groups', icon: <Component size={20} />, roles: ['ADMIN', 'MANAGER'] },
      { path: '/schedule', label: 'Schedule', icon: <Calendar size={20} />, roles: ['ADMIN', 'MANAGER', 'TEACHER', 'STUDENT', 'PARENT'] },
      { path: '/lessons', label: 'Lessons', icon: <Book size={20} />, roles: ['ADMIN', 'MANAGER', 'TEACHER'] },
      { path: '/attendance', label: 'Attendance', icon: <ClipboardList size={20} />, roles: ['ADMIN', 'MANAGER', 'TEACHER'] },
      { path: '/ratings', label: 'Ratings', icon: <Star size={20} />, roles: ['ADMIN', 'TEACHER', 'STUDENT', 'PARENT'] },
      { path: '/payments', label: 'Payments', icon: <CreditCard size={20} />, roles: ['ADMIN', 'MANAGER', 'STUDENT', 'PARENT'] },
      { path: '/discounts', label: 'Discounts', icon: <Tag size={20} />, roles: ['ADMIN', 'MANAGER'] },
      { path: '/grants', label: 'Grants', icon: <Gift size={20} />, roles: ['ADMIN'] },
      { path: '/student-transfer', label: 'Student Transfer', icon: <Repeat size={20} />, roles: ['ADMIN', 'MANAGER'] },
      { path: '/finance', label: 'Finance', icon: <DollarSign size={20} />, roles: ['ADMIN'] },
      { path: '/call-logs', label: 'Call Logs', icon: <PhoneCall size={20} />, roles: ['ADMIN', 'MANAGER'] },
      { path: '/reports', label: 'Reports', icon: <PieChart size={20} />, roles: ['ADMIN', 'MANAGER'] },
      { path: '/notifications', label: 'Notifications', icon: <Bell size={20} />, roles: ['ADMIN', 'MANAGER', 'TEACHER', 'STUDENT', 'PARENT'] },
      { path: '/settings', label: 'Settings', icon: <Settings size={20} />, roles: ['ADMIN'] },
    ];

    return allItems.filter(item => item.roles.includes(role));
  };

  const navItems = getNavItems(user.role);

  return (
    <div className={`app-container ${darkMode ? 'dark-mode' : ''}`}>
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-logo">
          <GraduationCap size={28} />
          <span>Edu Center</span>
        </div>
        <div className="sidebar-menu">
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`menu-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="topbar">
          <div style={{ fontWeight: 600 }}>Tizimga xush kelibsiz!</div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {/* Dark Mode */}
            <button 
              onClick={() => setDarkMode(!darkMode)} 
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              title="Dark Mode"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            
            {/* Notifications */}
            <button 
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', position: 'relative' }}
              title="Notifications"
            >
              <Bell size={20} />
              <span style={{ position: 'absolute', top: -4, right: -4, background: 'var(--danger)', color: 'white', width: 14, height: 14, borderRadius: '50%', fontSize: 9, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>3</span>
            </button>

            {/* User Dropdown Profile */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderLeft: '1px solid var(--border)', paddingLeft: '20px', cursor: 'pointer' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                {user.firstName ? user.firstName[0] : 'U'}
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{user.firstName} {user.lastName}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{user.role}</div>
              </div>
              <ChevronDown size={16} color="var(--text-muted)" />
            </div>
            
            <button 
              onClick={handleLogout} 
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)', marginLeft: '10px' }}
              title="Tizimdan chiqish"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
        
        <div className="page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
