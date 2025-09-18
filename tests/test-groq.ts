import { groq } from '@ai-sdk/groq';
import { streamText } from 'ai';

async function testGroqDirectly() {
    console.log('🔧 Testing Groq API directly...');

    try {
        // Try different model names
        const modelNames = [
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
                        { role: 'user', content: 'Say hello!' }
                    ]
                });

                console.log('Response:');
                let hasResponse = false;
                for await (const chunk of textStream) {
                    hasResponse = true;
                    process.stdout.write(chunk);
                }

                if (hasResponse) {
                    console.log(`\n✅ Model ${modelName} works!`);
                    break;
                } else {
                    console.log(`\n❌ No response from ${modelName}`);
                }

            } catch (modelError) {
                console.log(`❌ Model ${modelName} error:`, modelError.message);
            }
        }

    } catch (error) {
        console.log('❌ General Error:', error.message);
    }
}

testGroqDirectly().catch(console.error);
