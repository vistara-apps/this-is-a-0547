export const mockServices = [
  {
    serviceId: '1',
    creatorId: 'creator1',
    name: 'AI Content Generator',
    description: 'Generate high-quality content for blogs, social media, and marketing materials',
    pricingModel: 'per-request',
    unitPrice: 0.05,
    category: 'Content',
    aiModel: 'GPT-4',
    createdAt: '2024-01-15',
    rating: 4.8,
    usageCount: 1250,
    creator: {
      username: 'ContentPro',
      avatar: '👨‍💻'
    }
  },
  {
    serviceId: '2',
    creatorId: 'creator2',
    name: 'Smart Image Generator',
    description: 'Create stunning AI-generated images for any purpose',
    pricingModel: 'per-token',
    unitPrice: 0.02,
    category: 'Visual',
    aiModel: 'DALL-E 3',
    createdAt: '2024-01-12',
    rating: 4.9,
    usageCount: 890,
    creator: {
      username: 'VisualAI',
      avatar: '🎨'
    }
  },
  {
    serviceId: '3',
    creatorId: 'creator3',
    name: 'Data Analyzer Pro',
    description: 'Advanced data analysis and insights generation',
    pricingModel: 'per-request',
    unitPrice: 0.10,
    category: 'Analytics',
    aiModel: 'Custom Model',
    createdAt: '2024-01-10',
    rating: 4.7,
    usageCount: 567,
    creator: {
      username: 'DataGuru',
      avatar: '📊'
    }
  },
  {
    serviceId: '4',
    creatorId: 'creator4',
    name: 'Code Assistant',
    description: 'AI-powered code generation and debugging assistance',
    pricingModel: 'per-request',
    unitPrice: 0.08,
    category: 'Development',
    aiModel: 'Codex',
    createdAt: '2024-01-08',
    rating: 4.6,
    usageCount: 723,
    creator: {
      username: 'CodeMaster',
      avatar: '⚡'
    }
  }
];

export const mockBundles = [
  {
    bundleId: '1',
    creatorId: 'creator1',
    name: 'Content Creator Suite',
    description: 'Complete content creation toolkit',
    services: ['1', '2'],
    price: 0.12,
    discount: 20,
    creator: {
      username: 'ContentPro',
      avatar: '👨‍💻'
    }
  },
  {
    bundleId: '2',
    creatorId: 'creator3',
    name: 'Business Intelligence Pack',
    description: 'Advanced analytics and insights',
    services: ['3', '4'],
    price: 0.15,
    discount: 15,
    creator: {
      username: 'DataGuru',
      avatar: '📊'
    }
  }
];