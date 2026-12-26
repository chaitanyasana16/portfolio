import { portfolioData } from '../data/portfolioData';

/**
 * Registers WebMCP tools with navigator.modelContext when supported by the browser.
 */
export function registerWebMcpTools() {
  if (typeof navigator === 'undefined') return;
  const modelContext = navigator.modelContext;
  if (!modelContext || typeof modelContext.registerTool !== 'function') return;

  const tools = [
    {
      name: 'list_portfolio_projects',
      description:
        'List Chaitanya Sana portfolio projects across Web, Cloud, DevOps, and Marketing, optionally filtered by category.',
      inputSchema: {
        type: 'object',
        properties: {
          category: {
            type: 'string',
            enum: ['All', 'Web', 'Cloud', 'DevOps', 'Marketing'],
            description: 'Optional category filter (defaults to All).',
          },
        },
      },
      execute: async ({ category = 'All' } = {}) => {
        const items =
          category === 'All'
            ? portfolioData.projects
            : portfolioData.projects.filter((p) => p.categories.includes(category));
        return {
          content: [{ type: 'text', text: JSON.stringify(items, null, 2) }],
        };
      },
    },
    {
      name: 'list_services',
      description:
        'List engineering, cloud, DevOps, and digital marketing services offered by Chaitanya Sana.',
      inputSchema: {
        type: 'object',
        properties: {},
      },
      execute: async () => ({
        content: [{ type: 'text', text: JSON.stringify(portfolioData.services, null, 2) }],
      }),
    },
    {
      name: 'get_contact_info',
      description:
        'Get Chaitanya Sana email address, location, availability, and social profile links.',
      inputSchema: {
        type: 'object',
        properties: {},
      },
      execute: async () => {
        const { profile } = portfolioData;
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(
                {
                  name: profile.name,
                  email: profile.contact.email,
                  location: profile.location,
                  availability: profile.availability,
                  github: profile.contact.github,
                  linkedin: profile.contact.linkedin,
                  instagram: profile.contact.instagram,
                },
                null,
                2
              ),
            },
          ],
        };
      },
    },
    {
      name: 'submit_contact_inquiry',
      description:
        'Submit a project or hiring inquiry to Chaitanya Sana via the portfolio Formspree endpoint.',
      inputSchema: {
        type: 'object',
        required: ['name', 'email', 'message'],
        properties: {
          name: { type: 'string', description: 'Sender full name' },
          email: { type: 'string', description: 'Sender email address' },
          service: {
            type: 'string',
            description: 'Requested service (e.g. Web Development, Cloud Projects)',
          },
          message: { type: 'string', description: 'Project details or message' },
        },
      },
      execute: async ({ name, email, service = 'General Inquiry', message }) => {
        const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
        if (!endpoint) {
          return {
            content: [
              {
                type: 'text',
                text: `Form endpoint not configured; please email ${portfolioData.profile.contact.email} directly.`,
              },
            ],
          };
        }
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, service, message }),
        });
        return {
          content: [
            {
              type: 'text',
              text: res.ok
                ? 'Inquiry submitted successfully to Chaitanya Sana.'
                : `Submission failed with HTTP ${res.status}.`,
            },
          ],
        };
      },
    },
  ];

  for (const tool of tools) {
    try {
      modelContext.registerTool(tool);
    } catch {
      // Ignore duplicate registration on hot reload
    }
  }
}
