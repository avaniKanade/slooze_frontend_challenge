export type Role = 'MANAGER' | 'STORE_KEEPER';

export interface User {
  id: string;
  email: string;
  role: Role;
  name?: string;
}

export interface AuthSession {
  user: User;
  token: string;
  expiresAt?: number;
}

export interface Product {
  id: string;
  name: string;
  sku?: string;
  quantity: number;
  unit?: string;
  category?: string;
  updatedAt: string;
  createdAt: string;
}

export interface DashboardStats {
  totalProducts: number;
  lowStockCount: number;
  totalValue?: number;
}
