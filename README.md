# Control Tower PoC - Produce Trading Platform

A modern Control Tower system for produce traders with unified inbox, real-time communication, and deal management capabilities.

## 🚀 Features

- **4-Panel Dashboard Layout**: Professional trading interface with sidebar, deal list, conversations, and tasks
- **7-Phase Deal Workflow**: Clarifying → Negotiating → Sourcing → Awaiting → Securing → Transport → Confirmed
- **Multi-Channel Communication**: WhatsApp, Email, SMS, Telegram integration display
- **Real-Time UI**: Interactive deal selection with visual feedback
- **Professional Styling**: Modern design optimized for produce trading workflows

## 🏗️ Architecture

### Monorepo Structure
```
├── apps/
│   ├── web/          # Vite + React + TypeScript frontend
│   └── api/          # Fastify backend (planned)
├── docs/             # Documentation
└── shared/           # Shared utilities and types
```

### Tech Stack
- **Frontend**: Vite, React 19, TypeScript, Custom CSS
- **Backend**: Fastify, PostgreSQL (planned)
- **Deployment**: Railway (configured)
- **Real-time**: Socket.io (planned)

## 🚦 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/willemvandenberg/control-tower-poc.git
cd control-tower-poc

# Install dependencies
npm install

# Start development server
cd apps/web
npm run dev
```

### Development
- **Frontend**: http://localhost:5173
- **API**: http://localhost:8000 (when implemented)

## 📁 Project Structure

```
apps/web/src/
├── components/
│   ├── ControlTower.tsx    # Main 4-panel layout
│   ├── Sidebar.tsx         # Navigation panel
│   ├── DealList.tsx        # Client deals with tiers
│   ├── ConversationPanel.tsx # 3-column communications
│   └── TaskPanel.tsx       # Progress & supplier management
├── data/
│   └── mockData.ts         # Sample trading data
└── index.css               # Professional styling
```

## 🎯 Demo Features

### Sample Data
- **Clients**: Fresh Market Amsterdam (VIP), Groente Centrale Rotterdam (Regular), Bio Supermarkt Utrecht (New)
- **Products**: Premium Tomatoes, Organic Carrots, Bell Peppers, Lettuce
- **Suppliers**: Van der Berg Tomatoes, Greenhouse Direct, Fresh Produce Co.
- **Communications**: Multi-channel message simulation

### Deal Workflow
1. **Clarifying** 📝 - Understanding client requirements
2. **Negotiating** 💰 - Price and terms discussion
3. **Sourcing** 🔍 - Finding suppliers
4. **Awaiting** ⏳ - Client confirmation pending
5. **Securing** 💬 - Finalizing agreements
6. **Transport** 🚛 - Logistics coordination
7. **Confirmed** ✅ - Deal completed

## 🛠️ Development Roadmap

### Phase 1 (Completed)
- [x] 4-panel responsive layout
- [x] Interactive deal selection
- [x] Mock data integration
- [x] Professional styling
- [x] TypeScript configuration

### Phase 2 (Planned)
- [ ] Fastify API backend
- [ ] PostgreSQL database
- [ ] Socket.io real-time updates
- [ ] User authentication
- [ ] Railway deployment

### Phase 3 (Future)
- [ ] WhatsApp API integration
- [ ] Email automation
- [ ] SMS notifications
- [ ] Telegram bot
- [ ] Analytics dashboard

## 🚀 Deployment

### Railway Configuration
```json
{
  "build": {
    "buildCommand": "npm run build"
  },
  "deploy": {
    "startCommand": "npm start"
  }
}
```

### Environment Variables
```env
DATABASE_URL=postgresql://...
JWT_SECRET=your-secret-key
WHATSAPP_TOKEN=your-token
EMAIL_API_KEY=your-key
```

## 📄 License

MIT License - see [LICENSE](LICENSE) for details

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

Built with ❤️ for the produce trading industry