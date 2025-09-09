import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

interface KnowledgeBaseEntry {
    id: string;
    title: string;
    content: string;
    category: string;
    tags: string[];
    lastUpdated: string;
}

// Simulated knowledge base data
const knowledgeBase: KnowledgeBaseEntry[] = [
    {
        id: 'kb-001',
        title: 'How to Reset Your Password',
        content: 'To reset your password: 1. Go to the login page 2. Click "Forgot Password" 3. Enter your email 4. Check your email for reset instructions 5. Follow the link to create a new password',
        category: 'Account Management',
        tags: ['password', 'login', 'reset', 'account'],
        lastUpdated: '2024-08-15'
    },
    {
        id: 'kb-002',
        title: 'Billing Cycle and Payment Methods',
        content: 'Your billing cycle starts on the day you subscribe. We accept credit cards, PayPal, and bank transfers. Invoices are sent 3 days before the due date. For billing disputes, contact our billing team with your invoice number.',
        category: 'Billing',
        tags: ['billing', 'payment', 'invoice', 'subscription'],
        lastUpdated: '2024-08-20'
    },
    {
        id: 'kb-003',
        title: 'Common API Error Codes',
        content: 'Error 401: Unauthorized - Check your API key. Error 429: Rate limit exceeded - Reduce request frequency. Error 500: Server error - Try again later or contact support. Error 404: Endpoint not found - Verify URL.',
        category: 'Technical Support',
        tags: ['api', 'error', 'troubleshooting', 'technical'],
        lastUpdated: '2024-08-25'
    },
    {
        id: 'kb-004',
        title: 'Refund Policy and Process',
        content: 'Refunds are available within 30 days of purchase. Digital products are refundable within 7 days. To request a refund: 1. Login to your account 2. Go to billing history 3. Select the transaction 4. Click "Request Refund" 5. Provide reason',
        category: 'Refunds & Cancellations',
        tags: ['refund', 'cancel', 'return', 'policy'],
        lastUpdated: '2024-08-18'
    },
    {
        id: 'kb-005',
        title: 'System Maintenance Windows',
        content: 'Scheduled maintenance occurs every Sunday 2-4 AM UTC. Emergency maintenance may occur without notice. During maintenance, some features may be unavailable. Check our status page for real-time updates.',
        category: 'Technical Support',
        tags: ['maintenance', 'downtime', 'schedule', 'system'],
        lastUpdated: '2024-08-22'
    }
];

export const knowledgeBaseTool = createTool({
    id: 'search-knowledge-base',
    description: 'Searches the knowledge base for relevant articles and solutions',
    inputSchema: z.object({
        query: z.string().describe('Search query or keywords'),
        category: z.string().optional().describe('Specific category to search within'),
        limit: z.number().optional().describe('Maximum number of results to return').default(3),
    }),
    outputSchema: z.object({
        results: z.array(z.object({
            id: z.string(),
            title: z.string(),
            content: z.string(),
            category: z.string(),
            tags: z.array(z.string()),
            relevanceScore: z.number(),
            lastUpdated: z.string(),
        })),
        totalResults: z.number(),
        searchQuery: z.string(),
    }),
    execute: async ({ context }) => {
        return await searchKnowledgeBase(context.query, context.category, context.limit || 3);
    },
});

const searchKnowledgeBase = async (
    query: string,
    category?: string,
    limit: number = 3
): Promise<{
    results: Array<{
        id: string;
        title: string;
        content: string;
        category: string;
        tags: string[];
        relevanceScore: number;
        lastUpdated: string;
    }>;
    totalResults: number;
    searchQuery: string;
}> => {
    const searchTerms = query.toLowerCase().split(/\s+/);

    // Filter by category if specified
    let filteredEntries = category
        ? knowledgeBase.filter(entry => entry.category.toLowerCase() === category.toLowerCase())
        : knowledgeBase;

    // Calculate relevance scores
    const scoredResults = filteredEntries.map(entry => {
        let score = 0;
        const searchableText = `${entry.title} ${entry.content} ${entry.tags.join(' ')}`.toLowerCase();

        // Score based on search term matches
        searchTerms.forEach(term => {
            // Title matches are worth more
            if (entry.title.toLowerCase().includes(term)) {
                score += 10;
            }
            // Tag matches are also valuable
            if (entry.tags.some(tag => tag.toLowerCase().includes(term))) {
                score += 8;
            }
            // Content matches
            if (entry.content.toLowerCase().includes(term)) {
                score += 3;
            }
        });

        // Boost score for exact phrase matches
        if (searchableText.includes(query.toLowerCase())) {
            score += 15;
        }

        // Boost recent articles slightly
        const daysSinceUpdate = Math.floor((Date.now() - Date.parse(entry.lastUpdated + 'T00:00:00Z')) / (1000 * 60 * 60 * 24));
        if (daysSinceUpdate < 30) {
            score += 2;
        }

        return {
            ...entry,
            relevanceScore: score,
        };
    });

    // Filter out results with no relevance and sort by score
    const relevantResults = scoredResults
        .filter(result => result.relevanceScore > 0)
        .sort((a, b) => b.relevanceScore - a.relevanceScore)
        .slice(0, limit);

    return {
        results: relevantResults,
        totalResults: relevantResults.length,
        searchQuery: query,
    };
};
