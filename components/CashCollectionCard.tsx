'use client';

import { CashCollection } from '@/lib/types';
import { DollarSign, CheckCircle, XCircle, Clock } from 'lucide-react';
import { format } from 'date-fns';

interface CashCollectionCardProps {
  collection: CashCollection;
  onApprove?: (collectionId: string) => void;
  onReject?: (collectionId: string) => void;
}

const statusConfig: Record<CashCollection['status'], { icon: any; color: string; bg: string }> = {
  pending: { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50' },
  approved: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
  rejected: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
};

export default function CashCollectionCard({ collection, onApprove, onReject }: CashCollectionCardProps) {
  const config = statusConfig[collection.status];
  const Icon = config.icon;

  return (
    <div className={`rounded-lg shadow-md p-6 ${config.bg} border-2 border-${collection.status === 'pending' ? 'yellow' : collection.status === 'approved' ? 'green' : 'red'}-200`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{collection.driverName}</h3>
          <p className="text-sm text-gray-500">
            Submitted: {format(new Date(collection.submittedAt), 'MMM dd, yyyy HH:mm')}
          </p>
        </div>
        <div className={`flex items-center ${config.color}`}>
          <Icon className="w-5 h-5 mr-1" />
          <span className="text-sm font-semibold uppercase">{collection.status}</span>
        </div>
      </div>

      <div className="bg-white rounded-md p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-gray-600">Collection Amount:</span>
          <span className="text-2xl font-bold text-gray-900 flex items-center">
            <DollarSign className="w-6 h-6" />
            {collection.amount}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600 text-sm">Orders Completed:</span>
          <span className="text-sm font-semibold text-gray-900">{collection.orders.length}</span>
        </div>
      </div>

      {collection.verifiedAt && collection.verifiedBy && (
        <div className="text-sm text-gray-600 mb-4">
          <p>Verified by: {collection.verifiedBy}</p>
          <p>Verified at: {format(new Date(collection.verifiedAt), 'MMM dd, yyyy HH:mm')}</p>
        </div>
      )}

      {collection.notes && (
        <div className="bg-white rounded-md p-3 mb-4">
          <p className="text-sm text-gray-600">
            <span className="font-semibold">Notes:</span> {collection.notes}
          </p>
        </div>
      )}

      {collection.status === 'pending' && (onApprove || onReject) && (
        <div className="flex gap-3 mt-4">
          {onApprove && (
            <button
              onClick={() => onApprove(collection.id)}
              className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors font-medium flex items-center justify-center"
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Approve
            </button>
          )}
          {onReject && (
            <button
              onClick={() => onReject(collection.id)}
              className="flex-1 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors font-medium flex items-center justify-center"
            >
              <XCircle className="w-5 h-5 mr-2" />
              Reject
            </button>
          )}
        </div>
      )}
    </div>
  );
}
