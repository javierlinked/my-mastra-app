import 'dotenv/config';
import { mastra } from '../../src/mastra/index';
import { contentCreationScenarios } from '../configs/test-scenarios';
import { printSectionHeader, printTestResult } from '../utils/test-helpers';

async function testContentCreationAgents() {
    printSectionHeader('Content Creation Agents Test', '📝');

    const scenario = contentCreationScenarios.blogPost;

    console.log('📝 Testing content creation for:');
    console.log(`Topic: ${scenario.topic}`);
    console.log(`Type: ${scenario.contentType}`);
    console.log(`Audience: ${scenario.targetAudience}`);
    console.log();

    // Test each agent individually
    await testContentResearchAgent(scenario);
    await testContentCreatorAgent(scenario);
    await testContentReviewerAgent(scenario);
    await testContentPublisherAgent(scenario);
}

async function testContentResearchAgent(scenario: any) {
    console.log('🔍 Testing Content Research Agent...');
    
    try {
        const researchAgent = mastra.getAgent('contentResearchAgent');

        if (!researchAgent) {
            printTestResult(false, 'Content Research Agent not found');
            return;
        }

        const researchPrompt = `Research the topic "${scenario.topic}" for a ${scenario.contentType}. Use the research tool to gather comprehensive information.`;

        const response = await researchAgent.streamVNext([
            { role: 'user', content: researchPrompt }
        ]);

        console.log('📊 Research Results:');
        let hasContent = false;
        for await (const chunk of response.textStream) {
            hasContent = true;
            process.stdout.write(chunk);
        }

        printTestResult(hasContent, hasContent ? 'Research completed' : 'No research results');
        console.log();

    } catch (error) {
        printTestResult(false, `Research Agent error: ${error.message}`);
    }
}

async function testContentCreatorAgent(scenario: any) {
    console.log('✍️ Testing Content Creator Agent...');
    
    try {
        const creatorAgent = mastra.getAgent('contentCreatorAgent');

        if (!creatorAgent) {
            printTestResult(false, 'Content Creator Agent not found');
            return;
        }

        const creationPrompt = `Create a ${scenario.contentType} about "${scenario.topic}" for ${scenario.targetAudience}. Use a ${scenario.tone} tone and target around ${scenario.wordCount} words.`;

        const response = await creatorAgent.streamVNext([
            { role: 'user', content: creationPrompt }
        ]);

        console.log('📝 Generated Content:');
        let hasContent = false;
        for await (const chunk of response.textStream) {
            hasContent = true;
            process.stdout.write(chunk);
        }

        printTestResult(hasContent, hasContent ? 'Content creation completed' : 'No content generated');
        console.log();

    } catch (error) {
        printTestResult(false, `Creator Agent error: ${error.message}`);
    }
}

async function testContentReviewerAgent(scenario: any) {
    console.log('🔍 Testing Content Reviewer Agent...');
    
    try {
        const reviewerAgent = mastra.getAgent('contentReviewerAgent');

        if (!reviewerAgent) {
            printTestResult(false, 'Content Reviewer Agent not found');
            return;
        }

        const sampleContent = `# ${scenario.topic}\n\nThis is a sample article about ${scenario.topic} that needs to be reviewed for SEO and quality.`;
        
        const reviewPrompt = `Review and optimize this ${scenario.contentType} content using the content review tool:

${sampleContent}

Topic: ${scenario.topic}
Target Audience: ${scenario.targetAudience}`;

        const response = await reviewerAgent.streamVNext([
            { role: 'user', content: reviewPrompt }
        ]);

        console.log('🔍 Review Results:');
        let hasContent = false;
        for await (const chunk of response.textStream) {
            hasContent = true;
            process.stdout.write(chunk);
        }

        printTestResult(hasContent, hasContent ? 'Content review completed' : 'No review results');
        console.log();

    } catch (error) {
        printTestResult(false, `Reviewer Agent error: ${error.message}`);
    }
}

async function testContentPublisherAgent(scenario: any) {
    console.log('📤 Testing Content Publisher Agent...');
    
    try {
        const publisherAgent = mastra.getAgent('contentPublisherAgent');

        if (!publisherAgent) {
            printTestResult(false, 'Content Publisher Agent not found');
            return;
        }

        const sampleContent = `# ${scenario.topic}\n\nOptimized content about ${scenario.topic} ready for publication.`;
        
        const publishPrompt = `Prepare this content for publication as a ${scenario.contentType}:

${sampleContent}

Format it appropriately and generate metadata for publishing.`;

        const response = await publisherAgent.streamVNext([
            { role: 'user', content: publishPrompt }
        ]);

        console.log('📤 Publication Preparation:');
        let hasContent = false;
        for await (const chunk of response.textStream) {
            hasContent = true;
            process.stdout.write(chunk);
        }

        printTestResult(hasContent, hasContent ? 'Publication preparation completed' : 'No publication output');
        console.log();

    } catch (error) {
        printTestResult(false, `Publisher Agent error: ${error.message}`);
    }
}

if (import.meta.url === `file://${process.argv[1]}`) {
    testContentCreationAgents().catch(console.error);
}

export { testContentCreationAgents };