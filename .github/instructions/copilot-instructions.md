# Copilot Instructions for Mastra Multi-Agent Business Automation

## Project Overview
This is a Mastra framework application for business automation using AI-powered agents, tools, and orchestrated workflows. The architecture is modular, with clear separation between agents, tools, and workflows. All major logic lives in `src/mastra/`.

## Key Architectural Patterns
- **Agents**: Specialized AI components (e.g., weather, ticket analyzer, content creator) in `src/mastra/agents/`. Each agent uses tools and is registered in `src/mastra/index.ts`.
- **Tools**: Reusable functions (API calls, data processing) in `src/mastra/tools/`. Tools use Zod schemas for input/output and expose an `execute({ context })` method.
- **Workflows**: Multi-step business processes in `src/mastra/workflows/`. Workflows chain agent/tool steps and are registered in `src/mastra/index.ts`.
- **Main Instance**: `src/mastra/index.ts` wires together all agents, tools, and workflows.

## Developer Workflows
- **Start Dev Server**: `pnpm run dev` (or `npm run dev`) launches the Mastra server at `http://localhost:4111` for workflow testing and admin interface access.
- **Build/Production**: Use `pnpm run build` and `pnpm run start` for production deployment.
- **Testing**: Test agents and workflows through the Mastra admin interface at `http://localhost:4111` or by importing components directly.

## Project-Specific Conventions
- **Zod Schemas**: All agent/tool/workflow inputs/outputs use Zod for validation and typing.
- **Agent Registration**: New agents/tools/workflows must be imported and registered in `src/mastra/index.ts`.
- **Workflow Execution**: Workflows are executed via HTTP POST to `/api/workflows/{workflowId}/execute` through the Mastra admin interface at `http://localhost:4111`. Some versions may require `{ context }` instead of `{ inputData }` in the payload.
- **Environment Variables**: Place secrets (e.g., GROQ_API_KEY) in a `.env` file at project root.
- **Storage**: Uses SQLite (LibSQL) for agent memory and workflow state. Dev uses in-memory DB, prod uses persistent DB.

## Integration Points
- **AI Models**: Agents use Groq Llama-3.3-70b-versatile via the AI SDK.
- **External APIs**: Tools may call external APIs (e.g., Open-Meteo for weather).
- **Admin Interface**: Workflow execution and monitoring via web UI at `http://localhost:4111`.

## Example Patterns
- **Agent Example**: See `src/mastra/agents/weather-agent.ts` for agent structure and tool usage.
- **Tool Example**: See `src/mastra/tools/content-review-tool.ts` for Zod schema and `execute({ context })` pattern.
- **Workflow Example**: See `src/mastra/workflows/customer-support-workflow.ts` for multi-step orchestration.

## Troubleshooting
- **Workflows require server**: Direct workflow execution in Node.js is not supported; use the Mastra server.
- **API payloads**: If workflow execution fails, try sending `{ context: inputData }` instead of `{ inputData }`.

---
For more details, see `README.md` and `WORKFLOW_GUIDE.md`.
