'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Driver } from '@/lib/types';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';

const truckIcon = new Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const offlineIcon = new Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-grey.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface LiveMapProps {
  drivers: Driver[];
  selectedDriverId?: string;
}

function MapController({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

export default function LiveMap({ drivers, selectedDriverId }: LiveMapProps) {
  const [mounted, setMounted] = useState(false);
  const [center, setCenter] = useState<[number, number]>([40.7128, -74.0060]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (selectedDriverId) {
      const driver = drivers.find((d) => d.id === selectedDriverId);
      if (driver?.currentLocation) {
        setCenter([driver.currentLocation.lat, driver.currentLocation.lng]);
      }
    }
  }, [selectedDriverId, drivers]);

  if (!mounted) {
    return (
      <div className="w-full h-full bg-gray-100 flex items-center justify-center">
        <p className="text-gray-500">Loading map...</p>
      </div>
    );
  }

  return (
    <MapContainer
      center={center}
      zoom={12}
      style={{ height: '100%', width: '100%' }}
      className="z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapController center={center} />
      {drivers.map((driver) => {
        if (!driver.currentLocation) return null;
        return (
          <Marker
            key={driver.id}
            position={[driver.currentLocation.lat, driver.currentLocation.lng]}
            icon={driver.isOnline ? truckIcon : offlineIcon}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-bold">{driver.name}</h3>
                <p className="text-sm text-gray-600">{driver.vehicleNumber}</p>
                <p className="text-sm">
                  Status: <span className={driver.isOnline ? 'text-green-600' : 'text-gray-600'}>
                    {driver.isOnline ? 'Online' : 'Offline'}
                  </span>
                </p>
                <p className="text-sm">Deliveries: {driver.totalDeliveries}</p>
                <p className="text-sm">Rating: ⭐ {driver.rating}</p>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
