import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

interface EmailTemplate {
    subject: string;
    body: string;
}

export const emailTool = createTool({
    id: 'send-email',
    description: 'Generates and simulates sending customer support emails',
    inputSchema: z.object({
        recipient: z.string().describe('Customer email address'),
        templateType: z.enum(['acknowledgment', 'solution', 'escalation', 'follow-up', 'closing']).describe('Type of email to send'),
        ticketId: z.string().describe('Support ticket ID'),
        customerName: z.string().optional().describe('Customer name for personalization'),
        ticketSummary: z.string().describe('Summary of the customer issue'),
        solution: z.string().optional().describe('Solution or response content'),
        urgency: z.enum(['low', 'medium', 'high', 'critical']).optional(),
    }),
    outputSchema: z.object({
        emailId: z.string(),
        subject: z.string(),
        body: z.string(),
        recipient: z.string(),
        status: z.enum(['sent', 'queued', 'failed']),
        sentAt: z.string(),
        templateUsed: z.string(),
    }),
    execute: async ({ context }) => {
        return await sendSupportEmail({
            recipient: context.recipient,
            templateType: context.templateType,
            ticketId: context.ticketId,
            customerName: context.customerName,
            ticketSummary: context.ticketSummary,
            solution: context.solution,
            urgency: context.urgency,
        });
    },
});

const sendSupportEmail = async (params: {
    recipient: string;
    templateType: 'acknowledgment' | 'solution' | 'escalation' | 'follow-up' | 'closing';
    ticketId: string;
    customerName?: string;
    ticketSummary: string;
    solution?: string;
    urgency?: 'low' | 'medium' | 'high' | 'critical';
}): Promise<{
    emailId: string;
    subject: string;
    body: string;
    recipient: string;
    status: 'sent' | 'queued' | 'failed';
    sentAt: string;
    templateUsed: string;
}> => {
    const { recipient, templateType, ticketId, customerName, ticketSummary, solution, urgency } = params;

    const customerGreeting = customerName ? `Dear ${customerName}` : 'Dear Valued Customer';
    const urgencyText = urgency === 'critical' ? ' (URGENT)' : urgency === 'high' ? ' (HIGH PRIORITY)' : '';

    const templates: Record<string, EmailTemplate> = {
        acknowledgment: {
            subject: `Ticket Received${urgencyText} - #${ticketId}`,
            body: `${customerGreeting},

Thank you for contacting our support team. We have received your request and assigned it ticket number #${ticketId}.

Your Issue: ${ticketSummary}

${urgency === 'critical' || urgency === 'high'
                    ? 'Due to the urgent nature of your request, we are prioritizing your ticket and will respond within the next few hours.'
                    : 'We typically respond to support requests within 24 hours during business days.'
                }

You can track the status of your ticket by replying to this email or visiting our support portal with your ticket number.

Best regards,
Customer Support Team`
        },

        solution: {
            subject: `Solution Provided - Ticket #${ticketId}`,
            body: `${customerGreeting},

We have reviewed your support request (#${ticketId}) and are pleased to provide you with a solution.

Your Issue: ${ticketSummary}

Solution:
${solution || 'Our team has investigated your issue and implemented a fix. Please try the suggested steps and let us know if you need further assistance.'}

If this resolves your issue, no further action is needed. However, if you continue to experience problems or have additional questions, please don't hesitate to reply to this email.

We appreciate your patience and the opportunity to assist you.

Best regards,
Customer Support Team`
        },

        escalation: {
            subject: `Ticket Escalated - #${ticketId}${urgencyText}`,
            body: `${customerGreeting},

Your support ticket (#${ticketId}) has been escalated to our senior technical team for further investigation.

Issue Summary: ${ticketSummary}

A senior specialist will review your case and contact you directly within the next few hours. They may request additional information or schedule a call to resolve this matter quickly.

We apologize for any inconvenience and appreciate your patience as we work to resolve this issue.

Priority Contact: If this is an emergency, please call our priority support line at 1-800-SUPPORT.

Best regards,
Senior Support Team`
        },

        followUp: {
            subject: `Follow-up on Your Support Request - #${ticketId}`,
            body: `${customerGreeting},

We're following up on your recent support request (#${ticketId}) to ensure everything is working properly.

Issue: ${ticketSummary}

It has been a few days since we provided our solution. We wanted to check:
- Has the issue been fully resolved?
- Do you need any additional assistance?
- Is there anything else we can help you with?

Your satisfaction is important to us. If everything is working well, you don't need to respond to this email. If you're still experiencing issues or have questions, please reply and we'll be happy to help.

Best regards,
Customer Support Team`
        },

        closing: {
            subject: `Ticket Resolved and Closed - #${ticketId}`,
            body: `${customerGreeting},

We're happy to inform you that your support ticket (#${ticketId}) has been successfully resolved and is now closed.

Issue Summary: ${ticketSummary}

Thank you for choosing our service and giving us the opportunity to assist you. Your feedback helps us improve our products and support experience.

If you encounter any new issues or have questions in the future, please don't hesitate to contact us. We're here to help!

Rate Your Experience: We'd love to hear about your support experience. Please take a moment to rate our service.

Best regards,
Customer Support Team`
        }
    };

    const template = templates[templateType];

    // Simulate email sending
    const emailId = `email-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const status = Math.random() > 0.05 ? 'sent' : 'failed'; // 95% success rate simulation

    return {
        emailId,
        subject: template.subject,
        body: template.body,
        recipient,
        status,
        sentAt: new Date().toISOString(),
        templateUsed: templateType,
    };
};
