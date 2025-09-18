#!/usr/bin/env node

/**
 * Content Creation Workflow Runner for Mastra Demo
 * 
 * This script demonstrates how to run the content creation workflow through the Mastra server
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

async function testContentCreationWorkflow() {
    console.log('🧪 Testing Content Creation Workflow\n');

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
        // Test the Content Creation Workflow
        console.log('🚀 Testing Content Creation Workflow...');

        const inputData = {
            topic: 'Artificial Intelligence',
            contentType: 'blog-post',
            targetAudience: 'Tech enthusiasts',
            tone: 'informative',
            wordCount: 1000
        };

        console.log('📝 Input Data:');
        console.log(JSON.stringify(inputData, null, 2));
        console.log('\n' + '='.repeat(60) + '\n');

        const workflowResponse = await fetch(`${MASTRA_SERVER_URL}${WORKFLOW_ENDPOINT}/contentCreationWorkflow/execute`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ inputData })
        });

        if (workflowResponse.ok) {
            const result = await workflowResponse.json();
            console.log('✅ Content Creation Workflow Result:');
            console.log(JSON.stringify(result, null, 2));
        } else {
            console.log('⚠️  Content Creation Workflow - Server Response:', workflowResponse.status);
            console.log('📝 This is expected if workflows need to run through the Mastra admin interface');
        }

    } catch (error) {
        console.error('❌ Error in content creation workflow test:', error);
    }

    console.log('\n' + '='.repeat(80));
    console.log('🎉 Content creation workflow test completed!');
    console.log('📌 For interactive workflow testing, visit: http://localhost:4000');
    console.log('📌 Server is still running - press Ctrl+C to stop');

    // Keep the server running so user can test manually
    process.on('SIGINT', () => {
        console.log('\n🛑 Stopping Mastra server...');
        mastraProcess.kill();
        process.exit(0);
    });
}

// Run the test
testContentCreationWorkflow().catch(console.error);