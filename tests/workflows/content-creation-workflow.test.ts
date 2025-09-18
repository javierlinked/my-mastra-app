import 'dotenv/config';
import { contentCreationScenarios } from '../configs/test-scenarios';
import { startMastraServer, waitForServer, executeWorkflowHttp, printSectionHeader, printTestResult } from '../utils/test-helpers';

async function testContentCreationWorkflow() {
    printSectionHeader('Content Creation Workflow Test', '📝');

    const mastraProcess = startMastraServer();
    
    try {
        console.log('⏳ Waiting for server to be ready...');
        const serverReady = await waitForServer('http://localhost:4000');

        if (!serverReady) {
            printTestResult(false, 'Server failed to start within timeout');
            return;
        }

        printTestResult(true, 'Server is ready');

        // Test with blog post scenario
        const scenario = contentCreationScenarios.blogPost;
        
        console.log('\n📝 Testing content creation workflow:');
        console.log(`Topic: ${scenario.topic}`);
        console.log(`Type: ${scenario.contentType}`);
        console.log(`Target Words: ${scenario.wordCount}`);
        console.log();

        const result = await executeWorkflowHttp('contentCreationWorkflow', scenario);
        
        console.log('✅ Content Creation Workflow Result:');
        console.log(JSON.stringify(result, null, 2));
        
        printTestResult(true, 'Content creation workflow completed successfully');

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
    testContentCreationWorkflow().catch(console.error);
}

export { testContentCreationWorkflow };