# Mastra Tests

This directory contains all testing utilities and demos for the Mastra Multi-Agent Business Automation system.

## Structure

```
tests/
├── README.md                    # This file
├── agents/                      # Individual agent tests
│   ├── weather-agent.test.ts
│   ├── customer-support-agents.test.ts
│   └── content-creation-agents.test.ts
├── workflows/                   # Workflow integration tests
│   ├── weather-workflow.test.ts
│   ├── customer-support-workflow.test.ts
│   └── content-creation-workflow.test.ts
├── tools/                       # Individual tool tests
│   └── (placeholder for future tool tests)
├── integration/                 # End-to-end tests
│   ├── full-demo.ts
│   └── api-integration.test.ts
├── utils/                       # Test utilities
│   └── test-helpers.ts
└── configs/                     # Test configurations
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
pnpm exec tsx tests/agents/weather-agent.test.ts
```

### Workflow Testing (requires server)
```bash
# Terminal 1: Start server
pnpm run dev

# Terminal 2: Run workflow tests
pnpm run test-workflows
pnpm run test-content

# Or run directly
pnpm exec tsx tests/workflows/customer-support-workflow.test.ts
```

### API Integration Testing
```bash
pnpm run test-api
```

## Test Categories

### Agent Tests (`/agents/`)
Individual agent testing focusing on:
- Agent response generation
- Tool integration within agents
- Error handling and edge cases
- Agent-specific functionality

### Workflow Tests (`/workflows/`)
End-to-end workflow testing including:
- Multi-step process orchestration
- Inter-agent communication
- Workflow state management
- HTTP API workflow execution

### Integration Tests (`/integration/`)
Comprehensive system testing:
- Full demo across all components
- API integration validation
- Cross-component interaction testing

## Test Configuration

### Scenarios (`configs/test-scenarios.ts`)
Predefined test scenarios for consistent testing:
- Customer support scenarios (billing, technical, account)
- Weather scenarios (multiple cities)
- Content creation scenarios (blog, social, newsletter)

### Test Utilities (`utils/test-helpers.ts`)
Shared utilities including:
- Server management functions
- HTTP workflow execution
- Test result formatting
- Section headers and console output

## Environment Setup

Before running tests, ensure you have:
1. Required environment variables (especially Groq API key)
2. Dependencies installed: `pnpm install`
3. TypeScript configured properly

### Environment Variables
Create a `.env` file with:
```bash
GROQ_API_KEY=your_groq_api_key_here
```

## Testing Patterns

### Direct Agent Testing
```typescript
const agent = mastra.getAgent('agentName');
const response = await agent.streamVNext([
    { role: 'user', content: 'test prompt' }
]);
```

### Workflow HTTP Testing
```typescript
const result = await executeWorkflowHttp('workflowId', inputData);
```

### Error Handling
All tests include proper error handling and informative messages for debugging.

## Notes

- **Individual Agent Tests**: Run directly without server
- **Workflow Tests**: Require Mastra dev server (`pnpm run dev`)
- **AI SDK Compatibility**: Uses `streamVNext()` for AI SDK v2 compatibility
- **Package Manager**: Supports both pnpm (recommended) and npm

## Troubleshooting

### Common Issues

1. **"V2 models not supported" error**: Ensure using `streamVNext()` instead of `stream()`
2. **Workflow 404/500 errors**: May require Mastra admin interface, check http://localhost:4000
3. **Agent not found**: Verify agent registration in `src/mastra/index.ts`
4. **Server timeout**: Increase timeout or check server startup logs

### Performance Tips

- Use pnpm for faster dependency management
- Run individual agent tests for quick feedback
- Use workflow tests for end-to-end validation