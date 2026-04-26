import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../utils/store';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, fetchMe } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated()) fetchMe();
  }, []);

  if (!isAuthenticated()) return <Navigate to="/admin/login" replace />;
  return children;
}
