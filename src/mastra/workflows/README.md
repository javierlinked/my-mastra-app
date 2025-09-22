# Content Creation Workflow

This workflow automates the entire content creation process, from research to publication-ready content.

## Overview

The Content Creation Workflow is designed to help teams efficiently produce high-quality content by automating the research, writing, review, and publishing processes. It leverages multiple specialized AI agents to handle different aspects of content creation.

## Workflow Steps

1. **Research**: Gathers comprehensive information about the topic
2. **Outline Creation**: Structures the content logically
3. **Content Generation**: Writes the full content based on the outline
4. **Review & Optimization**: Analyzes and improves the content for SEO and readability
5. **Publication Preparation**: Formats the content for the target platform

## Supported Content Types

- Blog posts
- Social media posts
- Email newsletters
- Whitepapers
- Reports

## Usage

To use the Content Creation Workflow, you need to provide:

- **Topic**: The subject of the content
- **Content Type**: The format (blog-post, social-media-post, etc.)
- **Target Audience**: Who the content is for (optional)
- **Tone**: The desired writing style (optional)
- **Word Count**: Target length (optional)

## Agents

This workflow uses the following specialized agents:

- **Content Research Agent**: Gathers information about topics
- **Content Creator Agent**: Writes content based on research and outlines
- **Content Reviewer Agent**: Reviews and optimizes content for quality
- **Content Publisher Agent**: Prepares content for publication

## Testing

To test the workflow:

1. Start the Mastra server: `npm run dev`
2. Run the test script: `npm run test-content` (from the root directory)

The workflow will be available through the Mastra admin interface at http://localhost:4111