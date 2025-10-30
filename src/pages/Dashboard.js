import React from 'react';
import StudentDashboard from './StudentDashboard';
import LecturerDashboard from './LecturerDashboard';
import { Box, CircularProgress } from '@mui/material';

const Dashboard = () => {
  const getUserRole = () => {
    const raw = localStorage.getItem('role') || '';
    let roles = [];
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) roles = parsed;
      else if (typeof parsed === 'object' && parsed !== null) roles = Object.values(parsed);
      else roles = [parsed];
    } catch (e) {
      roles = raw.split(',').map(r => r.trim()).filter(Boolean);
    }
    roles = roles.map(r => (r || '').toString().replace(/^ROLE_/, '').toUpperCase());
    return roles.includes('LECTURER') || roles.includes('ADMIN');
  };
  
  // Get user name for welcome message
  const getUserName = () => {
    return localStorage.getItem('name') || 'User';
  };
  
  // Determine which dashboard to show based on user role
  if (getUserRole()) {
    return <LecturerDashboard />;
  } else {
    return <StudentDashboard />;
  }
};

export default Dashboard;