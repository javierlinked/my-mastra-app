# Mastra Multi-Agent Business Automation

A comprehensive Mastra framework application demonstrating AI-powered business automation through specialized agents, tools, and orchestrated workflows.

**Author**: @javierlinked  
**Version**: 1.0.0  
**Framework**: Mastra v0.15.2 with AI SDK v5  
**Package Manager**: pnpm (recommended)

## Features

### 🌤️ Weather Intelligence System
- **Weather Agent**: Provides weather information and activity recommendations
- **Weather Tool**: Integrates with Open-Meteo API for real-time weather data
- **Weather Workflow**: End-to-end process from location lookup to activity planning

### 🎫 Customer Support Automation
- **Ticket Analyzer Agent**: Analyzes sentiment, urgency, and categorization
- **Knowledge Base Agent**: Searches internal documentation for solutions
- **Email Agent**: Handles customer communications with template-based responses
- **Customer Support Workflow**: Complete automation from ticket intake to resolution

### 📝 Content Creation System
- **Content Creator Agent**: Generates original content based on specifications
- **Content Research Agent**: Researches topics and gathers information
- **Content Reviewer Agent**: Reviews and provides feedback on content quality
- **Content Publisher Agent**: Handles content publishing and distribution
- **Content Creation Workflow**: End-to-end content production process

## Architecture

The application follows Mastra's composable AI component pattern:

```
src/mastra/
├── index.ts                 # Main Mastra instance configuration
├── agents/                  # Specialized AI agents
│   ├── weather-agent.ts
│   ├── ticket-analyzer-agent.ts
│   ├── knowledge-base-agent.ts
│   ├── email-agent.ts
│   ├── content-creator-agent.ts
│   ├── content-research-agent.ts
│   ├── content-reviewer-agent.ts
│   └── content-publisher-agent.ts
├── tools/                   # Reusable functions
│   ├── weather-tool.ts
│   ├── ticket-analyzer-tool.ts
│   ├── knowledge-base-tool.ts
│   ├── email-tool.ts
│   ├── research-tool.ts
│   └── content-review-tool.ts
└── workflows/               # Multi-step processes
    ├── weather-workflow.ts
    ├── customer-support-workflow.ts
    └── content-creation-workflow.ts
```

### 🏗️ System Architecture Diagram:

```mermaid
graph TD
    subgraph "🎫 Customer Support System"
        A[Customer Ticket] --> B[Ticket Analyzer Agent]
        B --> C[Ticket Analyzer Tool]
        C --> D[Analysis Results]
        
        D --> E[Email Agent]
        E --> F[Email Tool]
        F --> G[Acknowledgment Sent]
        
        D --> H[Knowledge Base Agent] 
        H --> I[Knowledge Base Tool]
        I --> J[Solution Found]
        
        J --> K[Email Agent]
        K --> L[Email Tool]
        L --> M{Decision}
        M -->|Solved| N[Solution Email]
        M -->|Complex| O[Escalation Email]
    end
    
    subgraph "🌤️ Weather System"
        P[Location Request] --> Q[Weather Agent]
        Q --> R[Weather Tool]
        R --> S[Weather Data]
        S --> T[Activity Suggestions]
    end
    
    subgraph "📝 Content Creation System"
        U[Content Request] --> V[Content Research Agent]
        V --> W[Research Tool]
        W --> X[Content Creator Agent]
        X --> Y[Content Reviewer Agent]
        Y --> Z[Content Publisher Agent]
    end
    
    subgraph "🧠 AI Models"
        AA[Groq Llama-3.3-70b-versatile]
        B -.-> AA
        E -.-> AA
        H -.-> AA
        Q -.-> AA
        V -.-> AA
        X -.-> AA
        Y -.-> AA
        Z -.-> AA
    end
    
    subgraph "💾 Storage"
        BB[(LibSQL Database)]
        B -.-> BB
        E -.-> BB
        H -.-> BB
        V -.-> BB
    end
    
    style A fill:#ffcdd2
    style N fill:#c8e6c9
    style O fill:#fff3e0
    style T fill:#e3f2fd
    style Z fill:#f3e5f5
```

### 🔄 Agent Collaboration Pattern:

```
┌─────────────────────────────────────────────────────────────────┐
│                    CUSTOMER SUPPORT WORKFLOW                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  📩 Ticket Input                                                │
│       ↓                                                         │
│  🤖 Ticket Analyzer Agent  ───────┐                             │
│       │                          │                             │
│       │ ┌────────────────────────▼─────────────────────────┐   │
│       │ │         ANALYSIS RESULTS                         │   │
│       │ │  • Sentiment: negative/neutral/positive          │   │
│       │ │  • Urgency: low/medium/high/critical             │   │
│       │ │  • Category: Billing/Technical/Account/etc       │   │
│       │ │  • Keywords: [extracted terms]                   │   │
│       │ │  • Actions: [recommended steps]                  │   │
│       │ └──────────────────────────────────────────────────┘   │
│       ↓                          ↓                              │
│  📧 Email Agent              📚 Knowledge Base Agent             │
│       │                          │                              │
│       │                          │                              │
│  📤 Send Acknowledgment     🔍 Search Solutions                 │
│       │                          │                              │
│       └──────────┬───────────────┘                              │
│                  ↓                                              │
│             📧 Email Agent                                      │
│                  │                                              │
│            📤 Send Final Response                               │
│                  │                                              │
│            ✅ Resolution Complete                               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Getting Started

### Prerequisites
- Node.js >= 20.9.0
- pnpm (recommended) or npm

### Installation
```bash
# Using pnpm (recommended)
pnpm install

# Or using npm
npm install
```

### 🚀 Quick Start - 3 Ways to Use:

#### Option 1: Agent Demo (Works Now)
```bash
# Test individual agents and their capabilities
pnpm run demo
# Or with npm: npm run demo
```

#### Option 2: Mastra Development Console (Recommended for Workflows)
```bash
# Start interactive development server
pnpm run dev
# Or with npm: npm run dev

# Access the Mastra admin interface at:
# http://localhost:4111
# Use the web interface to run workflows interactively
```

#### Option 3: Workflow Demo Script (Experimental)
```bash
# Automated workflow testing (requires server)
pnpm run test-workflows
```

#### Option 4: Custom Integration
```typescript
import { mastra } from './src/mastra/index';

// Test agents directly (works in Node.js)
const agent = mastra.getAgent('ticketAnalyzerAgent');
const response = await agent.stream([
    { role: 'user', content: 'Analyze this ticket: ...' }
]);

// Note: Full workflows should be run through the Mastra server
```

### Development
```bash
pnpm run dev
# Or with npm: npm run dev
```

### Build
```bash
pnpm run build
# Or with npm: npm run build
```

### Production
```bash
pnpm run start
# Or with npm: npm run start
```

## Usage Examples

### 🎯 Customer Support Workflow - Visual Guide

```mermaid
graph TD
    A[📩 Customer Ticket Arrives] --> B{🔍 Ticket Analysis}
    B --> C[📊 Sentiment: negative/neutral/positive]
    B --> D[⚡ Urgency: low/medium/high/critical]  
    B --> E[📁 Category: Billing/Technical/Account/etc]
    
    C --> F[📧 Send Acknowledgment Email]
    D --> F
    E --> F
    
    F --> G[🔍 Search Knowledge Base]
    G --> H{💡 Solution Found?}
    
    H -->|✅ Yes| I[📩 Send Solution Email]
    H -->|❌ No| J[⚠️ Escalate to Human]
    H -->|🆘 Critical| J
    
    I --> K[✅ Ticket Resolved]
    J --> L[👤 Human Takes Over]
    
    style A fill:#e1f5fe
    style K fill:#e8f5e8
    style L fill:#fff3e0
    style J fill:#ffebee
```

#### 📋 Step-by-Step Process:

```
🎫 STEP 1: Ticket Analysis
┌─────────────────────────────────────┐
│ Input: Customer ticket content      │
│ Agent: Ticket Analyzer Agent        │
│ Tool: Ticket Analyzer Tool          │
│ Output: Sentiment + Urgency + Cat.  │
└─────────────────────────────────────┘
           ↓
📄 STEP 2: Send Acknowledgment  
┌─────────────────────────────────────┐
│ Agent: Email Agent                  │
│ Tool: Email Tool                    │
│ Template: "acknowledgment"          │
│ Output: Confirmation email sent     │
└─────────────────────────────────────┘
           ↓
🔍 STEP 3: Search for Solutions
┌─────────────────────────────────────┐
│ Agent: Knowledge Base Agent         │
│ Tool: Knowledge Base Tool           │
│ Input: Keywords + Category          │
│ Output: Relevant articles + score   │
└─────────────────────────────────────┘
           ↓
📤 STEP 4: Provide Resolution
┌─────────────────────────────────────┐
│ Agent: Email Agent                  │
│ Tool: Email Tool                    │
│ Logic: Solution OR Escalation       │
│ Output: Final resolution            │
└─────────────────────────────────────┘
```

#### 🚀 Quick Start Guide:

**1. Run the Demo:**
```bash
# Start the development server
pnpm run dev
# Or with npm: npm run dev

# In another terminal, run the demo
pnpm run demo
# Or with npm: npm run demo
```

**2. Example Input:**
```typescript
const supportTicket = {
    ticketId: 'TICKET-001',
    customerEmail: 'john.doe@example.com',
    customerName: 'John Doe',
    ticketContent: 'I was charged twice this month, need urgent refund!',
    customerHistory: 'Previous customer, usually pays on time'
};
```

**3. Expected Output Flow:**
```
🎯 Running Customer Support Workflow Demo...

🔍 Processing ticket: TICKET-001
👤 Customer: John Doe  
📧 Email: john.doe@example.com
💬 Issue: I was charged twice this month, need urgent refund!

══════════════════════════════════════════════════════════════

🤖 STEP 1: Analyzing ticket...
   ├─ Sentiment: negative (detected frustration)
   ├─ Urgency: high (urgent refund request)
   ├─ Category: Billing
   └─ Est. Resolution: 2 hours

📧 STEP 2: Sending acknowledgment email...
   ├─ Template: acknowledgment  
   ├─ Subject: "Ticket Received (HIGH PRIORITY) - #TICKET-001"
   └─ Status: sent

🔍 STEP 3: Searching knowledge base...
   ├─ Query: "billing refund duplicate charge"
   ├─ Results: 3 relevant articles found
   └─ Best match: "Billing Cycle and Payment Methods" (85% relevance)

✅ STEP 4: Sending solution email...
   ├─ Template: solution
   ├─ Subject: "Solution Provided - Ticket #TICKET-001"  
   └─ Content: Step-by-step refund process

🎉 Workflow Complete: true
```

### Weather Workflow
The weather workflow takes a city name and provides weather-based activity recommendations:

**Input:**
```json
{
  "city": "Buenos Aires"
}
```

**Process:**
1. Fetches weather forecast for the location
2. Uses the Weather Agent to generate activity recommendations
3. Returns formatted suggestions for indoor/outdoor activities

### Customer Support Workflow
The customer support workflow processes support tickets end-to-end:

**Input:**
```json
{
  "ticketId": "TICKET-001",
  "customerEmail": "john.doe@example.com", 
  "customerName": "John Doe",
  "ticketContent": "I'm having billing issues and need urgent help!",
  "customerHistory": "Previous customer, usually pays on time"
}
```

**Process:**
1. **Analysis**: Ticket Analyzer Agent determines sentiment, urgency, and category
2. **Acknowledgment**: Email Agent sends confirmation to customer
3. **Solution Search**: Knowledge Base Agent finds relevant solutions
4. **Resolution**: Email Agent sends solution or escalates to human support

### 🧪 Testing Different Scenarios:

Try these examples to see different workflow paths:

#### 📈 High Urgency Billing Issue (Likely Resolution):
```typescript
{
    ticketId: 'TICKET-BILLING-001',
    customerEmail: 'frustrated@customer.com',
    customerName: 'Frustrated Customer',
    ticketContent: 'I was charged twice for my subscription! This is urgent, I need immediate refund!',
    customerHistory: 'Premium customer, 2 years subscription'
}
```
**Expected Path:** Analysis → Acknowledgment → Knowledge Base Search → Solution Email ✅

#### 🔧 Complex Technical Issue (Likely Escalation):
```typescript
{
    ticketId: 'TICKET-TECH-001', 
    customerEmail: 'developer@company.com',
    customerName: 'Tech Developer',
    ticketContent: 'Critical API failure in production. Error 500 on all endpoints. System completely down!',
    customerHistory: 'Enterprise client, mission-critical usage'
}
```
**Expected Path:** Analysis → Acknowledgment → Knowledge Base Search → Escalation Email ⚠️

#### 😊 Simple Account Question (Quick Resolution):
```typescript
{
    ticketId: 'TICKET-ACCOUNT-001',
    customerEmail: 'newbie@example.com', 
    customerName: 'New User',
    ticketContent: 'Hi! I forgot my password and cannot log in. Can you help me reset it?',
    customerHistory: 'New customer, registered yesterday'
}
```
**Expected Path:** Analysis → Acknowledgment → Knowledge Base Search → Solution Email ✅

## Agents Overview

### Weather Agent
- Model: Groq Llama-3.3-70b-versatile
- Function: Weather information and activity planning
- Tools: Weather Tool (Open-Meteo API)

### Ticket Analyzer Agent  
- Model: Groq Llama-3.3-70b-versatile
- Function: Support ticket sentiment and urgency analysis
- Tools: Ticket Analyzer Tool

### Knowledge Base Agent
- Model: Groq Llama-3.3-70b-versatile  
- Function: Internal documentation search
- Tools: Knowledge Base Tool

### Email Agent
- Model: Groq Llama-3.3-70b-versatile
- Function: Customer communication management
- Tools: Email Tool (template-based)

### Content Creator Agent
- Model: Groq Llama-3.3-70b-versatile
- Function: Original content generation and writing
- Tools: Content Review Tool

### Content Research Agent
- Model: Groq Llama-3.3-70b-versatile
- Function: Topic research and information gathering
- Tools: Research Tool

### Content Reviewer Agent
- Model: Groq Llama-3.3-70b-versatile
- Function: Content quality assessment and feedback
- Tools: Content Review Tool

### Content Publisher Agent
- Model: Groq Llama-3.3-70b-versatile
- Function: Content distribution and publishing
- Tools: Content Review Tool

## Development Patterns

### Adding New Agents
1. Create agent file in `src/mastra/agents/`
2. Import required tools
3. Configure with Groq model and memory
4. Register in `src/mastra/index.ts`

### Creating Tools
1. Use `createTool()` with unique ID
2. Define Zod input/output schemas  
3. Implement `execute` function
4. Import into relevant agents

### Building Workflows
1. Create workflow steps with `createStep()`
2. Chain steps with `.then()`
3. Always call `workflow.commit()`
4. Register in main Mastra instance

## Business Logic

### Customer Support Priority System
- **Critical**: Urgent keywords, immediate escalation
- **High**: Important issues, <4 hour response
- **Medium**: Standard tickets, 24 hour response  
- **Low**: General inquiries, standard handling

### Knowledge Base Categories
- Account Management
- Billing  
- Technical Support
- Refunds & Cancellations
- General Inquiry

### Email Templates
- **Acknowledgment**: Initial ticket receipt
- **Solution**: Providing resolution
- **Escalation**: Transferring to specialist
- **Follow-up**: Checking resolution status
- **Closing**: Final ticket closure

## Configuration

### Environment Variables
Create a `.env` file for configuration:
```bash
# Add your environment variables here
GROQ_API_KEY=your_groq_api_key
```

### Storage
- Development: In-memory SQLite (`:memory:`)
- Production: Persistent SQLite (`file:../mastra.db`)
- Agent Memory: Persistent storage in `.mastra/mastra.db`

## Troubleshooting

### ❌ "Cannot read properties of undefined (reading 'addEventListener')"

This error occurs when trying to run workflows directly in Node.js. **Solution:**

1. **For Agent Testing**: Use `pnpm run demo` - this works perfectly
2. **For Workflow Testing**: Use the Mastra development server:
   ```bash
   pnpm run dev
   # Then visit http://localhost:4111 to run workflows interactively
   ```

### 🔧 Why Workflows Need the Server

Mastra workflows are designed to run in the Mastra server environment, not directly in Node.js scripts. The server provides:
- Proper event handling
- Workflow state management  
- Interactive monitoring
- Step-by-step execution

### ✅ What Works in Node.js
- ✅ Individual agents (`mastra.getAgent()`) - **Now working with upgraded packages!**
- ✅ Individual tools (imported and called directly)
- ✅ Agent streaming responses (using `streamVNext`)
- ✅ Full demo script with `pnpm run demo`
- ❌ Full workflow execution (needs Mastra server)

## Related Documentation

- **[WORKFLOW_GUIDE.md](./WORKFLOW_GUIDE.md)** - Detailed visual guide for customer support workflow usage
- **[Demos](./demos/README.md)** - Examples of Mastra flows.

## Contributing

1. Follow the existing file naming patterns
2. Use Zod schemas for all inputs/outputs
3. Include error handling for external APIs
4. Test workflows end-to-end
5. Maintain documentation consistency across all files

## License

ISC