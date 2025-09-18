# 📊 Customer Support Workflow - Visual Guide

**Part of**: Mastra Multi-Agent Business Automation  
**Author**: @javierlinked  
**Framework**: Mastra v0.11.2 with AI SDK v2

## 🎯 How to Use the Customer Support Workflow

### Method 1: Using the Demo Script

```bash
# Terminal 1: Start the Mastra server
pnpm run dev
# Or with npm: npm run dev

# Terminal 2: Run the demo
cd tests && pnpm exec tsx demo.ts
# Or with npm: cd tests && npx tsx demo.ts
```

### Method 2: Custom Usage

```typescript
import { mastra } from './src/mastra/index';

const ticket = {
    ticketId: 'YOUR-TICKET-ID',
    customerEmail: 'customer@example.com',
    customerName: 'Customer Name',
    ticketContent: 'Describe the customer issue here...',
    customerHistory: 'Any relevant customer background...'
};

const result = await mastra.getWorkflow('customerSupportWorkflow')?.execute({
    inputData: ticket
});
```

---

## 🔄 Workflow Steps Breakdown

```
📩 CUSTOMER TICKET ARRIVES
│
▼
┌─────────────────────────────────────┐
│     🤖 STEP 1: TICKET ANALYSIS      │
├─────────────────────────────────────┤
│ Agent: Ticket Analyzer Agent        │
│ Tool:  Ticket Analyzer Tool         │
│                                     │
│ ➤ Analyzes sentiment (😠😐😊)       │
│ ➤ Determines urgency (🟢🟡🔴⚡)      │
│ ➤ Categorizes issue type            │
│ ➤ Extracts keywords                 │
│ ➤ Estimates resolution time         │
└─────────────────────────────────────┘
│
▼
┌─────────────────────────────────────┐
│   📧 STEP 2: ACKNOWLEDGMENT EMAIL   │
├─────────────────────────────────────┤
│ Agent: Email Agent                  │
│ Tool:  Email Tool                   │
│                                     │
│ ➤ Sends immediate confirmation      │
│ ➤ Uses appropriate urgency level    │
│ ➤ Includes ticket reference         │
│ ➤ Sets customer expectations        │
└─────────────────────────────────────┘
│
▼
┌─────────────────────────────────────┐
│  🔍 STEP 3: KNOWLEDGE BASE SEARCH   │
├─────────────────────────────────────┤
│ Agent: Knowledge Base Agent         │
│ Tool:  Knowledge Base Tool          │
│                                     │
│ ➤ Searches relevant articles        │
│ ➤ Ranks by relevance score          │
│ ➤ Finds step-by-step solutions      │
│ ➤ Checks solution quality           │
└─────────────────────────────────────┘
│
▼
┌─────────────────────────────────────┐
│      🎯 STEP 4: RESOLUTION          │
├─────────────────────────────────────┤
│ Agent: Email Agent                  │
│ Tool:  Email Tool                   │
│                                     │
│        Decision Logic:              │
│                                     │
│  ✅ Solution Found & High Quality   │
│      → Send Solution Email          │
│                                     │
│  ❌ No Solution or Low Quality      │
│      → Send Escalation Email        │
│                                     │
│  🚨 Critical Urgency                │
│      → Always Escalate              │
└─────────────────────────────────────┘
│
▼
🎉 WORKFLOW COMPLETE
```

---

## 🎭 Different Scenarios & Outcomes

### Scenario A: 💰 Billing Issue (High Success Rate)
```
Input: "I was charged twice this month!"
│
├─ Analysis: Negative sentiment, High urgency, Billing category
├─ Acknowledgment: "HIGH PRIORITY" email sent
├─ Knowledge Base: Finds "Billing Cycle and Payment Methods"  
└─ Resolution: ✅ Solution email with refund process
```

### Scenario B: 🔧 Technical Problem (May Escalate)
```
Input: "API returning 500 errors in production!"
│
├─ Analysis: Neutral sentiment, Critical urgency, Technical category
├─ Acknowledgment: "URGENT" email sent immediately  
├─ Knowledge Base: Finds "Common API Error Codes"
└─ Resolution: ⚠️ Escalation email (too critical for automated solution)
```

### Scenario C: 🔑 Password Reset (Quick Resolution)
```
Input: "I forgot my password, can you help?"
│
├─ Analysis: Neutral sentiment, Medium urgency, Account category
├─ Acknowledgment: Standard confirmation email
├─ Knowledge Base: Finds "How to Reset Your Password"
└─ Resolution: ✅ Solution email with step-by-step guide
```

---

## 🚦 Decision Matrix

| Urgency Level | Solution Quality | Outcome |
|--------------|------------------|---------|
| 🟢 Low | High | ✅ Send Solution |
| 🟡 Medium | High | ✅ Send Solution |
| 🔴 High | High | ✅ Send Solution |
| ⚡ Critical | Any | ⚠️ Always Escalate |
| Any | Low | ⚠️ Escalate |
| Any | None Found | ⚠️ Escalate |

---

## 📧 Email Templates Used

1. **Acknowledgment Email**
   - Confirms ticket receipt
   - Sets expectations based on urgency
   - Includes ticket number for tracking

2. **Solution Email**
   - Provides step-by-step resolution
   - References knowledge base articles
   - Offers follow-up support

3. **Escalation Email**  
   - Explains escalation reason
   - Commits to senior specialist review
   - Provides priority contact information

---

## 🧪 Testing Commands

```bash
# Run just the customer support demo
cd tests && pnpm exec tsx -e "
import { mastra } from '../src/mastra/index';

const ticket = {
    ticketId: 'TEST-001',
    customerEmail: 'test@example.com',
    customerName: 'Test Customer',
    ticketContent: 'I need help with billing',
    customerHistory: 'New customer'
};

mastra.getWorkflow('customerSupportWorkflow')?.execute({inputData: ticket})
  .then(result => console.log('Result:', result))
  .catch(console.error);
"

# Or with npm: cd tests && npx tsx -e "..."
```

---

## 📈 Monitoring Workflow Success

The workflow returns a result object with:

```typescript
{
    ticketId: string,
    resolution: {
        type: 'solved' | 'escalated',
        solutionEmail?: { emailId, subject, status, sentAt },
        escalationReason?: string
    },
    workflowComplete: boolean
}
```

**Success Indicators:**
- ✅ `resolution.type === 'solved'` → Automated resolution
- ⚠️ `resolution.type === 'escalated'` → Human intervention needed
- 🎯 `workflowComplete === true` → Process finished successfully

---

## 📚 Related Documentation

- 📖 **[README.md](./README.md)** - Full project overview, setup, and architecture

---

*Last updated: September 9, 2025*  
*Part of: Mastra Multi-Agent Business Automation*  
*Maintained by: @javierlinked*

---

# 📝 Content Creation Workflow - Visual Guide

**Part of**: Mastra Multi-Agent Business Automation  
**Author**: Generated Documentation  
**Framework**: Mastra v0.15.3 with AI SDK v2

## 🎯 How to Use the Content Creation Workflow

### Method 1: Using the Test Script

```bash
# Terminal 1: Start the Mastra server
pnpm run dev
# Or with npm: npm run dev

# Terminal 2: Run the content workflow test
pnpm exec tsx test-content-workflow.ts
# Or with npm: npx tsx test-content-workflow.ts
```

### Method 2: Custom Usage

```typescript
import { mastra } from './src/mastra/index';

const contentRequest = {
    topic: 'Your Content Topic',
    contentType: 'blog-post', // or 'social-media-post', 'email-newsletter', 'whitepaper', 'report'
    targetAudience: 'Your Target Audience',
    tone: 'professional', // or 'casual', 'technical', etc.
    wordCount: 1000
};

// Workflows must be executed through the Mastra server
// See workflow-demo.js for examples of how to call workflows via HTTP
```

---

## 🔄 Workflow Steps Breakdown

```
📝 CONTENT REQUEST RECEIVED
│
▼
┌─────────────────────────────────────┐
│      🔍 STEP 1: RESEARCH TOPIC      │
├─────────────────────────────────────┤
│ Agent: Content Research Agent       │
│ Tool:  Research Tool                │
│                                     │
│ ➤ Gathers comprehensive information │
│ ➤ Identifies key points             │
│ ➤ Extracts relevant keywords        │
│ ➤ Finds authoritative sources       │
└─────────────────────────────────────┘
│
▼
┌─────────────────────────────────────┐
│     📋 STEP 2: CREATE OUTLINE       │
├─────────────────────────────────────┤
│ Agent: Content Creator Agent        │
│                                     │
│ ➤ Structures content logically      │
│ ➤ Defines sections and headings     │
│ ➤ Plans key points for each section │
│ ➤ Creates compelling introduction   │
└─────────────────────────────────────┘
│
▼
┌─────────────────────────────────────┐
│   ✍️ STEP 3: GENERATE CONTENT       │
├─────────────────────────────────────┤
│ Agent: Content Creator Agent        │
│                                     │
│ ➤ Writes content based on outline   │
│ ➤ Maintains consistent tone         │
│ ➤ Incorporates research findings    │
│ ➤ Ensures proper structure          │
└─────────────────────────────────────┘
│
▼
┌─────────────────────────────────────┐
│   🔍 STEP 4: REVIEW & OPTIMIZE      │
├─────────────────────────────────────┤
│ Agent: Content Reviewer Agent       │
│ Tool:  Content Review Tool          │
│                                     │
│ ➤ Analyzes for SEO optimization     │
│ ➤ Checks readability and flow       │
│ ➤ Provides improvement suggestions  │
│ ➤ Optimizes for target audience     │
└─────────────────────────────────────┘
│
▼
┌─────────────────────────────────────┐
│   📤 STEP 5: PREPARE PUBLICATION    │
├─────────────────────────────────────┤
│ Agent: Content Publisher Agent      │
│                                     │
│ ➤ Formats content for publication   │
│ ➤ Generates metadata and tags       │
│ ➤ Creates compelling titles         │
│ ➤ Optimizes for specific platforms  │
└─────────────────────────────────────┘
│
▼
🎉 WORKFLOW COMPLETE
```

---

## 🎯 Content Creation Scenarios

### Scenario A: 📊 Business Blog Post
```
Input: Topic: "Data Analytics Trends 2025"
Content Type: "blog-post"
Target Audience: "Business Executives"
Tone: "Professional"

Workflow Result:
├─ Research: Comprehensive industry analysis
├─ Outline: Executive-focused structure
├─ Content: 1200-word professional article
├─ Review: SEO optimized for business terms
└─ Publish: Ready for company blog platform
```

### Scenario B: 📱 Social Media Content
```
Input: Topic: "New Product Launch"
Content Type: "social-media-post"
Target Audience: "Tech Enthusiasts"
Tone: "Exciting"

Workflow Result:
├─ Research: Product features and benefits
├─ Outline: Engaging post structure
├─ Content: Concise, emoji-rich social post
├─ Review: Optimized for engagement
└─ Publish: Formatted for Twitter/LinkedIn
```

### Scenario C: 📧 Newsletter Article
```
Input: Topic: "Monthly Industry Update"
Content Type: "email-newsletter"
Target Audience: "Subscribers"
Tone: "Friendly"

Workflow Result:
├─ Research: Latest industry developments
├─ Outline: Newsletter-friendly structure
├─ Content: Personalized email content
├─ Review: Optimized for email clients
└─ Publish: Ready for email marketing platform
```

---

## 🧪 Testing the Content Creation Workflow

```bash
# Run the content creation workflow test
cd tests && pnpm exec tsx test-content-workflow.ts
# Or with npm: cd tests && npx tsx test-content-workflow.ts
```

The workflow returns a result object with:

```typescript
{
    contentId: string,
    finalContent: string,
    metadata: {
        title: string,
        wordCount: number,
        contentType: string,
        targetAudience: string,
        description: string,
        keywords: string[]
    },
    workflowComplete: boolean
}
```

**Success Indicators:**
- ✅ `workflowComplete === true` → Content creation process finished
- 📝 `finalContent` → Generated content ready for use
- 🏷️ `metadata` → SEO and publishing information
- 🆔 `contentId` → Unique identifier for the content

---

## 📚 Related Documentation

- 📖 **[README.md](./README.md)** - Full project overview, setup, and architecture
- 🤖 **Content Research Agent** - Specialized agent for content research
- ✍️ **Content Creator Agent** - Specialized agent for content generation
- 🔍 **Content Reviewer Agent** - Specialized agent for content optimization
- 📤 **Content Publisher Agent** - Specialized agent for content formatting
