import React from 'react';
import { mockClients, getStatusColor, getStatusIcon, getUrgencyColor } from '../data/mockData';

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

interface DealListProps {
  onSelectDeal: (deal: Deal) => void;
  selectedDeal: Deal | null;
}

const DealList: React.FC<DealListProps> = ({ onSelectDeal, selectedDeal }) => {
  return (
    <div className="bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Active Deals</h2>
        <div className="flex gap-2 mt-2">
          <button className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">All</button>
          <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">Urgent</button>
          <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">My Deals</button>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {mockClients.map(client => (
          <div key={client.id} className="border-b border-gray-200">
            <div className="p-3 bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-gray-900 text-sm">{client.name}</h3>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    client.tier === 'VIP' ? 'bg-purple-100 text-purple-800' :
                    client.tier === 'Regular' ? 'bg-blue-100 text-blue-800' : 
                    'bg-green-100 text-green-800'
                  }`}>
                    {client.tier}
                  </span>
                </div>
                <span className="text-xs text-gray-500">{client.deals.length} deals</span>
              </div>
            </div>
            
            <div className="space-y-0">
              {client.deals.map(deal => (
                <div 
                  key={deal.id}
                  onClick={() => onSelectDeal(deal)}
                  className={`p-3 cursor-pointer transition-colors ${
                    selectedDeal?.id === deal.id ? 'bg-blue-50 border-r-2 border-blue-500' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-900">{deal.dealNumber}</span>
                      <span className="text-xs text-gray-500">{getUrgencyColor(deal.urgency)}</span>
                    </div>
                    <span className="text-xs text-gray-500">{deal.lastActivity}</span>
                  </div>
                  
                  <h4 className="font-medium text-gray-900 text-sm mb-1">{deal.product}</h4>
                  <p className="text-xs text-gray-600 mb-2">{deal.specifications}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`deal-status-badge ${getStatusColor(deal.status)}`}>
                        {getStatusIcon(deal.status)}
                        {deal.status.charAt(0).toUpperCase() + deal.status.slice(1)}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">€{deal.totalValue.toLocaleString()}</div>
                      <div className="text-xs text-gray-500">{deal.quantity}kg @ €{deal.unitPrice}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DealList;