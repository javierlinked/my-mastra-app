# Mastra App - AI Coding Instructions

**Author**: @javierlinked  
**Version**: 1.0.0  
**Framework**: Mastra v0.11.2 with AI SDK v2.0.18  
**Package Manager**: pnpm (recommended)  
**Last Updated**: September 9, 2025

## Project Architecture

This is a **Mastra framework application** for AI-powered business automation featuring weather assistance and customer support systems. The architecture demonstrates complex multi-agent workflows with specialized tools and orchestrated processes.

### Key Components Structure
- **Central Hub**: `src/mastra/index.ts` - Main Mastra instance configuration
- **Agents**: `src/mastra/agents/` - Specialized AI agents with domain expertise
  - `weather-agent.ts` - Weather information and activity planning
  - `ticket-analyzer-agent.ts` - Customer support ticket analysis
  - `knowledge-base-agent.ts` - Documentation search and solution finding
  - `email-agent.ts` - Customer communication management
- **Tools**: `src/mastra/tools/` - Reusable functions for agents and workflows
  - `weather-tool.ts` - Open-Meteo API integration
  - `ticket-analyzer-tool.ts` - Sentiment and urgency analysis
  - `knowledge-base-tool.ts` - Internal documentation search
  - `email-tool.ts` - Template-based email generation
- **Workflows**: `src/mastra/workflows/` - Multi-step orchestrated processes
  - `weather-workflow.ts` - Weather data + activity suggestions
  - `customer-support-workflow.ts` - End-to-end support automation

## Development Patterns

### Mastra Component Registration
All components must be registered in `src/mastra/index.ts`:
```typescript
export const mastra = new Mastra({
  workflows: { 
    weatherWorkflow,
    customerSupportWorkflow,
  },
  agents: { 
    weatherAgent,
    ticketAnalyzerAgent,
    knowledgeBaseAgent,
    emailAgent,
  },
  storage: new LibSQLStore({ url: ":memory:" }),
  logger: new PinoLogger({ name: 'Mastra', level: 'info' }),
});
```

### Agent Structure
- Use `@ai-sdk/groq` with `llama-3.3-70b-versatile` as the standard model (AI SDK v2.0.18)
- Include detailed instructions for agent behavior and response formatting
- Tools are passed via `tools: { toolName }` object
- Memory uses LibSQLStore pointing to `file:../mastra.db` (relative to `.mastra/output/`)
- Use `agent.streamVNext()` for streaming responses (AI SDK v2 compatibility)

### Tool Creation Pattern
Use `createTool()` with:
- Unique `id` (kebab-case)
- Descriptive `description` 
- Zod schemas for `inputSchema` and `outputSchema`
- `execute: async ({ context })` function that returns schema-compliant data

### Workflow Structure  
- Use `createStep()` for individual workflow steps
- Chain steps with `.then()` method
- Always call `workflow.commit()` at the end
- Steps can access the mastra instance via `{ inputData, mastra }` parameter
- Agent streaming responses: use `agent.streamVNext([{ role: 'user', content }])` and iterate `response.textStream` (AI SDK v2 compatibility)

## External Integrations

### Weather API Pattern
- **Geocoding**: `geocoding-api.open-meteo.com/v1/search` for location lookup
- **Weather Data**: `api.open-meteo.com/v1/forecast` for weather information  
- Always handle location not found errors
- Use weather code mappings for human-readable conditions

### Customer Support System Pattern
- **Ticket Analysis**: Sentiment, urgency, and categorization detection
- **Knowledge Base**: Simulated internal documentation search with relevance scoring
- **Email Templates**: Template-based communication (acknowledgment, solution, escalation, follow-up, closing)
- **Multi-step Processing**: Automated workflow from ticket intake to resolution/escalation

## Development Workflow

### Package Management (Recently Migrated)
- **Primary**: pnpm v10.15.0 (recommended for performance)
- **Alternative**: npm v11.6.0 (fallback option)
- **Migration Date**: September 2025 - moved from npm to pnpm
- **Benefits**: Faster installs, efficient storage, better security

### Commands
- `pnpm run dev` - Start Mastra development server (recommended)
- `pnpm run build` - Build the application (recommended)
- `pnpm run start` - Start production server (recommended)
- Alternative: Use `npm run dev/build/start` if pnpm not available
- `pnpm exec tsx demo.ts` - Run TypeScript demo directly

### Recent Package Upgrades (September 2025)
- **AI SDK**: Upgraded from v1.2.9 → v2.0.18 for compatibility
- **Breaking Change**: `agent.stream()` → `agent.streamVNext()` required
- **Dependencies**: All Mastra packages updated to latest versions
- **New Tool**: Added `tsx` for direct TypeScript execution

### Storage
- Development uses `:memory:` storage in main config
- Persistent data in agents uses `file:../mastra.db` 
- Database files created in `.mastra/` directory automatically

### TypeScript Configuration
- ES2022 modules with bundler resolution
- Strict mode enabled
- All source in `src/` directory
- Node.js >= 20.9.0 required

## Code Conventions

### File Naming
- Agents: `{purpose}-agent.ts`
- Tools: `{purpose}-tool.ts` 
- Workflows: `{purpose}-workflow.ts`

### Error Handling
- Throw descriptive Error objects for API failures
- Validate required data with early returns
- Use optional chaining for nested API responses

### Schema Design
- Use Zod for all input/output validation
- Include `.describe()` for better AI understanding
- Keep schemas focused and specific to each component's needs

## Troubleshooting & Common Issues

### AI SDK v2 Compatibility (Fixed September 2025)
- **Problem**: "V2 models not supported for stream" errors
- **Solution**: Use `agent.streamVNext()` instead of `agent.stream()`
- **Context**: AI SDK upgrade required method changes

### Workflow Execution Environment
- **Node.js Direct**: Use individual agents with `mastra.getAgent()`
- **Full Workflows**: Require Mastra development server (`pnpm run dev`)
- **Demo Testing**: Use `pnpm exec tsx demo.ts` for agent testing

### Package Manager Preferences
- **Performance**: pnpm recommended (13.5s install vs slower npm)
- **Compatibility**: Both pnpm and npm fully supported
- **CI/CD**: Use pnpm-lock.yaml for consistent builds

### Environment Variables
- **Required**: Add `dotenv` import for environment variable loading
- **Pattern**: `import 'dotenv/config'` at top of main files
- **Storage**: Use `:memory:` for dev, `file:../mastra.db` for persistence
