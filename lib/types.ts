export type UserRole = 'admin' | 'manager' | 'driver';

export type OrderStatus = 'pending' | 'assigned' | 'accepted' | 'picked_up' | 'in_transit' | 'delivered' | 'returned';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
}

export interface Driver extends User {
  role: 'driver';
  vehicleNumber: string;
  licenseNumber: string;
  currentLocation?: {
    lat: number;
    lng: number;
    timestamp: number;
  };
  isOnline: boolean;
  totalDeliveries: number;
  rating: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  customerLocation: {
    lat: number;
    lng: number;
  };
  items: OrderItem[];
  totalAmount: number;
  codAmount: number;
  status: OrderStatus;
  driverId?: string;
  driverName?: string;
  assignedAt?: string;
  acceptedAt?: string;
  pickedUpAt?: string;
  deliveredAt?: string;
  barcode: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface CashCollection {
  id: string;
  driverId: string;
  driverName: string;
  amount: number;
  orders: string[];
  submittedAt: string;
  verifiedAt?: string;
  verifiedBy?: string;
  status: 'pending' | 'approved' | 'rejected';
  notes?: string;
}

export interface LocationUpdate {
  driverId: string;
  lat: number;
  lng: number;
  timestamp: number;
  accuracy?: number;
  speed?: number;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'order' | 'payment' | 'system';
  isRead: boolean;
  createdAt: string;
}
