import 'dotenv/config';
import { weatherScenarios } from '../configs/test-scenarios';
import { startMastraServer, waitForServer, executeWorkflowHttp, printSectionHeader, printTestResult } from '../utils/test-helpers';

async function testWeatherWorkflow() {
    printSectionHeader('Weather Workflow Test', '🌤️');

    const mastraProcess = startMastraServer();
    
    try {
        console.log('⏳ Waiting for server to be ready...');
        const serverReady = await waitForServer('http://localhost:4000');

        if (!serverReady) {
            printTestResult(false, 'Server failed to start within timeout');
            return;
        }

        printTestResult(true, 'Server is ready');

        // Test with Barcelona scenario
        const scenario = { city: weatherScenarios.barcelona };
        
        console.log('\n🌍 Testing weather workflow for:', scenario.city);
        console.log();

        const result = await executeWorkflowHttp('weatherWorkflow', scenario);
        
        console.log('✅ Weather Workflow Result:');
        console.log(JSON.stringify(result, null, 2));
        
        printTestResult(true, 'Weather workflow completed successfully');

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
    testWeatherWorkflow().catch(console.error);
}

export { testWeatherWorkflow };