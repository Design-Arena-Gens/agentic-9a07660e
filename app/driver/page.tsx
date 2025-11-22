'use client';

import { useEffect, useState } from 'react';
import { useAppStore } from '@/lib/store';
import { mockOrders } from '@/lib/mockData';
import { Order } from '@/lib/types';
import OrderCard from '@/components/OrderCard';
import {
  Truck,
  CheckCircle,
  Clock,
  Package,
  MapPin,
  Camera,
  DollarSign,
} from 'lucide-react';

const DRIVER_ID = 'driver-1'; // Simulated logged-in driver

export default function DriverPortal() {
  const { orders, setOrders, updateOrder } = useAppStore();
  const [activeTab, setActiveTab] = useState<'assigned' | 'active' | 'completed'>('assigned');
  const [showScanner, setShowScanner] = useState(false);

  useEffect(() => {
    setOrders(mockOrders);
  }, [setOrders]);

  const driverOrders = orders.filter((order) => order.driverId === DRIVER_ID);
  const assignedOrders = driverOrders.filter((o) => o.status === 'assigned');
  const activeOrders = driverOrders.filter((o) =>
    ['accepted', 'picked_up', 'in_transit'].includes(o.status)
  );
  const completedOrders = driverOrders.filter((o) =>
    ['delivered', 'returned'].includes(o.status)
  );

  const handleStatusUpdate = (orderId: string, newStatus: Order['status']) => {
    const updates: Partial<Order> = { status: newStatus };

    if (newStatus === 'accepted') {
      updates.acceptedAt = new Date().toISOString();
    } else if (newStatus === 'picked_up') {
      updates.pickedUpAt = new Date().toISOString();
    } else if (newStatus === 'delivered') {
      updates.deliveredAt = new Date().toISOString();
    }

    updateOrder(orderId, updates);
  };

  const todayCash = completedOrders.reduce((sum, order) => sum + order.codAmount, 0);

  const stats = [
    {
      label: 'Assigned',
      value: assignedOrders.length,
      icon: Clock,
      color: 'bg-yellow-500',
    },
    {
      label: 'Active',
      value: activeOrders.length,
      icon: Truck,
      color: 'bg-blue-500',
    },
    {
      label: 'Completed',
      value: completedOrders.length,
      icon: CheckCircle,
      color: 'bg-green-500',
    },
    {
      label: 'Cash Today',
      value: `$${todayCash}`,
      icon: DollarSign,
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center text-white">
              <Truck className="w-8 h-8 mr-3" />
              <div>
                <h1 className="text-2xl font-bold">Driver Portal</h1>
                <p className="text-sm text-blue-100">John Driver • ABC-1234</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowScanner(!showScanner)}
                className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors font-medium flex items-center"
              >
                <Camera className="w-5 h-5 mr-2" />
                Scan Barcode
              </button>
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 font-bold text-lg">
                JD
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex items-center">
                  <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center mr-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <nav className="flex space-x-8">
            {[
              { id: 'assigned', label: 'Assigned Tasks', count: assignedOrders.length },
              { id: 'active', label: 'Active Deliveries', count: activeOrders.length },
              { id: 'completed', label: 'Completed', count: completedOrders.length },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center px-4 py-4 border-b-2 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
                {tab.count > 0 && (
                  <span className="ml-2 bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs font-bold">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Barcode Scanner */}
      {showScanner && (
        <div className="bg-blue-50 border-b border-blue-200">
          <div className="container mx-auto px-4 py-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900 flex items-center">
                  <Camera className="w-5 h-5 mr-2" />
                  Barcode Scanner
                </h3>
                <button
                  onClick={() => setShowScanner(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
                <div className="text-center">
                  <Camera className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Camera scanning would appear here</p>
                  <p className="text-sm text-gray-500 mt-2">
                    In a real app, this would use device camera
                  </p>
                </div>
              </div>
              <input
                type="text"
                placeholder="Or enter barcode manually"
                className="mt-4 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {activeTab === 'assigned' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <Clock className="w-7 h-7 mr-2 text-yellow-500" />
                Assigned Tasks
              </h2>
              <p className="text-gray-600">{assignedOrders.length} tasks waiting</p>
            </div>
            {assignedOrders.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-xl text-gray-600">No assigned tasks</p>
                <p className="text-gray-500 mt-2">New deliveries will appear here</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {assignedOrders.map((order) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    onStatusUpdate={handleStatusUpdate}
                    showActions
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'active' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <Truck className="w-7 h-7 mr-2 text-blue-500" />
                Active Deliveries
              </h2>
              <p className="text-gray-600">{activeOrders.length} in progress</p>
            </div>
            {activeOrders.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <Truck className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-xl text-gray-600">No active deliveries</p>
                <p className="text-gray-500 mt-2">Accept tasks to start delivering</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeOrders.map((order) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    onStatusUpdate={handleStatusUpdate}
                    showActions
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'completed' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <CheckCircle className="w-7 h-7 mr-2 text-green-500" />
                Completed Deliveries
              </h2>
              <div className="text-right">
                <p className="text-gray-600">{completedOrders.length} completed</p>
                <p className="text-sm text-gray-500">Total Cash: ${todayCash}</p>
              </div>
            </div>
            {completedOrders.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <CheckCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-xl text-gray-600">No completed deliveries</p>
                <p className="text-gray-500 mt-2">Completed tasks will appear here</p>
              </div>
            ) : (
              <>
                {todayCash > 0 && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-1">Cash Collection</h3>
                        <p className="text-sm text-gray-600">Submit your collected cash for verification</p>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold text-green-600">${todayCash}</p>
                        <button className="mt-2 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium">
                          Submit Collection
                        </button>
                      </div>
                    </div>
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {completedOrders.map((order) => (
                    <OrderCard key={order.id} order={order} />
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </main>

      {/* GPS Tracking Indicator */}
      <div className="fixed bottom-6 right-6 bg-white rounded-full shadow-lg px-6 py-3 flex items-center">
        <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
        <span className="text-sm font-medium text-gray-700 flex items-center">
          <MapPin className="w-4 h-4 mr-1" />
          GPS Active
        </span>
      </div>
    </div>
  );
}
