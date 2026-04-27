import { Routes, Route } from 'react-router-dom';
import { ProtectedRoute } from '@/shared/components/common';
import { MainLayout } from '@/layouts/MainLayout';
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { DashboardPage } from '@/pages/dashboard/DashboardPage';
import ReceiptListPage from '@/pages/receipts/ReceiptListPage';
import { ReceiptFormPage } from '@/pages/receipts/ReceiptFormPage';
import { ReceiptPrintPage } from '@/pages/receipts/ReceiptPrintPage';
import { BadRequestPage, UnauthorizedPage, ForbiddenPage, NotFoundPage, ServerErrorPage } from '@/pages/errors';

import { ProductsPage } from '@/pages/masters/products/ProductsPage';
import { DepartmentsPage } from '@/pages/masters/departments/DepartmentsPage';
import { WarehousesPage } from '@/pages/masters/warehouses/WarehousesPage';
import { SuppliersPage } from '@/pages/masters/suppliers/SuppliersPage';
import { UsersPage } from '@/pages/users/UsersPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/400" element={<BadRequestPage />} />
      <Route path="/401" element={<UnauthorizedPage />} />
      <Route path="/403" element={<ForbiddenPage />} />
      <Route path="/500" element={<ServerErrorPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/receipts" element={<ReceiptListPage />} />
          <Route path="/receipts/new" element={<ReceiptFormPage />} />
          <Route path="/receipts/:id" element={<ReceiptFormPage />} />
          <Route path="/receipts/:id/print" element={<ReceiptPrintPage />} />
          
          {/* Master Data Routes */}
          <Route path="/masters/products" element={<ProductsPage />} />
          <Route path="/masters/departments" element={<DepartmentsPage />} />
          <Route path="/masters/warehouses" element={<WarehousesPage />} />
          <Route path="/masters/suppliers" element={<SuppliersPage />} />
          
          <Route path="/users" element={<UsersPage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

