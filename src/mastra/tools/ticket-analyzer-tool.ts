import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

interface TicketAnalysis {
    sentiment: 'positive' | 'negative' | 'neutral';
    urgency: 'low' | 'medium' | 'high' | 'critical';
    category: string;
    keywords: string[];
    estimatedResolutionTime: number; // in hours
}

export const ticketAnalyzerTool = createTool({
    id: 'analyze-ticket',
    description: 'Analyzes customer support tickets for sentiment, urgency, and categorization',
    inputSchema: z.object({
        ticketContent: z.string().describe('The content of the customer support ticket'),
        customerHistory: z.string().optional().describe('Previous interaction history with the customer'),
    }),
    outputSchema: z.object({
        sentiment: z.enum(['positive', 'negative', 'neutral']),
        urgency: z.enum(['low', 'medium', 'high', 'critical']),
        category: z.string(),
        keywords: z.array(z.string()),
        estimatedResolutionTime: z.number(),
        summary: z.string(),
        suggestedActions: z.array(z.string()),
    }),
    execute: async ({ context }) => {
        return await analyzeTicket(context.ticketContent, context.customerHistory);
    },
});

const analyzeTicket = async (ticketContent: string, customerHistory?: string): Promise<{
    sentiment: 'positive' | 'negative' | 'neutral';
    urgency: 'low' | 'medium' | 'high' | 'critical';
    category: string;
    keywords: string[];
    estimatedResolutionTime: number;
    summary: string;
    suggestedActions: string[];
}> => {
    // Simulate AI analysis (in real implementation, this would call an AI service)
    const content = ticketContent.toLowerCase();

    // Sentiment analysis
    const negativeWords = ['angry', 'frustrated', 'terrible', 'awful', 'hate', 'worst', 'broken', 'useless'];
    const positiveWords = ['great', 'excellent', 'love', 'amazing', 'perfect', 'wonderful'];

    let sentiment: 'positive' | 'negative' | 'neutral' = 'neutral';
    const negativeCount = negativeWords.filter(word => content.includes(word)).length;
    const positiveCount = positiveWords.filter(word => content.includes(word)).length;

    if (negativeCount > positiveCount) sentiment = 'negative';
    else if (positiveCount > negativeCount) sentiment = 'positive';

    // Urgency analysis
    const urgentWords = ['urgent', 'asap', 'immediately', 'emergency', 'critical', 'down', 'not working'];
    const urgencyScore = urgentWords.filter(word => content.includes(word)).length;

    let urgency: 'low' | 'medium' | 'high' | 'critical';
    if (urgencyScore >= 3) urgency = 'critical';
    else if (urgencyScore >= 2) urgency = 'high';
    else if (urgencyScore >= 1) urgency = 'medium';
    else urgency = 'low';

    // Category detection
    let category = 'General Inquiry';
    if (content.includes('billing') || content.includes('payment') || content.includes('invoice')) {
        category = 'Billing';
    } else if (content.includes('technical') || content.includes('bug') || content.includes('error')) {
        category = 'Technical Support';
    } else if (content.includes('account') || content.includes('login') || content.includes('password')) {
        category = 'Account Management';
    } else if (content.includes('refund') || content.includes('cancel') || content.includes('return')) {
        category = 'Refunds & Cancellations';
    }

    // Extract keywords
    const keywords = content
        .split(/\s+/)
        .filter(word => word.length > 3)
        .filter(word => !['this', 'that', 'with', 'have', 'been', 'they', 'their', 'there'].includes(word))
        .slice(0, 5);

    // Estimate resolution time based on category and urgency
    const baseTime = category === 'Technical Support' ? 4 : category === 'Billing' ? 2 : 1;
    const urgencyMultiplier = urgency === 'critical' ? 0.5 : urgency === 'high' ? 0.75 : urgency === 'medium' ? 1 : 1.5;
    const estimatedResolutionTime = Math.round(baseTime * urgencyMultiplier);

    // Generate summary
    const summary = `${sentiment.charAt(0).toUpperCase() + sentiment.slice(1)} ${category.toLowerCase()} ticket with ${urgency} urgency`;

    // Suggested actions based on analysis
    const suggestedActions: string[] = [];
    if (urgency === 'critical') {
        suggestedActions.push('Escalate to senior support immediately');
        suggestedActions.push('Send acknowledgment within 15 minutes');
    }
    if (sentiment === 'negative') {
        suggestedActions.push('Use empathetic language in response');
        suggestedActions.push('Consider offering compensation if appropriate');
    }
    if (category === 'Technical Support') {
        suggestedActions.push('Request system logs or screenshots');
        suggestedActions.push('Check known issues database');
    }
    if (customerHistory) {
        suggestedActions.push('Reference previous interactions in response');
    }

    return {
        sentiment,
        urgency,
        category,
        keywords,
        estimatedResolutionTime,
        summary,
        suggestedActions,
    };
};
