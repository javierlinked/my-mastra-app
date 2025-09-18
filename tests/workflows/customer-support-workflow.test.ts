import 'dotenv/config';
import { customerSupportScenarios } from '../configs/test-scenarios';
import { startMastraServer, waitForServer, executeWorkflowHttp, printSectionHeader, printTestResult } from '../utils/test-helpers';

async function testCustomerSupportWorkflow() {
    printSectionHeader('Customer Support Workflow Test', '🎯');

    const mastraProcess = startMastraServer();
    
    try {
        console.log('⏳ Waiting for server to be ready...');
        const serverReady = await waitForServer('http://localhost:4000');

        if (!serverReady) {
            printTestResult(false, 'Server failed to start within timeout');
            return;
        }

        printTestResult(true, 'Server is ready');

        // Test with billing issue scenario
        const scenario = customerSupportScenarios.billingIssue;
        
        console.log('\n📝 Testing with billing issue scenario:');
        console.log(`Ticket: ${scenario.ticketId}`);
        console.log(`Customer: ${scenario.customerName}`);
        console.log();

        const result = await executeWorkflowHttp('customerSupportWorkflow', scenario);
        
        console.log('✅ Customer Support Workflow Result:');
        console.log(JSON.stringify(result, null, 2));
        
        printTestResult(true, 'Customer support workflow completed successfully');

    } catch (error) {
        printTestResult(false, `Workflow test failed: ${error.message}`);
        
        if (error.message.includes('status: 404') || error.message.includes('status: 500')) {
            console.log('💡 Note: This may be expected if workflows require the Mastra admin interface');
            console.log('💡 Try accessing: http://localhost:4000');
        }
    } finally {
        console.log('\n🛑 Stopping server...');
        mastraProcess.kill();
    }
}

if (import.meta.url === `file://${process.argv[1]}`) {
    testCustomerSupportWorkflow().catch(console.error);
}

export { testCustomerSupportWorkflow };