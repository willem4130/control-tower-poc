// Types defined here to avoid import issues
export type DealStatus = 'clarifying' | 'negotiating' | 'sourcing' | 'awaiting' | 'securing' | 'transport' | 'confirmed';

export interface Deal {
  id: string;
  clientId: string;
  dealNumber: string;
  product: string;
  specifications: string;
  quantity: number;
  unitPrice: number;
  totalValue: number;
  status: DealStatus;
  urgency: 'high' | 'medium' | 'low';
  lastActivity: string;
  createdAt: string;
}

export interface Client {
  id: string;
  name: string;
  tier: 'VIP' | 'Regular' | 'New';
  deals: Deal[];
}

export interface Message {
  id: string;
  dealId: string;
  channel: 'whatsapp' | 'email' | 'sms' | 'phone' | 'telegram';
  column: 'buyer' | 'supplier' | 'logistics';
  sender: string;
  senderType: 'ai' | 'human' | 'client' | 'supplier' | 'logistics';
  content: string;
  timestamp: string;
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  relationship: 'trusted' | 'regular' | 'new';
  quality: 'premium' | 'good' | 'standard';
}

// Mock Data
const mockClients: Client[] = [
  {
    id: '1',
    name: 'Fresh Market Amsterdam',
    tier: 'VIP',
    deals: []
  },
  {
    id: '2', 
    name: 'Groente Centrale Rotterdam',
    tier: 'Regular',
    deals: []
  },
  {
    id: '3',
    name: 'Bio Supermarkt Utrecht',
    tier: 'New',
    deals: []
  }
];

const mockDeals: Deal[] = [
  {
    id: '1',
    clientId: '1',
    dealNumber: '#001',
    product: 'Premium Tomatoes',
    specifications: '500kg, vine tomatoes, Class I',
    quantity: 500,
    unitPrice: 2.50,
    totalValue: 1250,
    status: 'sourcing',
    urgency: 'high',
    lastActivity: '2 min ago',
    createdAt: '2024-08-07T10:30:00Z'
  },
  {
    id: '2',
    clientId: '1',
    dealNumber: '#002',
    product: 'Organic Carrots',
    specifications: '200kg, organic certification required',
    quantity: 200,
    unitPrice: 1.80,
    totalValue: 360,
    status: 'awaiting',
    urgency: 'medium',
    lastActivity: '15 min ago',
    createdAt: '2024-08-07T09:45:00Z'
  },
  {
    id: '3',
    clientId: '2',
    dealNumber: '#003',
    product: 'Bell Peppers Mix',
    specifications: '300kg, red/yellow/green mix',
    quantity: 300,
    unitPrice: 3.20,
    totalValue: 960,
    status: 'negotiating',
    urgency: 'low',
    lastActivity: '1 hour ago',
    createdAt: '2024-08-07T08:30:00Z'
  },
  {
    id: '4',
    clientId: '3',
    dealNumber: '#004',
    product: 'Lettuce Heads',
    specifications: '100 units, iceberg lettuce',
    quantity: 100,
    unitPrice: 0.85,
    totalValue: 85,
    status: 'confirmed',
    urgency: 'low',
    lastActivity: '3 hours ago',
    createdAt: '2024-08-07T07:00:00Z'
  }
];

const mockMessages: Message[] = [
  {
    id: '1',
    dealId: '1',
    channel: 'whatsapp',
    column: 'buyer',
    sender: 'Fresh Market Amsterdam',
    senderType: 'client',
    content: 'Hi, I need 500kg of premium vine tomatoes for tomorrow delivery. What can you offer?',
    timestamp: '10:30'
  },
  {
    id: '2',
    dealId: '1',
    channel: 'whatsapp',
    column: 'buyer',
    sender: 'Trader Bot',
    senderType: 'ai',
    content: 'Thanks for your inquiry! I understand you need 500kg vine tomatoes, Class I quality. Let me check availability and get back to you within 15 minutes.',
    timestamp: '10:32'
  },
  {
    id: '3',
    dealId: '1',
    channel: 'whatsapp',
    column: 'supplier',
    sender: 'Van der Berg Tomatoes',
    senderType: 'supplier',
    content: 'Good morning! We have 500kg premium vine tomatoes available. €2.30 per kg, ready for pickup today.',
    timestamp: '10:45'
  },
  {
    id: '4',
    dealId: '1',
    channel: 'email',
    column: 'supplier',
    sender: 'Greenhouse Direct',
    senderType: 'supplier',
    content: 'We can supply 500kg vine tomatoes at €2.25/kg. Delivery possible tomorrow morning.',
    timestamp: '10:50'
  }
];

const mockSuppliers: Supplier[] = [
  {
    id: '1',
    name: 'Van der Berg Tomatoes',
    contact: '+31 6 1234 5678',
    relationship: 'trusted',
    quality: 'premium'
  },
  {
    id: '2',
    name: 'Greenhouse Direct',
    contact: 'info@greenhouse.nl',
    relationship: 'regular',
    quality: 'good'
  },
  {
    id: '3',
    name: 'Fresh Produce Co.',
    contact: '+31 6 9876 5432',
    relationship: 'trusted',
    quality: 'premium'
  }
];

// Assign deals to clients
mockClients[0].deals = [mockDeals[0], mockDeals[1]];
mockClients[1].deals = [mockDeals[2]];
mockClients[2].deals = [mockDeals[3]];

const getStatusColor = (status: DealStatus): string => {
  const colors = {
    clarifying: 'bg-blue-100 text-blue-800',
    negotiating: 'bg-amber-100 text-amber-800', 
    sourcing: 'bg-yellow-100 text-yellow-800',
    awaiting: 'bg-purple-100 text-purple-800',
    securing: 'bg-blue-100 text-blue-800',
    transport: 'bg-green-100 text-green-800',
    confirmed: 'bg-green-100 text-green-800'
  };
  return colors[status];
};

const getStatusIcon = (status: DealStatus): string => {
  const icons = {
    clarifying: '📝',
    negotiating: '💰',
    sourcing: '🔍',
    awaiting: '⏳',
    securing: '💬',
    transport: '🚛',
    confirmed: '✅'
  };
  return icons[status];
};

const getUrgencyColor = (urgency: string): string => {
  const colors = {
    high: '🔴',
    medium: '🟡',
    low: '🟢'
  };
  return colors[urgency as keyof typeof colors];
};

// Default export approach - only export actual values, not types
const mockData = {
  mockClients,
  mockDeals,
  mockMessages,
  mockSuppliers,
  getStatusColor,
  getStatusIcon,
  getUrgencyColor
};

export {
  mockClients,
  mockDeals,
  mockMessages,
  mockSuppliers,
  getStatusColor,
  getStatusIcon,
  getUrgencyColor
};

export default mockData;