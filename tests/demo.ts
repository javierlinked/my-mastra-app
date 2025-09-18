import 'dotenv/config';
import { mastra } from '../src/mastra/index';

async function demoCustomerSupportAgents() {
    console.log('🎯 Running Customer Support Agent Demos...\n');

    try {
        // Example customer support ticket
        const supportTicket = {
            ticketId: 'TICKET-001',
            customerEmail: 'john.doe@example.com',
            customerName: 'John Doe',
            ticketContent: 'Hi, I am having trouble with my billing. I was charged twice for my subscription this month and I need a refund urgently. This is very frustrating!',
            customerHistory: 'Previous customer, usually pays on time, no prior complaints'
        };

        console.log('📝 Processing ticket:', supportTicket.ticketId);
        console.log('👤 Customer:', supportTicket.customerName);
        console.log('📧 Email:', supportTicket.customerEmail);
        console.log('💬 Issue:', supportTicket.ticketContent);
        console.log('\n' + '='.repeat(60) + '\n');

        // Demo 1: Ticket Analysis Agent
        console.log('🤖 STEP 1: Analyzing ticket with Ticket Analyzer Agent...');
        const ticketAnalyzer = mastra.getAgent('ticketAnalyzerAgent');

        if (ticketAnalyzer) {
            const analysisPrompt = `Please analyze this customer support ticket and use the ticketAnalyzerTool:
            
Ticket ID: ${supportTicket.ticketId}
Customer: ${supportTicket.customerEmail}
Content: ${supportTicket.ticketContent}
History: ${supportTicket.customerHistory}

Use the ticket analyzer tool to analyze sentiment, urgency, and category.`;

            try {
                const analysisResponse = await ticketAnalyzer.streamVNext([
                    { role: 'user', content: analysisPrompt }
                ]);

                console.log('📊 Analysis Result:');
                let hasContent = false;
                for await (const chunk of analysisResponse.textStream) {
                    hasContent = true;
                    process.stdout.write(chunk);
                }
                if (!hasContent) {
                    console.log('⚠️  Agent responded but no visible content was generated');
                }
                console.log('\n');
            } catch (error) {
                console.log('❌ Error with Ticket Analyzer:', error.message);
            }
        } else {
            console.log('❌ Ticket Analyzer Agent not found');
        }

        // Demo 2: Knowledge Base Agent
        console.log('\n🔍 STEP 2: Searching knowledge base...');
        const knowledgeBaseAgent = mastra.getAgent('knowledgeBaseAgent');

        if (knowledgeBaseAgent) {
            const searchPrompt = `Search the knowledge base for solutions to this billing issue:
            
Customer Issue: "I was charged twice for my subscription this month and I need a refund urgently"
Category: Billing
Keywords: billing, refund, duplicate charge, subscription

Find relevant articles and provide a solution.`;

            const kbResponse = await knowledgeBaseAgent.streamVNext([
                { role: 'user', content: searchPrompt }
            ]);

            console.log('� Knowledge Base Results:');
            for await (const chunk of kbResponse.textStream) {
                process.stdout.write(chunk);
            }
            console.log('\n');
        }

        // Demo 3: Email Agent
        console.log('\n📧 STEP 3: Generating customer email...');
        const emailAgent = mastra.getAgent('emailAgent');

        if (emailAgent) {
            const emailPrompt = `Generate an acknowledgment email for this support ticket:
            
Ticket ID: ${supportTicket.ticketId}
Customer: ${supportTicket.customerEmail}
Customer Name: ${supportTicket.customerName}
Issue: Billing - duplicate charge, urgent refund needed
Urgency: High

Send an acknowledgment email using the email tool.`;

            const emailResponse = await emailAgent.streamVNext([
                { role: 'user', content: emailPrompt }
            ]);

            console.log('📨 Email Generation:');
            for await (const chunk of emailResponse.textStream) {
                process.stdout.write(chunk);
            }
            console.log('\n');
        }

        console.log('✅ Customer support agent demos completed!');

    } catch (error) {
        console.error('❌ Error in customer support demo:', error);
    }
}

async function demoWeatherAgent() {
    console.log('\n🌤️  Running Weather Agent Demo...\n');

    try {
        const weatherRequest = 'Barcelona';

        console.log('🌍 Requesting weather information for:', weatherRequest);
        console.log('\n' + '='.repeat(60) + '\n');

        // Test the Weather Agent directly
        const weatherAgent = mastra.getAgent('weatherAgent');

        if (weatherAgent) {
            const weatherPrompt = `Please provide weather information and activity suggestions for ${weatherRequest}. Use the weather tool to get current weather data and then suggest appropriate activities.`;

            const weatherResponse = await weatherAgent.streamVNext([
                { role: 'user', content: weatherPrompt }
            ]);

            console.log('🌤️  Weather Agent Response:');
            for await (const chunk of weatherResponse.textStream) {
                process.stdout.write(chunk);
            }
            console.log('\n');
        }

        console.log('✅ Weather agent demo completed!');

    } catch (error) {
        console.error('❌ Error in weather demo:', error);
    }
}

async function demoContentCreationWorkflow() {
    console.log('\n📝 Running Content Creation Workflow Demo...\n');

    try {
        const contentWorkflow = mastra.getWorkflow('contentCreationWorkflow');

        if (contentWorkflow) {
            console.log('🚀 Executing Content Creation Workflow...');
            
            const inputData = {
                topic: 'Sustainable Energy Solutions',
                contentType: 'blog-post' as const,
                targetAudience: 'Environmentally conscious consumers',
                tone: 'educational',
                wordCount: 800
            };

            console.log('Input:');
            console.log(`Topic: ${inputData.topic}`);
            console.log(`Type: ${inputData.contentType}`);
            console.log(`Audience: ${inputData.targetAudience}`);
            console.log('\n' + '='.repeat(60) + '\n');

            const result = await contentWorkflow.execute({
                inputData
            });

            console.log('📝 Content Creation Result:');
            console.log(`Title: ${result.metadata?.title}`);
            console.log(`Content Length: ${result.finalContent?.split(' ').length} words`);
            console.log(`SEO Score: ${result.metadata ? 'N/A' : 'N/A'}`);
            console.log('\n✅ Content creation workflow demo completed!');
        } else {
            console.log('❌ Content Creation Workflow not found');
        }
    } catch (error) {
        console.error('❌ Error in content creation demo:', error);
    }
}

async function main() {
    console.log('🚀 Mastra Multi-Agent Business Automation Demo\n');
    console.log('This demo showcases:');
    console.log('- Complex customer support automation');
    console.log('- Multi-agent collaboration');
    console.log('- Individual agent capabilities');
    console.log('- Tool integration');
    console.log('- Content creation workflow\n');
    console.log('='.repeat(80) + '\n');

    // Run all demos
    await demoCustomerSupportAgents();
    await demoWeatherAgent();
    await demoContentCreationWorkflow();

    console.log('\n' + '='.repeat(80));
    console.log('🎉 Demo completed! Check the outputs above to see the AI agents in action.');
    console.log('💡 Note: This demo shows individual agent capabilities.');
    console.log('💡 Full workflows are available through the Mastra dev server: npm run dev');
}

// Run the demo
main().catch(console.error);
