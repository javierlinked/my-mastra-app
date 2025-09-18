import { createStep, createWorkflow } from '@mastra/core/workflows';
import { z } from 'zod';

// Input schema for the entire workflow
const contentCreationInputSchema = z.object({
    topic: z.string().describe('The topic or subject for content creation'),
    contentType: z.enum(['blog-post', 'social-media-post', 'email-newsletter', 'whitepaper', 'report']).describe('The type of content to create'),
    targetAudience: z.string().optional().describe('The intended audience for the content'),
    tone: z.string().optional().describe('The desired tone for the content (e.g., professional, casual, technical)'),
    wordCount: z.number().optional().describe('Target word count for the content'),
});

// Step 1: Research the topic
const researchStep = createStep({
    id: 'research-topic',
    description: 'Research and gather information about the content topic',
    inputSchema: contentCreationInputSchema,
    outputSchema: z.object({
        topic: z.string(),
        contentType: z.string(),
        targetAudience: z.string().optional(),
        tone: z.string().optional(),
        wordCount: z.number().optional(),
        researchData: z.object({
            overview: z.string(),
            keyPoints: z.array(z.string()),
            sources: z.array(z.object({
                title: z.string(),
                summary: z.string(),
                relevance: z.number(),
            })),
            keywords: z.array(z.string()),
        }),
    }),
    execute: async ({ inputData, mastra }) => {
        if (!inputData) {
            throw new Error('Input data not found');
        }

        const researchAgent = mastra?.getAgent('contentResearchAgent');
        if (!researchAgent) {
            throw new Error('Content Research Agent not found');
        }

        const prompt = `Research the following topic thoroughly:
        
Topic: ${inputData.topic}
Content Type: ${inputData.contentType}
${inputData.targetAudience ? `Target Audience: ${inputData.targetAudience}` : ''}
${inputData.tone ? `Desired Tone: ${inputData.tone}` : ''}

Provide comprehensive research that will help create valuable content.`;

        // Using the research tool through the agent
        const response = await researchAgent.streamVNext([
            { role: 'user', content: prompt }
        ]);

        let researchResponse = '';
        for await (const chunk of response.textStream) {
            researchResponse += chunk;
        }

        // In a real implementation, we would extract structured data from the agent response
        // For now, we'll simulate the research data
        return {
            ...inputData,
            researchData: {
                overview: `Comprehensive overview of ${inputData.topic} for ${inputData.contentType}`,
                keyPoints: [
                    `Key aspect 1 of ${inputData.topic}`,
                    `Key aspect 2 of ${inputData.topic}`,
                    `Key aspect 3 of ${inputData.topic}`
                ],
                sources: [
                    {
                        title: `权威资料 about ${inputData.topic}`,
                        summary: `Detailed information about ${inputData.topic}`,
                        relevance: 0.9
                    }
                ],
                keywords: [inputData.topic, 'guide', 'best practices']
            }
        };
    },
});

// Step 2: Create content outline
const outlineStep = createStep({
    id: 'create-outline',
    description: 'Create a detailed outline for the content',
    inputSchema: z.object({
        topic: z.string(),
        contentType: z.string(),
        targetAudience: z.string().optional(),
        tone: z.string().optional(),
        wordCount: z.number().optional(),
        researchData: z.object({
            overview: z.string(),
            keyPoints: z.array(z.string()),
            sources: z.array(z.object({
                title: z.string(),
                summary: z.string(),
                relevance: z.number(),
            })),
            keywords: z.array(z.string()),
        }),
    }),
    outputSchema: z.object({
        topic: z.string(),
        contentType: z.string(),
        targetAudience: z.string().optional(),
        tone: z.string().optional(),
        wordCount: z.number().optional(),
        researchData: z.object({
            overview: z.string(),
            keyPoints: z.array(z.string()),
            sources: z.array(z.object({
                title: z.string(),
                summary: z.string(),
                relevance: z.number(),
            })),
            keywords: z.array(z.string()),
        }),
        outline: z.object({
            title: z.string(),
            sections: z.array(z.object({
                heading: z.string(),
                subheadings: z.array(z.string()),
                keyPoints: z.array(z.string()),
            })),
            conclusionPoints: z.array(z.string()),
        }),
    }),
    execute: async ({ inputData, mastra }) => {
        if (!inputData) {
            throw new Error('Input data not found');
        }

        // In a real implementation, we would use an agent to create the outline
        // For now, we'll simulate the outline creation
        return {
            ...inputData,
            outline: {
                title: `The Ultimate Guide to ${inputData.topic}`,
                sections: [
                    {
                        heading: `Introduction to ${inputData.topic}`,
                        subheadings: [],
                        keyPoints: [
                            `Definition of ${inputData.topic}`,
                            `Why ${inputData.topic} matters`,
                            `Brief overview of key aspects`
                        ]
                    },
                    {
                        heading: `Key Aspects of ${inputData.topic}`,
                        subheadings: [
                            `Aspect 1`,
                            `Aspect 2`,
                            `Aspect 3`
                        ],
                        keyPoints: [
                            `Detailed explanation of each aspect`,
                            `Benefits and considerations`,
                            `Real-world examples`
                        ]
                    }
                ],
                conclusionPoints: [
                    `Summary of key takeaways`,
                    `Call to action for next steps`,
                    `Additional resources`
                ]
            }
        };
    },
});

// Step 3: Generate content
const generateContentStep = createStep({
    id: 'generate-content',
    description: 'Generate the full content based on the outline',
    inputSchema: z.object({
        topic: z.string(),
        contentType: z.string(),
        targetAudience: z.string().optional(),
        tone: z.string().optional(),
        wordCount: z.number().optional(),
        researchData: z.object({
            overview: z.string(),
            keyPoints: z.array(z.string()),
            sources: z.array(z.object({
                title: z.string(),
                summary: z.string(),
                relevance: z.number(),
            })),
            keywords: z.array(z.string()),
        }),
        outline: z.object({
            title: z.string(),
            sections: z.array(z.object({
                heading: z.string(),
                subheadings: z.array(z.string()),
                keyPoints: z.array(z.string()),
            })),
            conclusionPoints: z.array(z.string()),
        }),
    }),
    outputSchema: z.object({
        topic: z.string(),
        contentType: z.string(),
        targetAudience: z.string().optional(),
        tone: z.string().optional(),
        wordCount: z.number().optional(),
        researchData: z.object({
            overview: z.string(),
            keyPoints: z.array(z.string()),
            sources: z.array(z.object({
                title: z.string(),
                summary: z.string(),
                relevance: z.number(),
            })),
            keywords: z.array(z.string()),
        }),
        outline: z.object({
            title: z.string(),
            sections: z.array(z.object({
                heading: z.string(),
                subheadings: z.array(z.string()),
                keyPoints: z.array(z.string()),
            })),
            conclusionPoints: z.array(z.string()),
        }),
        contentDraft: z.string(),
    }),
    execute: async ({ inputData, mastra }) => {
        if (!inputData) {
            throw new Error('Input data not found');
        }

        const creatorAgent = mastra?.getAgent('contentCreatorAgent');
        if (!creatorAgent) {
            throw new Error('Content Creator Agent not found');
        }

        const prompt = `Create a comprehensive ${inputData.contentType} about "${inputData.topic}" based on this outline:
        
Title: ${inputData.outline.title}

Sections:
${inputData.outline.sections.map(section => `
- ${section.heading}
  Subheadings: ${section.subheadings.join(', ')}
  Key Points: ${section.keyPoints.join(', ')}`).join('')}

Conclusion Points: ${inputData.outline.conclusionPoints.join(', ')}

${inputData.targetAudience ? `Target Audience: ${inputData.targetAudience}` : ''}
${inputData.tone ? `Tone: ${inputData.tone}` : ''}
${inputData.wordCount ? `Target Word Count: ${inputData.wordCount}` : ''}

Use the research data to inform your content:
${inputData.researchData.overview}
Key Points: ${inputData.researchData.keyPoints.join(', ')}
Keywords: ${inputData.researchData.keywords.join(', ')}`;

        const response = await creatorAgent.streamVNext([
            { role: 'user', content: prompt }
        ]);

        let content = '';
        for await (const chunk of response.textStream) {
            content += chunk;
        }

        // If no content was generated, create a basic draft
        if (!content.trim()) {
            content = `# ${inputData.outline.title}\n\n`;
            content += `## Introduction\n\n`;
            content += `This is an introduction to ${inputData.topic}...\n\n`;
            
            inputData.outline.sections.forEach(section => {
                content += `## ${section.heading}\n\n`;
                content += `Content about ${section.heading}...\n\n`;
            });
            
            content += `## Conclusion\n\n`;
            content += `In conclusion, ${inputData.topic} is important because...\n\n`;
        }

        return {
            ...inputData,
            contentDraft: content
        };
    },
});

// Step 4: Review and optimize content
const reviewContentStep = createStep({
    id: 'review-content',
    description: 'Review and optimize the content for quality and SEO',
    inputSchema: z.object({
        topic: z.string(),
        contentType: z.string(),
        targetAudience: z.string().optional(),
        tone: z.string().optional(),
        wordCount: z.number().optional(),
        researchData: z.object({
            overview: z.string(),
            keyPoints: z.array(z.string()),
            sources: z.array(z.object({
                title: z.string(),
                summary: z.string(),
                relevance: z.number(),
            })),
            keywords: z.array(z.string()),
        }),
        outline: z.object({
            title: z.string(),
            sections: z.array(z.object({
                heading: z.string(),
                subheadings: z.array(z.string()),
                keyPoints: z.array(z.string()),
            })),
            conclusionPoints: z.array(z.string()),
        }),
        contentDraft: z.string(),
    }),
    outputSchema: z.object({
        topic: z.string(),
        contentType: z.string(),
        targetAudience: z.string().optional(),
        tone: z.string().optional(),
        wordCount: z.number().optional(),
        researchData: z.object({
            overview: z.string(),
            keyPoints: z.array(z.string()),
            sources: z.array(z.object({
                title: z.string(),
                summary: z.string(),
                relevance: z.number(),
            })),
            keywords: z.array(z.string()),
        }),
        outline: z.object({
            title: z.string(),
            sections: z.array(z.object({
                heading: z.string(),
                subheadings: z.array(z.string()),
                keyPoints: z.array(z.string()),
            })),
            conclusionPoints: z.array(z.string()),
        }),
        contentDraft: z.string(),
        contentReview: z.object({
            optimizedContent: z.string(),
            seoScore: z.number(),
            readabilityScore: z.number(),
            suggestions: z.array(z.string()),
            metadata: z.object({
                title: z.string(),
                description: z.string(),
                keywords: z.array(z.string()),
            }),
        }),
    }),
    execute: async ({ inputData, mastra }) => {
        if (!inputData) {
            throw new Error('Input data not found');
        }

        const reviewerAgent = mastra?.getAgent('contentReviewerAgent');
        if (!reviewerAgent) {
            throw new Error('Content Reviewer Agent not found');
        }

        const prompt = `Review and optimize the following ${inputData.contentType} about "${inputData.topic}":

Content:
${inputData.contentDraft}

${inputData.targetAudience ? `Target Audience: ${inputData.targetAudience}` : ''}
${inputData.tone ? `Tone: ${inputData.tone}` : ''}

Please optimize for SEO, readability, and overall quality. Ensure the content is engaging and valuable to readers.`;

        const response = await reviewerAgent.streamVNext([
            { role: 'user', content: prompt }
        ]);

        let reviewResponse = '';
        for await (const chunk of response.textStream) {
            reviewResponse += chunk;
        }

        // In a real implementation, we would extract structured review data
        // For now, we'll simulate the review results
        return {
            ...inputData,
            contentReview: {
                optimizedContent: inputData.contentDraft,
                seoScore: 85,
                readabilityScore: 78,
                suggestions: [
                    'Add more specific examples',
                    'Include relevant keywords naturally',
                    'Break up long paragraphs for better readability'
                ],
                metadata: {
                    title: `${inputData.topic} - A Comprehensive Guide`,
                    description: `Learn everything you need to know about ${inputData.topic} in this detailed guide.`,
                    keywords: [inputData.topic, 'guide', 'best practices', ...inputData.researchData.keywords],
                }
            }
        };
    },
});

// Step 5: Prepare for publication
const preparePublicationStep = createStep({
    id: 'prepare-publication',
    description: 'Prepare the final content for publication',
    inputSchema: z.object({
        topic: z.string(),
        contentType: z.string(),
        targetAudience: z.string().optional(),
        tone: z.string().optional(),
        wordCount: z.number().optional(),
        researchData: z.object({
            overview: z.string(),
            keyPoints: z.array(z.string()),
            sources: z.array(z.object({
                title: z.string(),
                summary: z.string(),
                relevance: z.number(),
            })),
            keywords: z.array(z.string()),
        }),
        outline: z.object({
            title: z.string(),
            sections: z.array(z.object({
                heading: z.string(),
                subheadings: z.array(z.string()),
                keyPoints: z.array(z.string()),
            })),
            conclusionPoints: z.array(z.string()),
        }),
        contentDraft: z.string(),
        contentReview: z.object({
            optimizedContent: z.string(),
            seoScore: z.number(),
            readabilityScore: z.number(),
            suggestions: z.array(z.string()),
            metadata: z.object({
                title: z.string(),
                description: z.string(),
                keywords: z.array(z.string()),
            }),
        }),
    }),
    outputSchema: z.object({
        contentId: z.string(),
        finalContent: z.string(),
        metadata: z.object({
            title: z.string(),
            wordCount: z.number(),
            contentType: z.string(),
            targetAudience: z.string().optional(),
            description: z.string(),
            keywords: z.array(z.string()),
        }),
        workflowComplete: z.boolean(),
    }),
    execute: async ({ inputData, mastra }) => {
        if (!inputData) {
            throw new Error('Input data not found');
        }

        const publisherAgent = mastra?.getAgent('contentPublisherAgent');
        if (!publisherAgent) {
            throw new Error('Content Publisher Agent not found');
        }

        const prompt = `Prepare the following content for publication as a ${inputData.contentType}:

Title: ${inputData.contentReview.metadata.title}

Content:
${inputData.contentReview.optimizedContent}

Metadata:
Title: ${inputData.contentReview.metadata.title}
Description: ${inputData.contentReview.metadata.description}
Keywords: ${inputData.contentReview.metadata.keywords.join(', ')}

${inputData.targetAudience ? `Target Audience: ${inputData.targetAudience}` : ''}
Format the content appropriately for publication and generate any additional metadata needed.`;

        const response = await publisherAgent.streamVNext([
            { role: 'user', content: prompt }
        ]);

        let publicationResponse = '';
        for await (const chunk of response.textStream) {
            publicationResponse += chunk;
        }

        // Generate a content ID
        const contentId = `content-${Date.now()}`;

        return {
            contentId,
            finalContent: inputData.contentReview.optimizedContent,
            metadata: {
                title: inputData.contentReview.metadata.title,
                wordCount: inputData.contentReview.optimizedContent.split(' ').length,
                contentType: inputData.contentType,
                targetAudience: inputData.targetAudience,
                description: inputData.contentReview.metadata.description,
                keywords: inputData.contentReview.metadata.keywords,
            },
            workflowComplete: true,
        };
    },
});

// Create the main workflow
const contentCreationWorkflow = createWorkflow({
    id: 'content-creation-workflow',
    inputSchema: contentCreationInputSchema,
    outputSchema: z.object({
        contentId: z.string(),
        finalContent: z.string(),
        metadata: z.object({
            title: z.string(),
            wordCount: z.number(),
            contentType: z.string(),
            targetAudience: z.string().optional(),
            description: z.string(),
            keywords: z.array(z.string()),
        }),
        workflowComplete: z.boolean(),
    }),
})
    .then(researchStep)
    .then(outlineStep)
    .then(generateContentStep)
    .then(reviewContentStep)
    .then(preparePublicationStep);

contentCreationWorkflow.commit();

export { contentCreationWorkflow };