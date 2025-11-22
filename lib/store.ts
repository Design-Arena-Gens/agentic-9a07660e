import { create } from 'zustand';
import { User, Order, Driver, CashCollection, Notification } from './types';

interface AppState {
  currentUser: User | null;
  orders: Order[];
  drivers: Driver[];
  cashCollections: CashCollection[];
  notifications: Notification[];
  setCurrentUser: (user: User | null) => void;
  setOrders: (orders: Order[]) => void;
  addOrder: (order: Order) => void;
  updateOrder: (orderId: string, updates: Partial<Order>) => void;
  setDrivers: (drivers: Driver[]) => void;
  updateDriver: (driverId: string, updates: Partial<Driver>) => void;
  setCashCollections: (collections: CashCollection[]) => void;
  updateCashCollection: (collectionId: string, updates: Partial<CashCollection>) => void;
  setNotifications: (notifications: Notification[]) => void;
  addNotification: (notification: Notification) => void;
  markNotificationRead: (notificationId: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentUser: null,
  orders: [],
  drivers: [],
  cashCollections: [],
  notifications: [],

  setCurrentUser: (user) => set({ currentUser: user }),

  setOrders: (orders) => set({ orders }),

  addOrder: (order) => set((state) => ({
    orders: [order, ...state.orders]
  })),

  updateOrder: (orderId, updates) => set((state) => ({
    orders: state.orders.map((order) =>
      order.id === orderId ? { ...order, ...updates, updatedAt: new Date().toISOString() } : order
    ),
  })),

  setDrivers: (drivers) => set({ drivers }),

  updateDriver: (driverId, updates) => set((state) => ({
    drivers: state.drivers.map((driver) =>
      driver.id === driverId ? { ...driver, ...updates } : driver
    ),
  })),

  setCashCollections: (collections) => set({ cashCollections: collections }),

  updateCashCollection: (collectionId, updates) => set((state) => ({
    cashCollections: state.cashCollections.map((collection) =>
      collection.id === collectionId ? { ...collection, ...updates } : collection
    ),
  })),

  setNotifications: (notifications) => set({ notifications }),

  addNotification: (notification) => set((state) => ({
    notifications: [notification, ...state.notifications],
  })),

  markNotificationRead: (notificationId) => set((state) => ({
    notifications: state.notifications.map((notification) =>
      notification.id === notificationId ? { ...notification, isRead: true } : notification
    ),
  })),
}));
