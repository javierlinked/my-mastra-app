import { mastra } from '../src/mastra/index';

async function testAgent() {
    console.log('🧪 Quick Agent Test\n');

    // Test Weather Agent (simpler, no complex tools)
    const weatherAgent = mastra.getAgent('weatherAgent');

    if (weatherAgent) {
        console.log('🌤️  Testing Weather Agent...');

        try {
            const response = await weatherAgent.stream([
                { role: 'user', content: 'Tell me about the weather in Barcelona and suggest some activities. Use your weather tool to get current weather data.' }
            ]);

            console.log('Response:');
            let responseText = '';
            for await (const chunk of response.textStream) {
                responseText += chunk;
                process.stdout.write(chunk);
            }

            if (!responseText.trim()) {
                console.log('\n❌ No response generated - possible API or configuration issue');
            } else {
                console.log('\n✅ Agent responded successfully!');
            }

        } catch (error) {
            console.log('❌ Error:', error.message);
        }
    } else {
        console.log('❌ Weather Agent not found');
    }

    // List available agents
    console.log('\n📋 Available agents:');
    const agentNames = ['weatherAgent', 'ticketAnalyzerAgent', 'knowledgeBaseAgent', 'emailAgent'] as const;
    for (const agentName of agentNames) {
        const agent = mastra.getAgent(agentName);
        console.log(`- ${agentName}: ${agent ? '✅ Found' : '❌ Not found'}`);
    }
}

testAgent().catch(console.error);
