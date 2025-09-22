import { spawn, ChildProcess } from 'child_process';

export const MASTRA_SERVER_URL = 'http://localhost:4111';
export const WORKFLOW_ENDPOINT = '/api/workflows';

/**
 * Wait for the Mastra server to be ready
 */
export async function waitForServer(url: string, timeout = 30000): Promise<boolean> {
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

/**
 * Start Mastra server for testing
 */
export function startMastraServer(): ChildProcess {
    console.log('📡 Starting Mastra server...');
    return spawn('pnpm', ['run', 'dev'], {
        cwd: process.cwd(),
        stdio: 'pipe'
    });
}

/**
 * Execute HTTP workflow request
 */
export async function executeWorkflowHttp(workflowId: string, inputData: any) {
    const response = await fetch(`${MASTRA_SERVER_URL}${WORKFLOW_ENDPOINT}/${workflowId}/execute`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ inputData })
    });

    if (response.ok) {
        return await response.json();
    } else {
        throw new Error(`Workflow execution failed with status: ${response.status}`);
    }
}

/**
 * Print section header
 */
export function printSectionHeader(title: string, emoji: string = '🔧') {
    console.log(`\n${emoji} ${title}`);
    console.log('='.repeat(60));
}

/**
 * Print test result
 */
export function printTestResult(success: boolean, message: string) {
    const icon = success ? '✅' : '❌';
    console.log(`${icon} ${message}`);
}