'use client';

import { useState } from 'react';
import { Driver, Order } from '@/lib/types';
import { X, User, Truck } from 'lucide-react';

interface AssignDriverModalProps {
  order: Order;
  drivers: Driver[];
  isOpen: boolean;
  onClose: () => void;
  onAssign: (orderId: string, driverId: string) => void;
}

export default function AssignDriverModal({ order, drivers, isOpen, onClose, onAssign }: AssignDriverModalProps) {
  const [selectedDriverId, setSelectedDriverId] = useState<string>('');

  if (!isOpen) return null;

  const handleAssign = () => {
    if (selectedDriverId) {
      onAssign(order.id, selectedDriverId);
      setSelectedDriverId('');
      onClose();
    }
  };

  const availableDrivers = drivers.filter((d) => d.isOnline && d.isActive);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Assign Driver</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">Order Details</h3>
            <p className="text-sm text-gray-600">Order: {order.orderNumber}</p>
            <p className="text-sm text-gray-600">Customer: {order.customerName}</p>
            <p className="text-sm text-gray-600">Amount: ${order.totalAmount}</p>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Select Driver ({availableDrivers.length} available)
            </label>
            <div className="space-y-2">
              {availableDrivers.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  No drivers are currently available
                </p>
              ) : (
                availableDrivers.map((driver) => (
                  <label
                    key={driver.id}
                    className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedDriverId === driver.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="driver"
                      value={driver.id}
                      checked={selectedDriverId === driver.id}
                      onChange={(e) => setSelectedDriverId(e.target.value)}
                      className="mr-3"
                    />
                    <div className="flex-1">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-2 text-gray-400" />
                        <span className="font-semibold text-gray-900">{driver.name}</span>
                      </div>
                      <div className="flex items-center mt-1">
                        <Truck className="w-4 h-4 mr-2 text-gray-400" />
                        <span className="text-sm text-gray-600">{driver.vehicleNumber}</span>
                      </div>
                      <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                        <span>{driver.totalDeliveries} deliveries</span>
                        <span>⭐ {driver.rating}</span>
                      </div>
                    </div>
                  </label>
                ))
              )}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleAssign}
              disabled={!selectedDriverId}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Assign
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
