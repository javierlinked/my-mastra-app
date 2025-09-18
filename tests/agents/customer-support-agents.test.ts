import 'dotenv/config';
import { mastra } from '../../src/mastra/index';
import { customerSupportScenarios } from '../configs/test-scenarios';
import { printSectionHeader, printTestResult } from '../utils/test-helpers';

async function testCustomerSupportAgents() {
    printSectionHeader('Customer Support Agents Test', '🎯');

    const supportTicket = customerSupportScenarios.billingIssue;

    console.log('📝 Processing ticket:', supportTicket.ticketId);
    console.log('👤 Customer:', supportTicket.customerName);
    console.log('📧 Email:', supportTicket.customerEmail);
    console.log('💬 Issue:', supportTicket.ticketContent);
    console.log();

    // Test 1: Ticket Analysis Agent
    await testTicketAnalyzerAgent(supportTicket);
    
    // Test 2: Knowledge Base Agent
    await testKnowledgeBaseAgent(supportTicket);
    
    // Test 3: Email Agent
    await testEmailAgent(supportTicket);
}

async function testTicketAnalyzerAgent(supportTicket: any) {
    console.log('🤖 STEP 1: Testing Ticket Analyzer Agent...');
    
    try {
        const ticketAnalyzer = mastra.getAgent('ticketAnalyzerAgent');

        if (!ticketAnalyzer) {
            printTestResult(false, 'Ticket Analyzer Agent not found');
            return;
        }

        const analysisPrompt = `Please analyze this customer support ticket and use the ticketAnalyzerTool:
        
Ticket ID: ${supportTicket.ticketId}
Customer: ${supportTicket.customerEmail}
Content: ${supportTicket.ticketContent}
History: ${supportTicket.customerHistory}

Use the ticket analyzer tool to analyze sentiment, urgency, and category.`;

        const analysisResponse = await ticketAnalyzer.streamVNext([
            { role: 'user', content: analysisPrompt }
        ]);

        console.log('📊 Analysis Result:');
        let hasContent = false;
        for await (const chunk of analysisResponse.textStream) {
            hasContent = true;
            process.stdout.write(chunk);
        }

        printTestResult(hasContent, hasContent ? 'Ticket analysis completed' : 'No analysis result');
        console.log();

    } catch (error) {
        printTestResult(false, `Ticket Analyzer error: ${error.message}`);
    }
}

async function testKnowledgeBaseAgent(supportTicket: any) {
    console.log('🔍 STEP 2: Testing Knowledge Base Agent...');
    
    try {
        const knowledgeBase = mastra.getAgent('knowledgeBaseAgent');

        if (!knowledgeBase) {
            printTestResult(false, 'Knowledge Base Agent not found');
            return;
        }

        const searchPrompt = `Search for solutions related to billing issues and refunds. Use the knowledge base tool to find relevant articles.`;

        const kbResponse = await knowledgeBase.streamVNext([
            { role: 'user', content: searchPrompt }
        ]);

        console.log('📚 Knowledge Base Results:');
        let hasContent = false;
        for await (const chunk of kbResponse.textStream) {
            hasContent = true;
            process.stdout.write(chunk);
        }

        printTestResult(hasContent, hasContent ? 'Knowledge base search completed' : 'No search results');
        console.log();

    } catch (error) {
        printTestResult(false, `Knowledge Base error: ${error.message}`);
    }
}

async function testEmailAgent(supportTicket: any) {
    console.log('📧 STEP 3: Testing Email Agent...');
    
    try {
        const emailAgent = mastra.getAgent('emailAgent');

        if (!emailAgent) {
            printTestResult(false, 'Email Agent not found');
            return;
        }

        const emailPrompt = `Generate an acknowledgment email for this customer support ticket:

Customer: ${supportTicket.customerName}
Email: ${supportTicket.customerEmail}
Issue: Billing refund request
Ticket ID: ${supportTicket.ticketId}

Use the email tool to generate an appropriate response.`;

        const emailResponse = await emailAgent.streamVNext([
            { role: 'user', content: emailPrompt }
        ]);

        console.log('📨 Email Response:');
        let hasContent = false;
        for await (const chunk of emailResponse.textStream) {
            hasContent = true;
            process.stdout.write(chunk);
        }

        printTestResult(hasContent, hasContent ? 'Email generation completed' : 'No email generated');
        console.log();

    } catch (error) {
        printTestResult(false, `Email Agent error: ${error.message}`);
    }
}

if (import.meta.url === `file://${process.argv[1]}`) {
    testCustomerSupportAgents().catch(console.error);
}

export { testCustomerSupportAgents };