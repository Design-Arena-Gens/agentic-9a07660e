'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogIn, Package, Users, TrendingUp } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Lekya Logistics
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Full Stack Delivery Management System
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Automate order assignment, live tracking, and cash reconciliation with our comprehensive logistics platform.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center transform hover:scale-105 transition-transform">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Order Management</h3>
            <p className="text-gray-600">
              Track and manage orders with real-time status updates and automated assignment.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 text-center transform hover:scale-105 transition-transform">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Driver Tracking</h3>
            <p className="text-gray-600">
              Monitor driver locations in real-time with live GPS tracking on an interactive map.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 text-center transform hover:scale-105 transition-transform">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Cash Reconciliation</h3>
            <p className="text-gray-600">
              Streamline cash collection approval and verification processes.
            </p>
          </div>
        </div>

        <div className="max-w-md mx-auto bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Get Started</h2>

          <div className="space-y-4">
            <button
              onClick={() => router.push('/admin')}
              className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center"
            >
              <LogIn className="w-5 h-5 mr-2" />
              Manager Dashboard
            </button>

            <button
              onClick={() => router.push('/driver')}
              className="w-full bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center"
            >
              <LogIn className="w-5 h-5 mr-2" />
              Driver Portal
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500 text-center">
              Demo credentials available in the dashboard
            </p>
          </div>
        </div>

        <div className="mt-16 text-center text-gray-600">
          <p className="text-sm">
            Powered by Next.js, Firebase, and React Leaflet
          </p>
        </div>
      </div>
    </div>
  );
}
