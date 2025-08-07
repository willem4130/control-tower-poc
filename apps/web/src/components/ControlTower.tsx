import React, { useState } from 'react';
import Sidebar from './Sidebar';
import DealList from './DealList';
import ConversationPanel from './ConversationPanel';
import TaskPanel from './TaskPanel';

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

const ControlTower: React.FC = () => {
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);

  return (
    <div className="control-tower-grid bg-gray-50">
      <Sidebar />
      <DealList onSelectDeal={setSelectedDeal} selectedDeal={selectedDeal} />
      <ConversationPanel selectedDeal={selectedDeal} />
      <TaskPanel selectedDeal={selectedDeal} />
    </div>
  );
};

export default ControlTower;