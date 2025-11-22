'use client';

import { Driver } from '@/lib/types';
import { Truck, Star, MapPin, Circle } from 'lucide-react';

interface DriverListProps {
  drivers: Driver[];
  selectedDriverId?: string;
  onSelectDriver?: (driverId: string) => void;
}

export default function DriverList({ drivers, selectedDriverId, onSelectDriver }: DriverListProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
        <Truck className="w-6 h-6 mr-2" />
        Active Drivers
      </h2>
      <div className="space-y-3">
        {drivers.map((driver) => (
          <div
            key={driver.id}
            onClick={() => onSelectDriver?.(driver.id)}
            className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
              selectedDriverId === driver.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-blue-300'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold text-gray-900">{driver.name}</h3>
                <p className="text-sm text-gray-600">{driver.vehicleNumber}</p>
              </div>
              <div className="flex items-center">
                <Circle
                  className={`w-3 h-3 mr-1 ${
                    driver.isOnline ? 'text-green-500 fill-green-500' : 'text-gray-400 fill-gray-400'
                  }`}
                />
                <span className={`text-sm ${driver.isOnline ? 'text-green-600' : 'text-gray-600'}`}>
                  {driver.isOnline ? 'Online' : 'Offline'}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-600">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{driver.totalDeliveries} deliveries</span>
              </div>
              <div className="flex items-center">
                <Star className="w-4 h-4 mr-1 text-yellow-500 fill-yellow-500" />
                <span>{driver.rating}</span>
              </div>
            </div>

            {driver.currentLocation && (
              <div className="mt-2 text-xs text-gray-500">
                Last location: {new Date(driver.currentLocation.timestamp).toLocaleTimeString()}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
