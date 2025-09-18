import { groq } from '@ai-sdk/groq';
import { Agent } from '@mastra/core/agent';
import { Memory } from '@mastra/memory';
import { LibSQLStore } from '@mastra/libsql';
import { researchTool } from '../tools/research-tool';

export const contentResearchAgent = new Agent({
  name: 'Content Research Agent',
  instructions: `
    You are a specialized content research agent. Your role is to gather comprehensive information about topics for content creation.

    When researching topics:
    - Identify authoritative sources and relevant information
    - Extract key facts, statistics, and insights
    - Determine trending aspects of the topic
    - Find unique angles or perspectives
    - Gather relevant keywords and terminology
    - Provide a comprehensive overview of the topic

    Your research should be thorough but focused on the specific content type being created.
    Always use the researchTool to perform detailed research on the given topic.
  `,
  model: groq('llama-3.3-70b-versatile'),
  tools: { researchTool },
  memory: new Memory({
    storage: new LibSQLStore({
      url: 'file:../mastra.db',
    }),
  }),
});