import 'dotenv/config';
import { groq } from '@ai-sdk/groq';
import { streamText } from 'ai';
import { printSectionHeader, printTestResult } from '../utils/test-helpers';

/**
 * Test direct API integrations (Groq, etc.)
 */
async function testApiIntegrations() {
    printSectionHeader('API Integration Tests', '🔧');

    await testGroqDirectly();
}

async function testGroqDirectly() {
    console.log('🔧 Testing Groq API directly...');

    try {
        // Try different model names
        const modelNames = [
            'llama-3.3-70b-versatile',
            'llama-3.1-70b-versatile',
            'llama-3.1-8b-instant',
            'mixtral-8x7b-32768'
        ];

        for (const modelName of modelNames) {
            console.log(`\nTrying model: ${modelName}`);

            try {
                const model = groq(modelName);

                const { textStream } = await streamText({
                    model: model,
                    messages: [
                        { role: 'user', content: 'Say hello and confirm you are working!' }
                    ]
                });

                console.log('Response:');
                let hasResponse = false;
                for await (const chunk of textStream) {
                    hasResponse = true;
                    process.stdout.write(chunk);
                }

                if (hasResponse) {
                    printTestResult(true, `Model ${modelName} works!`);
                    break; // Stop testing once we find a working model
                } else {
                    printTestResult(false, `No response from ${modelName}`);
                }

            } catch (modelError) {
                printTestResult(false, `Model ${modelName} error: ${modelError.message}`);
            }
        }

    } catch (error) {
        printTestResult(false, `General API error: ${error.message}`);
    }
}

if (import.meta.url === `file://${process.argv[1]}`) {
    testApiIntegrations().catch(console.error);
}

export { testApiIntegrations };