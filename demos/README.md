# Mastra Demos

This directory contains all demo utilities and examples for the Mastra Multi-Agent Business Automation system.

## Structure

```
demos/
├── README.md                    # This file
├── agents/                      # Individual agent demos
│   ├── weather-agent.test.ts
│   ├── customer-support-agents.test.ts
│   └── content-creation-agents.test.ts
├── workflows/                   # Workflow integration demos
│   ├── weather-workflow.test.ts
│   ├── customer-support-workflow.test.ts
│   └── content-creation-workflow.test.ts
├── tools/                       # Individual tool demos
│   └── (placeholder for future tool demos)
├── integration/                 # End-to-end demos
│   ├── full-demo.ts
│   └── api-integration.test.ts
├── utils/                       # Demo utilities
│   └── test-helpers.ts
└── configs/                     # Demo configurations
    └── test-scenarios.ts
```

## Usage

### Quick Demo (All Components)
```bash
pnpm run demo
```

### Individual Agent Testing
```bash
# Test specific agents
pnpm run test-weather
pnpm run test-support
pnpm run test-content-agents

# Or run directly
pnpm exec tsx demos/agents/weather-agent.test.ts
```

### Workflow Testing (requires server)
```bash
# Terminal 1: Start server
pnpm run dev

# Terminal 2: Run workflow tests
pnpm run test-workflows
pnpm run test-content

# Or run directly
pnpm exec tsx demos/workflows/customer-support-workflow.test.ts
```

### API Integration Testing
```bash
pnpm run test-api
```

## Demo Categories

### Agent Demos (`/agents/`)
Individual agent demo focusing on:
- Agent response generation
- Tool integration within agents
- Error handling and edge cases
- Agent-specific functionality

### Workflow Demos (`/workflows/`)
End-to-end workflow demo including:
- Multi-step process orchestration
- Inter-agent communication
- Workflow state management
- HTTP API workflow execution

### Integration Demos (`/integration/`)
Comprehensive system demos:
- Full demo across all components
- API integration validation
- Cross-component interaction demonstration

## Demo Configuration

### Scenarios (`configs/test-scenarios.ts`)
Predefined demo scenarios for consistent demonstration:
- Customer support scenarios (billing, technical, account)
- Weather scenarios (multiple cities)
- Content creation scenarios (blog, social, newsletter)

### Demo Utilities (`utils/test-helpers.ts`)
Shared utilities including:
- Server management functions
- HTTP workflow execution
- Demo result formatting
- Section headers and console output

## Environment Setup

Before running demos, ensure you have:
1. Required environment variables (especially Groq API key)
2. Dependencies installed: `pnpm install`
3. TypeScript configured properly

### Environment Variables
Create a `.env` file with:
```bash
GROQ_API_KEY=your_groq_api_key_here
```

## Demo Patterns

### Direct Agent Demo
```typescript
const agent = mastra.getAgent('agentName');
const response = await agent.streamVNext([
    { role: 'user', content: 'demo prompt' }
]);
```

### Workflow HTTP Demo
```typescript
const result = await executeWorkflowHttp('workflowId', inputData);
```

### Error Handling
All demos include proper error handling and informative messages for debugging.

## Notes

- **Individual Agent Demos**: Run directly without server
- **Workflow Demos**: Require Mastra dev server (`pnpm run dev`)
- **AI SDK Compatibility**: Uses `streamVNext()` for AI SDK v2 compatibility
- **Package Manager**: Supports both pnpm (recommended) and npm

## Troubleshooting

### Common Issues

1. **"V2 models not supported" error**: Ensure using `streamVNext()` instead of `stream()`
2. **Workflow 404/500 errors**: May require Mastra admin interface, check http://localhost:4111
3. **Agent not found**: Verify agent registration in `src/mastra/index.ts`
4. **Server timeout**: Increase timeout or check server startup logs

### Performance Tips

- Use pnpm for faster dependency management
- Run individual agent demos for quick feedback
- Use workflow demos for end-to-end validation