import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Teachers from './pages/Teachers';
import Courses from './pages/Courses';
import Groups from './pages/Groups';
import Branches from './pages/Branches';
import Schedule from './pages/Schedule';
import Attendance from './pages/Attendance';
import Ratings from './pages/Ratings';
import Payments from './pages/Payments';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Rooms from './pages/Rooms';
import Parents from './pages/Parents';
import StudentGroups from './pages/StudentGroups';
import Lessons from './pages/Lessons';
import Discounts from './pages/Discounts';
import Grants from './pages/Grants';
import StudentTransfer from './pages/StudentTransfer';
import Finance from './pages/Finance';
import CallLogs from './pages/CallLogs';
import Notifications from './pages/Notifications';

// Oddiy himoyalangan yo'nalish komponenti
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" />;
  }
  return children;
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="branches" element={<Branches />} />
          <Route path="teachers" element={<Teachers />} />
          <Route path="parents" element={<Parents />} />
          <Route path="students" element={<Students />} />
          <Route path="courses" element={<Courses />} />
          <Route path="rooms" element={<Rooms />} />
          <Route path="groups" element={<Groups />} />
          <Route path="student-groups" element={<StudentGroups />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="lessons" element={<Lessons />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="ratings" element={<Ratings />} />
          <Route path="payments" element={<Payments />} />
          <Route path="discounts" element={<Discounts />} />
          <Route path="grants" element={<Grants />} />
          <Route path="student-transfer" element={<StudentTransfer />} />
          <Route path="finance" element={<Finance />} />
          <Route path="call-logs" element={<CallLogs />} />
          <Route path="reports" element={<Reports />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
