#!/usr/bin/env node

/**
 * Workflow Runner for Mastra Demo
 * 
 * This script demonstrates how to run workflows through the Mastra server
 * instead of trying to execute them directly in Node.js
 */

import { spawn } from 'child_process';
import fetch from 'node-fetch';

const MASTRA_SERVER_URL = 'http://localhost:4000';
const WORKFLOW_ENDPOINT = '/api/workflows';

async function waitForServer(url, timeout = 30000) {
    const start = Date.now();

    while (Date.now() - start < timeout) {
        try {
            const response = await fetch(url);
            if (response.ok) {
                return true;
            }
        } catch (error) {
            // Server not ready, continue waiting
        }

        await new Promise(resolve => setTimeout(resolve, 1000));
    }

    return false;
}

async function runWorkflowDemo() {
    console.log('🚀 Starting Mastra Workflow Demo\n');

    // Start the Mastra server
    console.log('📡 Starting Mastra server...');
    const mastraProcess = spawn('npm', ['run', 'dev'], {
        cwd: process.cwd(),
        stdio: 'pipe'
    });

    // Wait for server to be ready
    console.log('⏳ Waiting for server to be ready...');
    const serverReady = await waitForServer(MASTRA_SERVER_URL);

    if (!serverReady) {
        console.error('❌ Server failed to start within timeout');
        mastraProcess.kill();
        return;
    }

    console.log('✅ Server is ready!\n');

    try {
        // Demo 1: Customer Support Workflow
        console.log('🎫 Testing Customer Support Workflow...');

        const supportTicket = {
            ticketId: 'TICKET-001',
            customerEmail: 'john.doe@example.com',
            customerName: 'John Doe',
            ticketContent: 'Hi, I am having trouble with my billing. I was charged twice for my subscription this month and I need a refund urgently. This is very frustrating!',
            customerHistory: 'Previous customer, usually pays on time, no prior complaints'
        };

        const supportResponse = await fetch(`${MASTRA_SERVER_URL}${WORKFLOW_ENDPOINT}/customerSupportWorkflow/execute`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ inputData: supportTicket })
        });

        if (supportResponse.ok) {
            const result = await supportResponse.json();
            console.log('✅ Customer Support Workflow Result:');
            console.log(JSON.stringify(result, null, 2));
        } else {
            console.log('⚠️  Customer Support Workflow - Server Response:', supportResponse.status);
            console.log('📝 This is expected if workflows need to run through the Mastra admin interface');
        }

        console.log('\n' + '='.repeat(60) + '\n');

        // Demo 2: Weather Workflow
        console.log('🌤️  Testing Weather Workflow...');

        const weatherRequest = {
            city: 'Barcelona'
        };

        const weatherResponse = await fetch(`${MASTRA_SERVER_URL}${WORKFLOW_ENDPOINT}/weatherWorkflow/execute`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ inputData: weatherRequest })
        });

        if (weatherResponse.ok) {
            const result = await weatherResponse.json();
            console.log('✅ Weather Workflow Result:');
            console.log(JSON.stringify(result, null, 2));
        } else {
            console.log('⚠️  Weather Workflow - Server Response:', weatherResponse.status);
            console.log('📝 This is expected if workflows need to run through the Mastra admin interface');
        }

    } catch (error) {
        console.error('❌ Error running workflow demo:', error);
    }

    console.log('\n' + '='.repeat(80));
    console.log('🎉 Workflow demo completed!');
    console.log('📌 For interactive workflow testing, visit: http://localhost:4000');
    console.log('📌 Server is still running - press Ctrl+C to stop');

    // Keep the server running so user can test manually
    process.on('SIGINT', () => {
        console.log('\n🛑 Stopping Mastra server...');
        mastraProcess.kill();
        process.exit(0);
    });
}

// Run the demo
runWorkflowDemo().catch(console.error);
