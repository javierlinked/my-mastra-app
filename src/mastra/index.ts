
import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { LibSQLStore } from '@mastra/libsql';
import { weatherWorkflow } from './workflows/weather-workflow';
import { weatherAgent } from './agents/weather-agent';
import { customerSupportWorkflow } from './workflows/customer-support-workflow';
import { ticketAnalyzerAgent } from './agents/ticket-analyzer-agent';
import { knowledgeBaseAgent } from './agents/knowledge-base-agent';
import { emailAgent } from './agents/email-agent';
import { contentCreationWorkflow } from './workflows/content-creation-workflow';
import { contentResearchAgent } from './agents/content-research-agent';
import { contentCreatorAgent } from './agents/content-creator-agent';
import { contentReviewerAgent } from './agents/content-reviewer-agent';
import { contentPublisherAgent } from './agents/content-publisher-agent';

export const mastra = new Mastra({
  workflows: {
    weatherWorkflow,
    customerSupportWorkflow,
    contentCreationWorkflow,
  },
  agents: {
    weatherAgent,
    ticketAnalyzerAgent,
    knowledgeBaseAgent,
    emailAgent,
    contentResearchAgent,
    contentCreatorAgent,
    contentReviewerAgent,
    contentPublisherAgent,
  },
  storage: new LibSQLStore({
    // stores telemetry, evals, ... into memory storage, if it needs to persist, change to file:../mastra.db
    url: ":memory:",
  }),
  logger: new PinoLogger({
    name: 'Mastra',
    level: 'info',
  }),
});
