## 1. EXECUTIVE SUMMARY

### 1.1 Product Overview

The Control Tower & Unified Inbox is a comprehensive deal management system for produce traders, enabling real-time monitoring, sourcing, and communication across buyer-supplier-logistics channels. The system consolidates multi-channel conversations, automates status tracking, and provides task-driven workflows for complex produce transactions.

### 1.2 Business Objectives

•⁠  ⁠*Operational Efficiency*: Reduce deal completion time by 40% through automated status tracking
•⁠  ⁠*Risk Mitigation*: Minimize supplier relationship damage through proper confirmation flows
•⁠  ⁠*Scalability*: Support 100+ concurrent deals across multiple traders
•⁠  ⁠*Transparency*: Provide complete audit trail for all deal communications and decisions

### 1.3 Success Metrics

•⁠  ⁠Average deal completion time: <6 hours (target)
•⁠  ⁠Client confirmation rate: >85% after sourcing
•⁠  ⁠Supplier relationship retention: >95%
•⁠  ⁠Communication response time: <15 minutes average

-----

## 2. PRODUCT ARCHITECTURE

### 2.1 Core Components

1.⁠ ⁠*Control Tower Dashboard*: Master deal monitoring interface
1.⁠ ⁠*Unified Inbox*: Multi-channel communication hub
1.⁠ ⁠*Sourcing Modal*: Supplier research and selection tool
1.⁠ ⁠*Task Management*: Workflow progression tracking

### 2.2 System Integration Points

•⁠  ⁠*Omni-channel Communication*: WhatsApp, Email, SMS, Phone, Telegram
•⁠  ⁠*ERP Integration*: Automatic order creation upon deal completion
•⁠  ⁠*Supplier Systems*: Real-time inventory and pricing feeds
•⁠  ⁠*Logistics Partners*: Transport booking and tracking APIs

-----

## 3. DETAILED FEATURE SPECIFICATIONS

## 3.1 CONTROL TOWER DASHBOARD

### 3.1.1 Layout Architecture


[Sidebar] | [Client Deal List] | [3-Column Conversations] | [Task Management]
  80px    |      350px        |         650px            |     420px


### 3.1.2 Client Deal List (Left Panel)

*Purpose*: Hierarchical view of all active client deals organized by buyer

*Core Features*:

•⁠  ⁠*Client Grouping*: Expandable client cards with VIP/Regular/New tier indicators
•⁠  ⁠*Deal Cards*: Individual product deals with status, value, urgency indicators
•⁠  ⁠*Smart Filtering*: By status, urgency, trader, value range
•⁠  ⁠*Real-time Updates*: Auto-refresh every 30 seconds

*Deal Card Information*:

•⁠  ⁠Product name and specifications
•⁠  ⁠Deal number (auto-generated: #001, #002, etc.)
•⁠  ⁠Quantity and unit price
•⁠  ⁠Total value
•⁠  ⁠Current status indicator
•⁠  ⁠Last activity timestamp
•⁠  ⁠Urgency flags (🔴 High, 🟡 Medium, 🟢 Low)

*Status Indicators*:

•⁠  ⁠📝 *Clarifying* (Blue): Product specifications being confirmed
•⁠  ⁠💰 *Negotiating* (Orange): Price negotiation in progress
•⁠  ⁠🔍 *Sourcing* (Yellow): Finding suppliers
•⁠  ⁠⏳ *Awaiting Client Confirmation* (Purple): Client must confirm found availability
•⁠  ⁠💬 *Securing* (Blue): Sending purchase orders to suppliers
•⁠  ⁠🚛 *Transport* (Green): Arranging logistics
•⁠  ⁠✅ *Confirmed* (Green): Order confirmation sent to client

### 3.1.3 Three-Column Conversations (Center Panel)

*Purpose*: Deal-scoped communication threads showing only conversations relevant to selected deal

*Column Structure*:

1.⁠ ⁠*Buyer Column* (👤): Trader ↔️ Client communications
1.⁠ ⁠*Supplier Column* (🏭): Trader ↔️ All suppliers for this deal only
1.⁠ ⁠*Logistics Column* (🚛): Trader ↔️ Transport partners for this deal

*Message Features*:

•⁠  ⁠*Channel Indicators*: Visual badges for WhatsApp, Email, SMS, Phone
•⁠  ⁠*Sender Labels*: AI vs Human distinction with colored badges
•⁠  ⁠*Timestamps*: Consistent formatting across channels
•⁠  ⁠*Deal Filtering*: Only shows messages tagged with selected deal ID
•⁠  ⁠*Auto-Threading*: Groups related messages chronologically
•⁠  ⁠*Status Triggers*: Conversations automatically update deal status

*Message Input Bar*:

•⁠  ⁠*Channel Selector*: Toggle between WhatsApp, Email, SMS, etc.
•⁠  ⁠*Quick Actions*: Template responses, contact buttons
•⁠  ⁠*Deal Context*: Auto-tags outgoing messages with deal ID

### 3.1.4 Task Management Panel (Right Panel)

*Purpose*: Actionable task list per selected deal with progress tracking

*Header Stats*:

•⁠  ⁠Suppliers count (Active/Total)
•⁠  ⁠Secured suppliers count
•⁠  ⁠Remaining tasks count
•⁠  ⁠Deal progress percentage

*Supplier Sections*:

•⁠  ⁠*Supplier Info*: Name, contact, relationship status
•⁠  ⁠*Current Status*: Available, Secured, Unavailable with color coding
•⁠  ⁠*Task Checklist*: Interactive checkboxes for deal progression
•⁠  ⁠*Quick Actions*: Call, WhatsApp, Email, Modify, Remove buttons
•⁠  ⁠*Pricing Display*: Source price → Client price with margin calculation

*Order Confirmation Section*:

•⁠  ⁠*Readiness Indicator*: Shows when all suppliers secured
•⁠  ⁠*Client Confirmation Button*: Sends final order confirmation
•⁠  ⁠*Value Summary*: Total order value and profit margins

-----

## 3.2 SOURCING MODAL

### 3.2.1 Purpose & Trigger

*Purpose*: Comprehensive supplier research and selection interface
*Trigger*: Clicking on any product in deal list or “Source Product” action

### 3.2.2 Modal Layout


[Header: Product Info & Order Value] 
[Filters: All Suppliers | On Pricelist | Possible]
[Supplier Table: 6 columns with 12+ rows]


### 3.2.3 Supplier Table Structure

*Columns*:

1.⁠ ⁠*Supplier* (220px): Name, quality badges, trust indicators
1.⁠ ⁠*Availability Status* (140px): Dropdown with status options
1.⁠ ⁠*Pricing & Margin* (180px): Source → Client price with margin %
1.⁠ ⁠*Total Cost* (140px): Supplier cost for full order quantity
1.⁠ ⁠*Notes & Terms* (200px): Delivery, payment, special conditions
1.⁠ ⁠*Actions* (140px): Contact and selection buttons

*Supplier Categories*:

•⁠  ⁠*On Pricelist* (6 suppliers): Today’s confirmed offerings
•⁠  ⁠*Possible* (6+ suppliers): Historical suppliers worth checking
•⁠  ⁠*Status Dropdown* per supplier:
  - 📋 Offered at [timestamp]
  - ⏳ Pending availability check
  - ✅ Available (confirmed)
  - ⏳ Pending confirmation
  - 🔒 Secured
  - ❌ No longer available

### 3.2.4 Selection Workflow

1.⁠ ⁠*Add to Plan*: Supplier added to sourcing plan
1.⁠ ⁠*Contact Supplier*: Call/WhatsApp/Email options
1.⁠ ⁠*Status Updates*: Manual or auto-detected from conversations
1.⁠ ⁠*Unavailable Handling*: Find alternatives or remove from plan
1.⁠ ⁠*Final Selection*: Secure with chosen supplier(s)

### 3.2.5 Alternative Sourcing

*When Supplier Unavailable*:

•⁠  ⁠*Find Alternatives*: Show 3+ backup suppliers with pricing
•⁠  ⁠*Client Communication*: Option to inform client of changes
•⁠  ⁠*Remove from Plan*: Clean removal with impact assessment

-----

## 3.3 UNIFIED INBOX

### 3.3.1 Communication Channels

*Supported Channels*:

•⁠  ⁠WhatsApp Business API
•⁠  ⁠Email (SMTP/IMAP)
•⁠  ⁠SMS Gateway
•⁠  ⁠Phone (VoIP integration)
•⁠  ⁠Telegram Bot API

### 3.3.2 Message Processing

*Auto-Detection Features*:

•⁠  ⁠*Deal Association*: Messages automatically tagged with deal IDs
•⁠  ⁠*Status Updates*: Conversation content triggers status changes
•⁠  ⁠*Contact Recognition*: Supplier/client identification
•⁠  ⁠*Intent Classification*: Inquiry, confirmation, negotiation, cancellation

*Manual Logging Options*:

•⁠  ⁠*Phone Call Summaries*: Trader logs call outcomes
•⁠  ⁠*Meeting Notes*: Face-to-face interaction records
•⁠  ⁠*Status Overrides*: Manual status adjustments when needed

### 3.3.3 Conversation Threading

*Deal-Scoped Filtering*:

•⁠  ⁠Messages filtered by selected deal context
•⁠  ⁠Cross-deal contamination prevention
•⁠  ⁠Supplier conversation separation by deal ID
•⁠  ⁠Historical conversation access

-----

## 4. BUSINESS LOGIC & WORKFLOWS

### 4.1 Deal Progression Workflow

*Phase 1: Clarifying (📝)*

•⁠  ⁠Client submits product inquiry
•⁠  ⁠AI/Chatbot clarifies specifications
•⁠  ⁠Loop until mutual understanding achieved

*Phase 2: Negotiating (💰)*

•⁠  ⁠Price discussion based on personalized pricelist
•⁠  ⁠Negotiation rounds until agreement or decline
•⁠  ⁠Confirmation: “Thanks, checking availability”

*Phase 3: Sourcing (🔍)*

•⁠  ⁠Contact suppliers for availability
•⁠  ⁠Check multiple suppliers if needed
•⁠  ⁠Do NOT secure products yet

*Phase 4: Awaiting Client Confirmation (⏳)*

•⁠  ⁠Inform client: “Found your product, still want it?”
•⁠  ⁠Wait for client re-confirmation
•⁠  ⁠Handle client changes or cancellations

*Phase 5: Securing (💬)*

•⁠  ⁠Send purchase orders to confirmed suppliers
•⁠  ⁠Negotiate terms if needed
•⁠  ⁠Receive supplier confirmations

*Phase 6: Transport (🚛)*

•⁠  ⁠Source logistics partners (optional initially)
•⁠  ⁠Book transport when required
•⁠  ⁠Coordinate pickup/delivery times

*Phase 7: Confirmed (✅)*

•⁠  ⁠Send order confirmation to client
•⁠  ⁠Create ERP order automatically
•⁠  ⁠Mark deal as complete

### 4.2 Status Transition Rules

*Automatic Triggers*:

•⁠  ⁠Message keywords trigger status updates
•⁠  ⁠Time-based escalations for overdue responses
•⁠  ⁠System integrations update status

*Manual Overrides*:

•⁠  ⁠Trader can manually adjust status
•⁠  ⁠Audit trail for all manual changes
•⁠  ⁠Approval workflows for major modifications

### 4.3 Multi-Supplier Handling

*Supplier Selection*:

•⁠  ⁠Primary + backup supplier strategy
•⁠  ⁠Split orders across multiple suppliers
•⁠  ⁠Alternative supplier workflows

*Risk Management*:

•⁠  ⁠No supplier commitments before client confirmation
•⁠  ⁠Graceful fallback when suppliers unavailable
•⁠  ⁠Relationship preservation protocols

-----

## 5. USER EXPERIENCE SPECIFICATIONS

### 5.1 Responsive Design

*Desktop First* (Primary): 1400px+ optimized
*Tablet Support* (Secondary): 768px+ basic functionality
*Mobile* (Future): Companion app for notifications

### 5.2 Performance Requirements

•⁠  ⁠*Page Load*: <2 seconds initial load
•⁠  ⁠*Message Sync*: <5 seconds cross-channel
•⁠  ⁠*Status Updates*: Real-time (<1 second)
•⁠  ⁠*Search*: <1 second results

### 5.3 Accessibility

•⁠  ⁠WCAG 2.1 AA compliance
•⁠  ⁠Keyboard navigation support
•⁠  ⁠High contrast mode
•⁠  ⁠Screen reader compatibility

### 5.4 Multi-Language Support

•⁠  ⁠Dutch (Primary)
•⁠  ⁠English (Secondary)
•⁠  ⁠German (Future consideration)

-----

## 6. TECHNICAL SPECIFICATIONS

### 6.1 System Architecture

*Frontend*: React with TypeScript
*Backend*: Node.js/Express API
*Database*: PostgreSQL with Redis caching
*Real-time*: WebSocket connections
*Authentication*: JWT with role-based access

### 6.2 Integration Requirements

*Communication APIs*:

•⁠  ⁠WhatsApp Business API
•⁠  ⁠SendGrid/Mailgun for email
•⁠  ⁠Twilio for SMS/Voice
•⁠  ⁠Telegram Bot API

*Business Systems*:

•⁠  ⁠ERP integration (REST API)
•⁠  ⁠Supplier inventory feeds
•⁠  ⁠Logistics partner APIs
•⁠  ⁠Payment system integration

### 6.3 Data Management

*Deal Data Structure*:

•⁠  ⁠Deal ID, client info, products, timeline
•⁠  ⁠Message threads with channel metadata
•⁠  ⁠Supplier information and status history
•⁠  ⁠Task completion tracking

*Data Retention*:

•⁠  ⁠Active deals: Real-time access
•⁠  ⁠Completed deals: 2-year archive
•⁠  ⁠Communication logs: 7-year retention
•⁠  ⁠Audit trails: Permanent storage

-----

## 7. SUCCESS METRICS & KPIs

### 7.1 Operational Metrics

•⁠  ⁠*Deal Completion Time*: Target <6 hours average
•⁠  ⁠*Client Response Rate*: >85% after sourcing confirmation
•⁠  ⁠*Supplier Confirmation Rate*: >90% when PO sent
•⁠  ⁠*Communication Response Time*: <15 minutes average

### 7.2 Business Metrics

•⁠  ⁠*Deal Value*: Track order values and profit margins
•⁠  ⁠*Client Retention*: Repeat business percentage
•⁠  ⁠*Supplier Relationship Health*: Cancellation rates
•⁠  ⁠*Trader Productivity*: Deals per trader per day

### 7.3 Technical Metrics

•⁠  ⁠*System Uptime*: >99.5%
•⁠  ⁠*Message Delivery*: >99% success rate
•⁠  ⁠*Status Update Accuracy*: >95% automatic detection
•⁠  ⁠*User Satisfaction*: >4.0/5.0 rating

-----

## 8. IMPLEMENTATION PHASES

### 8.1 Phase 1: Core Foundation (MVP)

*Scope*: Basic Control Tower with manual status updates

•⁠  ⁠Client deal list with basic filtering
•⁠  ⁠Simple 3-column conversations
•⁠  ⁠Manual task tracking
•⁠  ⁠Single-channel communication (WhatsApp)

### 8.2 Phase 2: Sourcing Integration

*Scope*: Add sourcing modal and supplier management

•⁠  ⁠Comprehensive supplier database
•⁠  ⁠Sourcing workflow automation
•⁠  ⁠Multi-supplier handling
•⁠  ⁠Alternative sourcing capabilities

### 8.3 Phase 3: Advanced Automation

*Scope*: AI-powered status detection and multi-channel

•⁠  ⁠Conversation-based status updates
•⁠  ⁠Full omni-channel support
•⁠  ⁠Advanced filtering and search
•⁠  ⁠Analytics and reporting

### 8.4 Phase 4: Enterprise Features

*Scope*: Scaling and optimization features

•⁠  ⁠Multi-trader collaboration
•⁠  ⁠Advanced reporting dashboard
•⁠  ⁠API integrations with external systems
•⁠  ⁠Mobile companion app

-----

## 9. RISK ASSESSMENT & MITIGATION

### 9.1 Technical Risks

*API Dependencies*: Backup communication channels
*Data Loss*: Comprehensive backup strategy
*Performance*: Scalable architecture design
*Security*: End-to-end encryption

### 9.2 Business Risks

*Supplier Disruption*: Gradual rollout strategy
*User Adoption*: Extensive training program
*Workflow Changes*: Change management plan
*Integration Complexity*: Phased implementation

### 9.3 Compliance Considerations

*Data Privacy*: GDPR compliance
*Communication Logs*: Legal retention requirements
*Financial Records*: Audit trail maintenance
*Cross-border*: International trading regulations

-----

*Document Version*: 1.0
*Last Updated*: Current
*Next Review*: Upon Phase 1 completion
*Stakeholders*: Product Team, Development Team, Trading Operations