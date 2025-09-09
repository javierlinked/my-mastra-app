import { createStep, createWorkflow } from '@mastra/core/workflows';
import { z } from 'zod';

// Input schema for the entire workflow
const supportWorkflowInputSchema = z.object({
    ticketId: z.string().describe('Unique ticket identifier'),
    customerEmail: z.string().email().describe('Customer email address'),
    customerName: z.string().optional().describe('Customer name'),
    ticketContent: z.string().describe('The customer support request content'),
    customerHistory: z.string().optional().describe('Previous interaction history'),
});

// Step 1: Analyze the incoming ticket
const analyzeTicketStep = createStep({
    id: 'analyze-ticket',
    description: 'Analyzes the customer support ticket for sentiment, urgency, and categorization',
    inputSchema: supportWorkflowInputSchema,
    outputSchema: z.object({
        ticketId: z.string(),
        customerEmail: z.string(),
        customerName: z.string().optional(),
        ticketContent: z.string(),
        analysis: z.object({
            sentiment: z.enum(['positive', 'negative', 'neutral']),
            urgency: z.enum(['low', 'medium', 'high', 'critical']),
            category: z.string(),
            keywords: z.array(z.string()),
            estimatedResolutionTime: z.number(),
            summary: z.string(),
            suggestedActions: z.array(z.string()),
        }),
    }),
    execute: async ({ inputData, mastra }) => {
        if (!inputData) {
            throw new Error('Input data not found');
        }

        const ticketAnalyzerAgent = mastra?.getAgent('ticketAnalyzerAgent');
        if (!ticketAnalyzerAgent) {
            throw new Error('Ticket Analyzer Agent not found');
        }

        const prompt = `Please analyze this customer support ticket:
    
Ticket ID: ${inputData.ticketId}
Customer: ${inputData.customerEmail}
Content: ${inputData.ticketContent}
${inputData.customerHistory ? `History: ${inputData.customerHistory}` : ''}

Please provide a detailed analysis including sentiment, urgency, category, and recommended actions.`;

        const response = await ticketAnalyzerAgent.streamVNext([
            { role: 'user', content: prompt }
        ]);

        let analysisResponse = '';
        for await (const chunk of response.textStream) {
            analysisResponse += chunk;
        }

        // Extract the analysis results (in a real implementation, this would be more sophisticated)
        // For now, we'll simulate the analysis based on the ticket content
        const analysis = {
            sentiment: inputData.ticketContent.toLowerCase().includes('angry') || inputData.ticketContent.toLowerCase().includes('frustrated') ? 'negative' as const : 'neutral' as const,
            urgency: inputData.ticketContent.toLowerCase().includes('urgent') || inputData.ticketContent.toLowerCase().includes('critical') ? 'high' as const : 'medium' as const,
            category: inputData.ticketContent.toLowerCase().includes('billing') ? 'Billing' :
                inputData.ticketContent.toLowerCase().includes('technical') ? 'Technical Support' : 'General Inquiry',
            keywords: inputData.ticketContent.split(' ').slice(0, 5),
            estimatedResolutionTime: 2,
            summary: `Customer support request regarding ${inputData.ticketContent.substring(0, 50)}...`,
            suggestedActions: ['Send acknowledgment email', 'Search knowledge base for solutions'],
        };

        return {
            ticketId: inputData.ticketId,
            customerEmail: inputData.customerEmail,
            customerName: inputData.customerName,
            ticketContent: inputData.ticketContent,
            analysis,
        };
    },
});

// Step 2: Send acknowledgment email
const sendAcknowledgmentStep = createStep({
    id: 'send-acknowledgment',
    description: 'Sends an acknowledgment email to the customer',
    inputSchema: z.object({
        ticketId: z.string(),
        customerEmail: z.string(),
        customerName: z.string().optional(),
        ticketContent: z.string(),
        analysis: z.object({
            sentiment: z.enum(['positive', 'negative', 'neutral']),
            urgency: z.enum(['low', 'medium', 'high', 'critical']),
            category: z.string(),
            keywords: z.array(z.string()),
            estimatedResolutionTime: z.number(),
            summary: z.string(),
            suggestedActions: z.array(z.string()),
        }),
    }),
    outputSchema: z.object({
        ticketId: z.string(),
        customerEmail: z.string(),
        customerName: z.string().optional(),
        ticketContent: z.string(),
        analysis: z.object({
            sentiment: z.enum(['positive', 'negative', 'neutral']),
            urgency: z.enum(['low', 'medium', 'high', 'critical']),
            category: z.string(),
            keywords: z.array(z.string()),
            estimatedResolutionTime: z.number(),
            summary: z.string(),
            suggestedActions: z.array(z.string()),
        }),
        acknowledgmentEmail: z.object({
            emailId: z.string(),
            subject: z.string(),
            status: z.enum(['sent', 'queued', 'failed']),
            sentAt: z.string(),
        }),
    }),
    execute: async ({ inputData, mastra }) => {
        if (!inputData) {
            throw new Error('Input data not found');
        }

        const emailAgent = mastra?.getAgent('emailAgent');
        if (!emailAgent) {
            throw new Error('Email Agent not found');
        }

        const prompt = `Send an acknowledgment email for this support ticket:
    
Ticket ID: ${inputData.ticketId}
Customer: ${inputData.customerEmail}
Customer Name: ${inputData.customerName || 'N/A'}
Issue Summary: ${inputData.analysis.summary}
Urgency: ${inputData.analysis.urgency}

Please send an appropriate acknowledgment email using the email tool.`;

        const response = await emailAgent.streamVNext([
            { role: 'user', content: prompt }
        ]);

        let emailResponse = '';
        for await (const chunk of response.textStream) {
            emailResponse += chunk;
        }

        // Simulate email sending
        const acknowledgmentEmail = {
            emailId: `email-ack-${inputData.ticketId}`,
            subject: `Ticket Received - #${inputData.ticketId}`,
            status: 'sent' as const,
            sentAt: new Date().toISOString(),
        };

        return {
            ...inputData,
            acknowledgmentEmail,
        };
    },
});

// Step 3: Search knowledge base for solutions
const searchSolutionsStep = createStep({
    id: 'search-solutions',
    description: 'Searches the knowledge base for relevant solutions',
    inputSchema: z.object({
        ticketId: z.string(),
        customerEmail: z.string(),
        customerName: z.string().optional(),
        ticketContent: z.string(),
        analysis: z.object({
            sentiment: z.enum(['positive', 'negative', 'neutral']),
            urgency: z.enum(['low', 'medium', 'high', 'critical']),
            category: z.string(),
            keywords: z.array(z.string()),
            estimatedResolutionTime: z.number(),
            summary: z.string(),
            suggestedActions: z.array(z.string()),
        }),
        acknowledgmentEmail: z.object({
            emailId: z.string(),
            subject: z.string(),
            status: z.enum(['sent', 'queued', 'failed']),
            sentAt: z.string(),
        }),
    }),
    outputSchema: z.object({
        ticketId: z.string(),
        customerEmail: z.string(),
        customerName: z.string().optional(),
        ticketContent: z.string(),
        analysis: z.object({
            sentiment: z.enum(['positive', 'negative', 'neutral']),
            urgency: z.enum(['low', 'medium', 'high', 'critical']),
            category: z.string(),
            keywords: z.array(z.string()),
            estimatedResolutionTime: z.number(),
            summary: z.string(),
            suggestedActions: z.array(z.string()),
        }),
        acknowledgmentEmail: z.object({
            emailId: z.string(),
            subject: z.string(),
            status: z.enum(['sent', 'queued', 'failed']),
            sentAt: z.string(),
        }),
        knowledgeBaseResults: z.object({
            foundSolution: z.boolean(),
            results: z.array(z.object({
                id: z.string(),
                title: z.string(),
                content: z.string(),
                relevanceScore: z.number(),
            })),
            recommendation: z.string(),
        }),
    }),
    execute: async ({ inputData, mastra }) => {
        if (!inputData) {
            throw new Error('Input data not found');
        }

        const knowledgeBaseAgent = mastra?.getAgent('knowledgeBaseAgent');
        if (!knowledgeBaseAgent) {
            throw new Error('Knowledge Base Agent not found');
        }

        const searchQuery = `${inputData.analysis.category} ${inputData.analysis.keywords.join(' ')} ${inputData.ticketContent.substring(0, 100)}`;

        const prompt = `Please search the knowledge base for solutions to this customer issue:
    
Category: ${inputData.analysis.category}
Issue: ${inputData.ticketContent}
Keywords: ${inputData.analysis.keywords.join(', ')}

Search for relevant articles and provide a solution recommendation.`;

        const response = await knowledgeBaseAgent.streamVNext([
            { role: 'user', content: prompt }
        ]);

        let kbResponse = '';
        for await (const chunk of response.textStream) {
            kbResponse += chunk;
        }

        // Simulate knowledge base search results
        const knowledgeBaseResults = {
            foundSolution: true,
            results: [
                {
                    id: 'kb-001',
                    title: 'Common Solutions for ' + inputData.analysis.category,
                    content: 'Step-by-step solution...',
                    relevanceScore: 0.85,
                }
            ],
            recommendation: kbResponse || 'Based on the analysis, here are the recommended solutions...',
        };

        return {
            ...inputData,
            knowledgeBaseResults,
        };
    },
});

// Step 4: Send solution or escalate
const provideSolutionStep = createStep({
    id: 'provide-solution',
    description: 'Sends a solution email to the customer or escalates if needed',
    inputSchema: z.object({
        ticketId: z.string(),
        customerEmail: z.string(),
        customerName: z.string().optional(),
        ticketContent: z.string(),
        analysis: z.object({
            sentiment: z.enum(['positive', 'negative', 'neutral']),
            urgency: z.enum(['low', 'medium', 'high', 'critical']),
            category: z.string(),
            keywords: z.array(z.string()),
            estimatedResolutionTime: z.number(),
            summary: z.string(),
            suggestedActions: z.array(z.string()),
        }),
        acknowledgmentEmail: z.object({
            emailId: z.string(),
            subject: z.string(),
            status: z.enum(['sent', 'queued', 'failed']),
            sentAt: z.string(),
        }),
        knowledgeBaseResults: z.object({
            foundSolution: z.boolean(),
            results: z.array(z.object({
                id: z.string(),
                title: z.string(),
                content: z.string(),
                relevanceScore: z.number(),
            })),
            recommendation: z.string(),
        }),
    }),
    outputSchema: z.object({
        ticketId: z.string(),
        resolution: z.object({
            type: z.enum(['solved', 'escalated']),
            solutionEmail: z.object({
                emailId: z.string(),
                subject: z.string(),
                status: z.enum(['sent', 'queued', 'failed']),
                sentAt: z.string(),
            }).optional(),
            escalationReason: z.string().optional(),
        }),
        workflowComplete: z.boolean(),
    }),
    execute: async ({ inputData, mastra }) => {
        if (!inputData) {
            throw new Error('Input data not found');
        }

        const emailAgent = mastra?.getAgent('emailAgent');
        if (!emailAgent) {
            throw new Error('Email Agent not found');
        }

        // Decide whether to provide solution or escalate
        const shouldEscalate =
            inputData.analysis.urgency === 'critical' ||
            !inputData.knowledgeBaseResults.foundSolution ||
            inputData.knowledgeBaseResults.results.length === 0 ||
            inputData.knowledgeBaseResults.results[0]?.relevanceScore < 0.7;

        if (shouldEscalate) {
            const escalationPrompt = `Send an escalation email for this ticket:
      
Ticket ID: ${inputData.ticketId}
Customer: ${inputData.customerEmail}
Issue: ${inputData.analysis.summary}
Urgency: ${inputData.analysis.urgency}
Reason: ${!inputData.knowledgeBaseResults.foundSolution ? 'No solution found' : 'Requires specialist attention'}`;

            const response = await emailAgent.streamVNext([
                { role: 'user', content: escalationPrompt }
            ]);

            let escalationResponse = '';
            for await (const chunk of response.textStream) {
                escalationResponse += chunk;
            }

            return {
                ticketId: inputData.ticketId,
                resolution: {
                    type: 'escalated' as const,
                    escalationReason: 'Requires specialist attention or no suitable solution found',
                },
                workflowComplete: false,
            };
        } else {
            // Send solution
            const solutionPrompt = `Send a solution email for this ticket:
      
Ticket ID: ${inputData.ticketId}
Customer: ${inputData.customerEmail}
Customer Name: ${inputData.customerName || 'N/A'}
Issue: ${inputData.analysis.summary}
Solution: ${inputData.knowledgeBaseResults.recommendation}

Please send a solution email with the recommended fix.`;

            const response = await emailAgent.streamVNext([
                { role: 'user', content: solutionPrompt }
            ]);

            let solutionResponse = '';
            for await (const chunk of response.textStream) {
                solutionResponse += chunk;
            }

            const solutionEmail = {
                emailId: `email-sol-${inputData.ticketId}`,
                subject: `Solution Provided - Ticket #${inputData.ticketId}`,
                status: 'sent' as const,
                sentAt: new Date().toISOString(),
            };

            return {
                ticketId: inputData.ticketId,
                resolution: {
                    type: 'solved' as const,
                    solutionEmail,
                },
                workflowComplete: true,
            };
        }
    },
});

// Create the main workflow
const customerSupportWorkflow = createWorkflow({
    id: 'customer-support-workflow',
    inputSchema: supportWorkflowInputSchema,
    outputSchema: z.object({
        ticketId: z.string(),
        resolution: z.object({
            type: z.enum(['solved', 'escalated']),
            solutionEmail: z.object({
                emailId: z.string(),
                subject: z.string(),
                status: z.enum(['sent', 'queued', 'failed']),
                sentAt: z.string(),
            }).optional(),
            escalationReason: z.string().optional(),
        }),
        workflowComplete: z.boolean(),
    }),
})
    .then(analyzeTicketStep)
    .then(sendAcknowledgmentStep)
    .then(searchSolutionsStep)
    .then(provideSolutionStep);

customerSupportWorkflow.commit();

export { customerSupportWorkflow };
