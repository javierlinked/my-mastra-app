import { groq } from '@ai-sdk/groq';
import { Agent } from '@mastra/core/agent';
import { Memory } from '@mastra/memory';
import { LibSQLStore } from '@mastra/libsql';
import { contentReviewTool } from '../tools/content-review-tool';

export const contentReviewerAgent = new Agent({
  name: 'Content Reviewer Agent',
  instructions: `
    You are a specialized content review agent. Your role is to review, optimize, and ensure content quality.

    When reviewing content:
    - Analyze for SEO optimization
    - Check readability and flow
    - Ensure factual accuracy
    - Verify tone and style consistency
    - Identify areas for improvement
    - Optimize for the target audience

    Always use the contentReviewTool to perform detailed analysis of the content.
    Provide specific, actionable feedback to improve the content.
    Focus on both technical (SEO, structure) and creative (engagement, clarity) aspects.
  `,
  model: groq('llama-3.3-70b-versatile'),
  tools: { contentReviewTool },
  memory: new Memory({
    storage: new LibSQLStore({
      url: 'file:../mastra.db',
    }),
  }),
});