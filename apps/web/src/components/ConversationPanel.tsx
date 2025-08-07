import React from 'react';
import { mockMessages } from '../data/mockData';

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

interface Message {
  id: string;
  dealId: string;
  channel: 'whatsapp' | 'email' | 'sms' | 'phone' | 'telegram';
  column: 'buyer' | 'supplier' | 'logistics';
  sender: string;
  senderType: 'ai' | 'human' | 'client' | 'supplier' | 'logistics';
  content: string;
  timestamp: string;
}

interface ConversationPanelProps {
  selectedDeal: Deal | null;
}

const ConversationPanel: React.FC<ConversationPanelProps> = ({ selectedDeal }) => {
  const getChannelIcon = (channel: string) => {
    const icons = {
      whatsapp: '💬',
      email: '📧',
      sms: '💬',
      phone: '📞',
      telegram: '✈️'
    };
    return icons[channel as keyof typeof icons] || '💬';
  };

  const getChannelColor = (channel: string) => {
    const colors = {
      whatsapp: 'bg-green-100 text-green-800',
      email: 'bg-blue-100 text-blue-800',
      sms: 'bg-purple-100 text-purple-800',
      phone: 'bg-amber-100 text-amber-800',
      telegram: 'bg-cyan-100 text-cyan-800'
    };
    return colors[channel as keyof typeof colors] || 'bg-gray-100 text-gray-700';
  };

  const dealMessages = selectedDeal ? mockMessages.filter(msg => msg.dealId === selectedDeal.id) : [];
  const buyerMessages = dealMessages.filter(msg => msg.column === 'buyer');
  const supplierMessages = dealMessages.filter(msg => msg.column === 'supplier');
  const logisticsMessages = dealMessages.filter(msg => msg.column === 'logistics');

  const MessageThread: React.FC<{ messages: Message[], title: string, icon: string }> = ({ messages, title, icon }) => (
    <div className="flex flex-col" style={{height: '100%'}}>
      <div className="p-3 bg-gray-50 border-b border-gray-200">
        <h3 className="font-medium text-gray-900 flex items-center gap-2">
          <span>{icon}</span>
          {title}
        </h3>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3" style={{minHeight: '400px'}}>
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 text-sm py-8">
            {selectedDeal ? 'No messages yet' : 'Select a deal to view conversations'}
          </div>
        ) : (
          <div className="space-y-3">
            {messages.map(message => (
              <div key={message.id} className={`${
                message.senderType === 'client' || message.senderType === 'supplier' || message.senderType === 'logistics' ? 'ml-0' : 'mr-0'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`channel-badge ${getChannelColor(message.channel)}`}>
                    {getChannelIcon(message.channel)}
                  </span>
                  <span className="text-xs font-medium text-gray-700">{message.sender}</span>
                  <span className="text-xs text-gray-500">{message.timestamp}</span>
                  {message.senderType === 'ai' && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">AI</span>
                  )}
                </div>
                <div className={`message-bubble ${
                  message.senderType === 'client' || message.senderType === 'supplier' || message.senderType === 'logistics' 
                    ? 'bg-white border border-gray-200' 
                    : 'bg-blue-100 border border-blue-200'
                }`}>
                  <p className="text-sm text-gray-800">{message.content}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {selectedDeal && (
        <div className="p-3 border-t border-gray-200 bg-white">
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Type a message..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
              style={{outline: 'none'}}
            />
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
              Send
            </button>
          </div>
          <div className="flex gap-1 mt-2">
            <button className="channel-badge bg-green-100 text-green-800 hover:bg-green-200">💬 WhatsApp</button>
            <button className="channel-badge bg-blue-100 text-blue-800 hover:bg-blue-200">📧 Email</button>
            <button className="channel-badge bg-purple-100 text-purple-800 hover:bg-purple-200">💬 SMS</button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-white border-r border-gray-200 grid grid-cols-3" style={{height: '100vh'}}>
      <div className="border-r border-gray-200">
        <MessageThread messages={buyerMessages} title="Client Communications" icon="👤" />
      </div>
      
      <div className="border-r border-gray-200">
        <MessageThread messages={supplierMessages} title="Supplier Communications" icon="🏭" />
      </div>
      
      <div>
        <MessageThread messages={logisticsMessages} title="Logistics" icon="🚛" />
      </div>
    </div>
  );
};

export default ConversationPanel;