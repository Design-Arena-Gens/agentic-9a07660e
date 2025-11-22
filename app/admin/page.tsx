'use client';

import { useEffect, useState } from 'react';
import { useAppStore } from '@/lib/store';
import { mockDrivers, mockOrders, mockCashCollections } from '@/lib/mockData';
import { Order } from '@/lib/types';
import dynamic from 'next/dynamic';
import DriverList from '@/components/DriverList';
import OrderCard from '@/components/OrderCard';
import CashCollectionCard from '@/components/CashCollectionCard';
import AssignDriverModal from '@/components/AssignDriverModal';
import {
  LayoutDashboard,
  Package,
  Users,
  DollarSign,
  TrendingUp,
  MapPin,
  CheckCircle
} from 'lucide-react';

const LiveMap = dynamic(() => import('@/components/LiveMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
      <p className="text-gray-500">Loading map...</p>
    </div>
  ),
});

type TabType = 'overview' | 'orders' | 'drivers' | 'cash';

export default function AdminDashboard() {
  const { orders, drivers, cashCollections, setOrders, setDrivers, setCashCollections, updateOrder, updateCashCollection } = useAppStore();
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [selectedDriverId, setSelectedDriverId] = useState<string | undefined>();
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    setOrders(mockOrders);
    setDrivers(mockDrivers);
    setCashCollections(mockCashCollections);
  }, [setOrders, setDrivers, setCashCollections]);

  const handleAssignDriver = (orderId: string) => {
    const order = orders.find((o) => o.id === orderId);
    if (order) {
      setSelectedOrder(order);
      setAssignModalOpen(true);
    }
  };

  const handleAssignConfirm = (orderId: string, driverId: string) => {
    const driver = drivers.find((d) => d.id === driverId);
    if (driver) {
      updateOrder(orderId, {
        status: 'assigned',
        driverId: driver.id,
        driverName: driver.name,
        assignedAt: new Date().toISOString(),
      });
    }
  };

  const handleApproveCash = (collectionId: string) => {
    updateCashCollection(collectionId, {
      status: 'approved',
      verifiedAt: new Date().toISOString(),
      verifiedBy: 'manager@lekya.com',
    });
  };

  const handleRejectCash = (collectionId: string) => {
    updateCashCollection(collectionId, {
      status: 'rejected',
      verifiedAt: new Date().toISOString(),
      verifiedBy: 'manager@lekya.com',
    });
  };

  const stats = [
    {
      label: 'Total Orders',
      value: orders.length,
      icon: Package,
      color: 'bg-blue-500',
    },
    {
      label: 'Active Drivers',
      value: drivers.filter((d) => d.isOnline).length,
      icon: Users,
      color: 'bg-green-500',
    },
    {
      label: 'Pending Cash',
      value: `$${cashCollections.filter((c) => c.status === 'pending').reduce((sum, c) => sum + c.amount, 0)}`,
      icon: DollarSign,
      color: 'bg-yellow-500',
    },
    {
      label: 'Completed Today',
      value: orders.filter((o) => o.status === 'delivered').length,
      icon: CheckCircle,
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <LayoutDashboard className="w-8 h-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">Manager Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Logistics Manager</span>
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                LM
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: TrendingUp },
              { id: 'orders', label: 'Orders', icon: Package },
              { id: 'drivers', label: 'Drivers', icon: Users },
              { id: 'cash', label: 'Cash Collection', icon: DollarSign },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`flex items-center px-4 py-4 border-b-2 font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                      </div>
                      <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live Map and Driver List */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <MapPin className="w-6 h-6 mr-2" />
                  Live Driver Tracking
                </h2>
                <div className="h-[500px] rounded-lg overflow-hidden">
                  <LiveMap drivers={drivers} selectedDriverId={selectedDriverId} />
                </div>
              </div>

              <div className="lg:col-span-1">
                <DriverList
                  drivers={drivers}
                  selectedDriverId={selectedDriverId}
                  onSelectDriver={setSelectedDriverId}
                />
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Orders</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {orders.slice(0, 3).map((order) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    onAssign={handleAssignDriver}
                    showActions={order.status === 'pending'}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">All Orders</h2>
              <div className="flex gap-2">
                {['all', 'pending', 'assigned', 'in_transit', 'delivered'].map((status) => (
                  <button
                    key={status}
                    className="px-4 py-2 rounded-md bg-white border border-gray-300 hover:bg-gray-50 text-sm font-medium text-gray-700"
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {orders.map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  onAssign={handleAssignDriver}
                  showActions={order.status === 'pending'}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'drivers' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Driver Management</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="lg:col-span-1">
                <DriverList
                  drivers={drivers}
                  selectedDriverId={selectedDriverId}
                  onSelectDriver={setSelectedDriverId}
                />
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Driver Locations</h3>
                <div className="h-[600px] rounded-lg overflow-hidden">
                  <LiveMap drivers={drivers} selectedDriverId={selectedDriverId} />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'cash' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Cash Collection Management</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cashCollections.map((collection) => (
                <CashCollectionCard
                  key={collection.id}
                  collection={collection}
                  onApprove={handleApproveCash}
                  onReject={handleRejectCash}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Assign Driver Modal */}
      {selectedOrder && (
        <AssignDriverModal
          order={selectedOrder}
          drivers={drivers}
          isOpen={assignModalOpen}
          onClose={() => {
            setAssignModalOpen(false);
            setSelectedOrder(null);
          }}
          onAssign={handleAssignConfirm}
        />
      )}
    </div>
  );
}
