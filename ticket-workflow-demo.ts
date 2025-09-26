#!/usr/bin/env tsx

/**
 * Customer Support Workflow Demo
 * 
 * This script demonsasync function runWorkflow(ticket: SupportTicket): Promise<WorkflowResponse> {ll the customer support workflow
 * via HTTP POST to a running Mastra instance.
 * 
 * Prerequisites:
 * 1. Start the Mastra server: pnpm run dev
 * 2. Run this demo: pnpm run demo
 */

import fetch from 'node-fetch';

const MASTRA_BASE_URL = 'http://localhost:4111';

interface SupportTicket {
    ticketId: string;
    customerEmail: string;
    customerName: string;
    ticketContent: string;
    customerHistory: string;
}

interface WorkflowResponse {
    success: boolean;
    data?: any;
    error?: string;
}

// Sample test tickets for different scenarios
const testTickets: SupportTicket[] = [
    {
        ticketId: 'TICKET-BILLING-001',
        customerEmail: 'frustrated@customer.com',
        customerName: 'Frustrated Customer',
        ticketContent: 'I was charged twice for my subscription! This is urgent, I need immediate refund!',
        customerHistory: 'Premium customer, 2 years subscription'
    },
    {
        ticketId: 'TICKET-TECH-001',
        customerEmail: 'developer@company.com',
        customerName: 'Tech Developer',
        ticketContent: 'Critical API failure in production. Error 500 on all endpoints. System completely down!',
        customerHistory: 'Enterprise client, mission-critical usage'
    },
    {
        ticketId: 'TICKET-ACCOUNT-001',
        customerEmail: 'newbie@example.com',
        customerName: 'New User',
        ticketContent: 'Hi! I forgot my password and cannot log in. Can you help me reset it?',
        customerHistory: 'New customer, registered yesterday'
    }
];

async function checkMastraServer(): Promise<boolean> {
    try {
        console.log('🔍 Checking if Mastra server is running...');
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);

        const response = await fetch(`${MASTRA_BASE_URL}/api`, {
            method: 'GET',
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (response.ok) {
            console.log('✅ Mastra server is running');
            return true;
        } else {
            console.log('❌ Mastra server responded with error:', response.status);
            return false;
        }
    } catch (error) {
        console.log('❌ Cannot connect to Mastra server');
        console.log('💡 Make sure to run: pnpm run dev');
        return false;
    }
}

async function checkAvailableWorkflows(): Promise<void> {
    try {
        console.log('� Checking available workflows and endpoints...');

        // Get workflows list
        const workflowsResponse = await fetch(`${MASTRA_BASE_URL}/api/workflows`);
        if (workflowsResponse.ok) {
            const workflows = await workflowsResponse.json();
            console.log('📋 Available workflows:', JSON.stringify(workflows, null, 2));
        }

        console.log('\n' + '─'.repeat(60));
    } catch (error) {
        console.log('⚠️  Could not fetch workflow information:', error);
    }
} async function runWorkflow(ticket: SupportTicket): Promise<WorkflowResponse> {
    try {
        console.log(`\n🎫 Processing ticket: ${ticket.ticketId}`);
        console.log(`👤 Customer: ${ticket.customerName}`);
        console.log(`📧 Email: ${ticket.customerEmail}`);
        console.log(`💬 Issue: ${ticket.ticketContent}`);
        console.log('─'.repeat(60));

        // Start the workflow asynchronously
        const response = await fetch(`${MASTRA_BASE_URL}/api/workflows/customerSupportWorkflow/start-async`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ inputData: ticket }),
        });

        if (!response.ok) {
            let errorDetails = '';
            try {
                const errorBody = await response.text();
                errorDetails = errorBody ? ` - ${errorBody}` : '';
            } catch (e) {
                // Ignore if we can't read the error body
            }
            throw new Error(`HTTP ${response.status}: ${response.statusText}${errorDetails}`);
        }

        const result = await response.json();
        return { success: true, data: result };

    } catch (error) {
        console.error('❌ Workflow execution failed:', error);
        return {
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error'
        };
    }
}

function displayResults(ticket: SupportTicket, response: WorkflowResponse) {
    if (!response.success) {
        console.log(`❌ Failed to process ${ticket.ticketId}: ${response.error}`);
        return;
    }

    const result = response.data;
    console.log('📊 WORKFLOW RESULTS:');
    console.log(`├─ Ticket ID: ${result.ticketId || ticket.ticketId}`);
    console.log(`├─ Status: ${result.workflowComplete ? '✅ Complete' : '⏳ In Progress'}`);

    if (result.analysis) {
        console.log(`├─ Sentiment: ${result.analysis.sentiment || 'N/A'}`);
        console.log(`├─ Urgency: ${result.analysis.urgency || 'N/A'}`);
        console.log(`├─ Category: ${result.analysis.category || 'N/A'}`);
    }

    if (result.resolution) {
        const resolutionType = result.resolution.type === 'solved' ? '✅ Solved' : '⚠️ Escalated';
        console.log(`├─ Resolution: ${resolutionType}`);

        if (result.resolution.solutionEmail) {
            console.log(`├─ Solution Email: ${result.resolution.solutionEmail.status || 'sent'}`);
        }

        if (result.resolution.escalationReason) {
            console.log(`└─ Escalation Reason: ${result.resolution.escalationReason}`);
        }
    }

    console.log('🎉 Workflow execution completed successfully!\n');
}

async function runDemo() {
    console.log('🎯 Customer Support Workflow Demo');
    console.log('═'.repeat(50));

    // Check if Mastra server is running
    const isServerRunning = await checkMastraServer();
    if (!isServerRunning) {
        console.log('\n💡 To start the Mastra server, run:');
        console.log('   pnpm run dev');
        console.log('\n📚 Then access the admin interface at:');
        console.log('   http://localhost:4111');
        process.exit(1);
    }

    console.log('\n🧪 Running workflow tests with sample tickets...\n');    // Process each test ticket
    for (let i = 0; i < testTickets.length; i++) {
        const ticket = testTickets[i];
        console.log(`\n📋 TEST ${i + 1}/${testTickets.length}: ${getScenarioDescription(ticket.ticketId)}`);

        const response = await runWorkflow(ticket);
        displayResults(ticket, response);

        // Add delay between requests to avoid overwhelming the server
        if (i < testTickets.length - 1) {
            console.log('⏱️  Waiting 2 seconds before next test...\n');
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
    }

    console.log('🎊 Demo completed! All workflows have been tested.');
    console.log('\n📊 Summary:');
    console.log('├─ Billing Issue (TICKET-BILLING-001): Expected resolution ✅');
    console.log('├─ Technical Issue (TICKET-TECH-001): Expected escalation ⚠️');
    console.log('└─ Account Question (TICKET-ACCOUNT-001): Expected resolution ✅');
    console.log('\n💡 Check the Mastra admin interface for detailed logs:');
    console.log('   http://localhost:4111');
}

function getScenarioDescription(ticketId: string): string {
    switch (ticketId) {
        case 'TICKET-BILLING-001':
            return 'High Urgency Billing Issue (Likely Resolution)';
        case 'TICKET-TECH-001':
            return 'Complex Technical Issue (Likely Escalation)';
        case 'TICKET-ACCOUNT-001':
            return 'Simple Account Question (Quick Resolution)';
        default:
            return 'Unknown Scenario';
    }
}

// Handle script execution
if (import.meta.url === `file://${process.argv[1]}`) {
    runDemo().catch((error) => {
        console.error('💥 Demo failed:', error);
        process.exit(1);
    });
}

export { runDemo, runWorkflow, checkMastraServer };