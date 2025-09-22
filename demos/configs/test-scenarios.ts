export const customerSupportScenarios = {
    billingIssue: {
        ticketId: 'TICKET-BILLING-001',
        customerEmail: 'frustrated@customer.com',
        customerName: 'Frustrated Customer',
        ticketContent: 'I was charged twice for my subscription! This is urgent, I need immediate refund!',
        customerHistory: 'Premium customer, 2 years subscription'
    },

    technicalIssue: {
        ticketId: 'TICKET-TECH-001',
        customerEmail: 'developer@company.com',
        customerName: 'Tech Developer',
        ticketContent: 'Critical API failure in production. Error 500 on all endpoints. System completely down!',
        customerHistory: 'Enterprise client, mission-critical usage'
    },

    accountQuestion: {
        ticketId: 'TICKET-ACCOUNT-001',
        customerEmail: 'newbie@example.com',
        customerName: 'New User',
        ticketContent: 'Hi! I forgot my password and cannot log in. Can you help me reset it?',
        customerHistory: 'New customer, registered yesterday'
    }
};

export const weatherScenarios = {
    buenosaires: 'Buenos Aires',
    barcelona: 'Barcelona',
    newYork: 'New York',
    tokyo: 'Tokyo'
};

export const contentCreationScenarios = {
    blogPost: {
        topic: 'Sustainable Energy Solutions',
        contentType: 'blog-post' as const,
        targetAudience: 'Environmentally conscious consumers',
        tone: 'educational',
        wordCount: 800
    },

    socialMedia: {
        topic: 'AI and Machine Learning Trends',
        contentType: 'social-media-post' as const,
        targetAudience: 'Tech professionals',
        tone: 'engaging',
        wordCount: 150
    },

    newsletter: {
        topic: 'Monthly Industry Update',
        contentType: 'email-newsletter' as const,
        targetAudience: 'Subscribers',
        tone: 'friendly',
        wordCount: 600
    }
};