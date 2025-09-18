import 'dotenv/config';
import { testWeatherAgent } from '../agents/weather-agent.test';
import { testCustomerSupportAgents } from '../agents/customer-support-agents.test';
import { testContentCreationAgents } from '../agents/content-creation-agents.test';
import { printSectionHeader } from '../utils/test-helpers';

async function runFullDemo() {
    console.log('🚀 Mastra Multi-Agent Business Automation - Full Demo\n');
    console.log('This comprehensive demo showcases:');
    console.log('- Multi-agent collaboration');
    console.log('- Individual agent capabilities');
    console.log('- Tool integration');
    console.log('- AI-powered business automation\n');
    console.log('='.repeat(80) + '\n');

    try {
        // Run all agent tests
        await testWeatherAgent();
        await testCustomerSupportAgents();
        await testContentCreationAgents();

        printSectionHeader('Demo Completed', '🎉');
        console.log('✅ All agent tests completed successfully!');
        console.log('💡 Note: Individual agent capabilities demonstrated');
        console.log('💡 Full workflows available through: pnpm run dev');
        console.log('💡 Web interface: http://localhost:4000');

    } catch (error) {
        console.error('❌ Demo failed:', error.message);
        process.exit(1);
    }
}

if (import.meta.url === `file://${process.argv[1]}`) {
    runFullDemo().catch(console.error);
}

export { runFullDemo };