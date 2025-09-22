import 'dotenv/config';
import { mastra } from '../../src/mastra/index';
import { weatherScenarios } from '../configs/test-scenarios';
import { printSectionHeader, printTestResult } from '../utils/test-helpers';

async function testWeatherAgent() {
    printSectionHeader('Weather Agent Test', '🌤️');

    try {
        const weatherAgent = mastra.getAgent('weatherAgent');

        if (!weatherAgent) {
            printTestResult(false, 'Weather Agent not found');
            return;
        }

        // Test with Buenos Aires
        console.log(`🌍 Testing weather information for: ${weatherScenarios.buenosaires}`);
        console.log();

        const weatherPrompt = `Please provide weather information and activity suggestions for ${weatherScenarios.buenosaires}. Use the weather tool to get current weather data and then suggest appropriate activities.`;

        const weatherResponse = await weatherAgent.streamVNext([
            { role: 'user', content: weatherPrompt }
        ]);

        console.log('🌤️ Weather Agent Response:');
        let hasResponse = false;
        for await (const chunk of weatherResponse.textStream) {
            hasResponse = true;
            process.stdout.write(chunk);
        }

        if (hasResponse) {
            printTestResult(true, 'Weather agent responded successfully');
        } else {
            printTestResult(false, 'No response from weather agent');
        }

    } catch (error) {
        printTestResult(false, `Weather agent error: ${error.message}`);
    }
}

if (import.meta.url === `file://${process.argv[1]}`) {
    testWeatherAgent().catch(console.error);
}

export { testWeatherAgent };