'use client';

import { Order } from '@/lib/types';
import { Package, MapPin, Phone, DollarSign, Barcode } from 'lucide-react';
import { format } from 'date-fns';

interface OrderCardProps {
  order: Order;
  onAssign?: (orderId: string) => void;
  onStatusUpdate?: (orderId: string, status: Order['status']) => void;
  showActions?: boolean;
}

const statusColors: Record<Order['status'], string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  assigned: 'bg-blue-100 text-blue-800',
  accepted: 'bg-indigo-100 text-indigo-800',
  picked_up: 'bg-purple-100 text-purple-800',
  in_transit: 'bg-orange-100 text-orange-800',
  delivered: 'bg-green-100 text-green-800',
  returned: 'bg-red-100 text-red-800',
};

export default function OrderCard({ order, onAssign, onStatusUpdate, showActions = false }: OrderCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{order.orderNumber}</h3>
          <p className="text-sm text-gray-500">
            {format(new Date(order.createdAt), 'MMM dd, yyyy HH:mm')}
          </p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[order.status]}`}>
          {order.status.replace('_', ' ').toUpperCase()}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-start">
          <Package className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
          <div>
            <p className="font-semibold text-gray-900">{order.customerName}</p>
            <p className="text-sm text-gray-600">{order.customerAddress}</p>
          </div>
        </div>

        <div className="flex items-center">
          <Phone className="w-5 h-5 text-gray-400 mr-3" />
          <p className="text-sm text-gray-600">{order.customerPhone}</p>
        </div>

        <div className="flex items-center">
          <Barcode className="w-5 h-5 text-gray-400 mr-3" />
          <p className="text-sm text-gray-600 font-mono">{order.barcode}</p>
        </div>

        <div className="flex items-center">
          <DollarSign className="w-5 h-5 text-gray-400 mr-3" />
          <div className="text-sm">
            <span className="font-semibold text-gray-900">Total: ${order.totalAmount}</span>
            {order.codAmount > 0 && (
              <span className="ml-2 text-orange-600">(COD: ${order.codAmount})</span>
            )}
          </div>
        </div>

        {order.driverName && (
          <div className="flex items-center">
            <MapPin className="w-5 h-5 text-gray-400 mr-3" />
            <p className="text-sm text-gray-600">
              Assigned to: <span className="font-semibold">{order.driverName}</span>
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-sm font-semibold text-gray-700 mb-2">Items:</p>
        <ul className="space-y-1">
          {order.items.map((item) => (
            <li key={item.id} className="text-sm text-gray-600 flex justify-between">
              <span>{item.name} x{item.quantity}</span>
              <span className="font-semibold">${item.price * item.quantity}</span>
            </li>
          ))}
        </ul>
      </div>

      {showActions && (
        <div className="mt-4 pt-4 border-t border-gray-200 flex gap-2">
          {order.status === 'pending' && onAssign && (
            <button
              onClick={() => onAssign(order.id)}
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Assign Driver
            </button>
          )}
          {order.status === 'assigned' && onStatusUpdate && (
            <button
              onClick={() => onStatusUpdate(order.id, 'accepted')}
              className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors text-sm font-medium"
            >
              Accept
            </button>
          )}
          {order.status === 'accepted' && onStatusUpdate && (
            <button
              onClick={() => onStatusUpdate(order.id, 'picked_up')}
              className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors text-sm font-medium"
            >
              Mark Picked Up
            </button>
          )}
          {order.status === 'picked_up' && onStatusUpdate && (
            <button
              onClick={() => onStatusUpdate(order.id, 'in_transit')}
              className="flex-1 bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700 transition-colors text-sm font-medium"
            >
              In Transit
            </button>
          )}
          {order.status === 'in_transit' && onStatusUpdate && (
            <div className="flex gap-2 flex-1">
              <button
                onClick={() => onStatusUpdate(order.id, 'delivered')}
                className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors text-sm font-medium"
              >
                Delivered
              </button>
              <button
                onClick={() => onStatusUpdate(order.id, 'returned')}
                className="flex-1 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors text-sm font-medium"
              >
                Return
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
