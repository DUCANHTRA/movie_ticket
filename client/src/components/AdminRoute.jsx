import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import useAppStore from '../store/store';

const AdminRoute = () => {
  const user = useAppStore((state) => state.user);
  return user && user.isAdmin ? <Outlet /> : <Navigate to="/login" replace />;
};

export default AdminRoute;
