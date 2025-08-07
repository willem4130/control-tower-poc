import React from 'react';
import { mockSuppliers } from '../data/mockData';

// Define types directly in component to avoid import issues
interface Deal {
  id: string;
  clientId: string;
  dealNumber: string;
  product: string;
  specifications: string;
  quantity: number;
  unitPrice: number;
  totalValue: number;
  status: 'clarifying' | 'negotiating' | 'sourcing' | 'awaiting' | 'securing' | 'transport' | 'confirmed';
  urgency: 'high' | 'medium' | 'low';
  lastActivity: string;
  createdAt: string;
}

interface TaskPanelProps {
  selectedDeal: Deal | null;
}

const TaskPanel: React.FC<TaskPanelProps> = ({ selectedDeal }) => {
  if (!selectedDeal) {
    return (
      <div className="bg-white p-6 flex items-center justify-center">
        <div className="text-center text-gray-500">
          <div className="text-4xl mb-4">📋</div>
          <p className="text-sm">Select a deal to view tasks</p>
        </div>
      </div>
    );
  }

  const getProgressPercentage = () => {
    const statuses = ['clarifying', 'negotiating', 'sourcing', 'awaiting', 'securing', 'transport', 'confirmed'];
    const currentIndex = statuses.indexOf(selectedDeal.status);
    return ((currentIndex + 1) / statuses.length) * 100;
  };

  return (
    <div className="bg-white flex flex-col" style={{height: '100vh'}}>
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Tasks & Progress</h2>
        <div className="mt-2">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Deal Progress</span>
            <span>{Math.round(getProgressPercentage())}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full" style={{height: '8px'}}>
            <div 
              className="bg-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${getProgressPercentage()}%`, height: '8px' }}
            ></div>
          </div>
        </div>
      </div>

      <div className="p-4 border-b border-gray-200">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">3</div>
            <div className="text-xs text-gray-600">Active Suppliers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">1</div>
            <div className="text-xs text-gray-600">Secured</div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <h3 className="font-medium text-gray-900 mb-3">Supplier Status</h3>
          
          {mockSuppliers.map((supplier, index) => (
            <div key={supplier.id} className="mb-4 p-3 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium text-gray-900 text-sm">{supplier.name}</h4>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    supplier.relationship === 'trusted' ? 'bg-green-100 text-green-800' :
                    supplier.relationship === 'regular' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {supplier.relationship}
                  </span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    supplier.quality === 'premium' ? 'bg-purple-100 text-purple-800' :
                    supplier.quality === 'good' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {supplier.quality}
                  </span>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  index === 0 ? 'bg-green-100 text-green-800' :
                  index === 1 ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {index === 0 ? '✅ Available' : index === 1 ? '⏳ Pending' : '❌ Unavailable'}
                </span>
              </div>
              
              <div className="text-xs text-gray-600 mb-2">{supplier.contact}</div>
              
              {index === 0 && (
                <div className="mb-3 p-2 bg-green-100 rounded text-sm">
                  <div className="font-medium text-green-800">€2.30/kg → €2.50/kg</div>
                  <div className="text-green-600 text-xs">Margin: €0.20/kg (8%)</div>
                </div>
              )}
              
              <div className="mb-3">
                <div className="mb-1">
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" className="rounded text-blue-600" defaultChecked={index === 0} />
                    <span className={index === 0 ? 'text-green-700' : 'text-gray-700'}>
                      {index === 0 ? 'Availability confirmed' : 'Check availability'}
                    </span>
                  </label>
                </div>
                <div className="mb-1">
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" className="rounded text-blue-600" defaultChecked={index === 0} />
                    <span className={index === 0 ? 'text-green-700' : 'text-gray-700'}>
                      {index === 0 ? 'Price negotiated' : 'Negotiate price'}
                    </span>
                  </label>
                </div>
                <div className="mb-1">
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" className="rounded text-blue-600" />
                    <span className="text-gray-700">Send purchase order</span>
                  </label>
                </div>
              </div>
              
              <div className="flex gap-2">
                <button className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium hover:bg-green-200">
                  📞 Call
                </button>
                <button className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium hover:bg-green-200">
                  💬 WhatsApp
                </button>
                <button className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium hover:bg-blue-200">
                  📧 Email
                </button>
                {index !== 0 && (
                  <button className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium hover:bg-red-200">
                    ❌ Remove
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="mb-3">
          <div className="text-sm font-medium text-gray-700 mb-1">Order Summary</div>
          <div className="text-lg font-bold text-gray-900">€{selectedDeal.totalValue.toLocaleString()}</div>
          <div className="text-sm text-gray-600">Total order value</div>
        </div>
        
        {selectedDeal.status === 'awaiting' ? (
          <button className="w-full bg-purple-100 text-purple-800 py-2 rounded-lg font-medium hover:bg-purple-200">
            ⏳ Awaiting Client Confirmation
          </button>
        ) : selectedDeal.status === 'confirmed' ? (
          <button className="w-full bg-green-100 text-green-800 py-2 rounded-lg font-medium">
            ✅ Order Confirmed
          </button>
        ) : (
          <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700">
            📋 Continue Sourcing
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskPanel;