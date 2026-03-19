import { useState, useEffect } from 'react';
import { CustomerOrder } from './components/CustomerOrder';
import { AdminDashboard } from './components/AdminDashboard';
import { QrCode, Settings } from 'lucide-react';

function App() {
  const [view, setView] = useState<'home' | 'customer' | 'admin'>('home');
  const [tableQRCode, setTableQRCode] = useState<string>('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const table = params.get('table');
    const admin = params.get('admin');

    if (admin === 'true') {
      setView('admin');
    } else if (table) {
      setTableQRCode(table);
      setView('customer');
    }
  }, []);

  if (view === 'customer' && tableQRCode) {
    return <CustomerOrder tableQRCode={tableQRCode} />;
  }

  if (view === 'admin') {
    return <AdminDashboard />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-orange-600 mb-4">TasteBits</h1>
          <p className="text-xl text-gray-700">QR Code Based Food Ordering System</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <QrCode className="w-10 h-10 text-orange-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Customer View</h2>
            <p className="text-gray-600 mb-6 text-center">
              Scan a table QR code or select a table to start ordering
            </p>
            <div className="space-y-3">
              <button
                onClick={() => {
                  setTableQRCode('table-1');
                  setView('customer');
                }}
                className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                Demo: Table 1
              </button>
              <button
                onClick={() => {
                  setTableQRCode('table-2');
                  setView('customer');
                }}
                className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                Demo: Table 2
              </button>
              <button
                onClick={() => {
                  setTableQRCode('table-3');
                  setView('customer');
                }}
                className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                Demo: Table 3
              </button>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500 text-center">
                In production, customers will scan the QR code on their table
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Settings className="w-10 h-10 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Admin Dashboard</h2>
            <p className="text-gray-600 mb-6 text-center">
              Manage orders, update status, and monitor all tables in real-time
            </p>
            <button
              onClick={() => setView('admin')}
              className="w-full bg-blue-500 text-white py-4 rounded-lg font-semibold hover:bg-blue-600 transition-colors shadow-lg text-lg"
            >
              Open Admin Dashboard
            </button>
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500 text-center">
                View and manage all incoming orders
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4">How It Works</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">
                1
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Scan QR Code</h4>
              <p className="text-sm text-gray-600">
                Customers scan the QR code on their table
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">
                2
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Browse & Order</h4>
              <p className="text-sm text-gray-600">
                Browse menu, add items to cart, and place order
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">
                3
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Kitchen Receives</h4>
              <p className="text-sm text-gray-600">
                Order appears instantly on admin dashboard
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
