export interface User {
  id: number;
  fullName: string;
  email: string;
  role: 'admin' | 'staff' | 'viewer';
  isActive: boolean;
  createdAt: string;
}

export interface AuthResponse {
  accessToken: string;
  user: Pick<User, 'id' | 'email' | 'fullName' | 'role'>;
}

export interface Department {
  id: number;
  name: string;
  code: string;
  description?: string;
  isActive: boolean;
}

export interface Warehouse {
  id: number;
  name: string;
  code: string;
  location?: string;
  description?: string;
  isActive: boolean;
}

export interface Supplier {
  id: number;
  name: string;
  code: string;
  contactPerson?: string;
  phone?: string;
  address?: string;
  isActive: boolean;
}

export interface ProductCategory {
  id: number;
  name: string;
  code: string;
  description?: string;
}

export interface Product {
  id: number;
  name: string;
  code: string;
  brand?: string;
  specification?: string;
  unitOfMeasure: string;
  unitPrice: number;
  isActive: boolean;
  category?: ProductCategory;
}

export type ReceiptStatus = 'draft' | 'confirmed' | 'cancelled';

export interface ReceiptItem {
  id?: number;
  productId?: number;
  product?: Product;
  lineNumber: number;
  productName: string;
  productCode?: string;
  unitOfMeasure: string;
  quantityDocument: number;
  quantityActual: number;
  unitPrice: number;
  totalAmount: number;
  note?: string;
}

export interface WarehouseReceipt {
  id: number;
  receiptNumber: string;
  receiptDate: string;
  companyName?: string;
  departmentId?: number;
  department?: Department;
  warehouseId?: number;
  warehouse?: Warehouse;
  supplierId?: number;
  supplier?: Supplier;
  documentReference?: string;
  deliveryPerson?: string;
  debitAccount?: string;
  creditAccount?: string;
  totalAmount: number;
  totalAmountInWords?: string;
  status: ReceiptStatus;
  note?: string;
  createdBy?: Pick<User, 'id' | 'fullName' | 'email'>;
  confirmedBy?: Pick<User, 'id' | 'fullName'>;
  confirmedAt?: string;
  createdAt: string;
  updatedAt: string;
  items: ReceiptItem[];
}
