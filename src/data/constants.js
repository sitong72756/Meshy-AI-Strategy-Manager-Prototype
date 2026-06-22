export const STORAGE_KEY = 'meshy_strategies';

export const STATUS_OPTIONS = [
  'Draft',
  'Pending Review',
  'Running',
  'Expired',
  'Canceled strategy',
];

export const TARGET_AUDIENCE_OPTIONS = ['Individual', 'Team'];

export const SUBSCRIPTION_OPTIONS = ['Free', 'Pro', 'Studio'];

export const STRATEGY_FORM_OPTIONS = ['费用打折'];

function offsetISO(days, hours = 0) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(d.getHours() + hours, 0, 0, 0);
  return d.toISOString();
}

export function createMockStrategies() {
  return [
    {
      id: 'STR-10001',
      title: 'Summer Pro Sale',
      description: '50% off for new Pro users during summer.',
      reviewer: 'Alice Chen',
      projectName: 'Summer Campaign 2026',
      country: 'US',
      startTime: offsetISO(5),
      endTime: offsetISO(35),
      status: 'Running',
      creator: 'Bob Wang',
      targetAudience: 'Individual',
      subscriptionType: ['Free', 'Pro'],
      requireRSVP: false,
      showOnAccountPage: true,
      displayTitle: 'Upgrade to Pro Now!',
      displayMessage: 'Enjoy 50% off for the first month.',
      url: 'https://meshy.ai/pricing',
      activityForm: { type: 'Discount', cycle: 'Monthly', discountValue: 50 },
    },
    {
      id: 'STR-10002',
      title: 'Studio Annual Bundle',
      description: 'Team annual subscription discount for enterprise studios.',
      reviewer: 'David Kim',
      projectName: 'Enterprise Q3 Push',
      country: 'JP',
      startTime: offsetISO(10),
      endTime: offsetISO(100),
      status: 'Running',
      creator: 'Emily Liu',
      targetAudience: 'Team',
      subscriptionType: ['Studio'],
      requireRSVP: true,
      showOnAccountPage: true,
      displayTitle: 'Studio Annual Deal',
      displayMessage: 'Save 30% on annual Studio plans for teams.',
      url: 'https://meshy.ai/teams',
      activityForm: { type: 'Discount', cycle: 'Yearly', discountValue: 30 },
    },
    {
      id: 'STR-10003',
      title: 'EU Growth Promo',
      description: 'Limited-time upgrade incentive for free users in EU.',
      reviewer: 'Sarah Miller',
      projectName: 'EU Growth Initiative',
      country: 'DE',
      startTime: offsetISO(14),
      endTime: offsetISO(45),
      status: 'Pending Review',
      creator: 'Tom Zhang',
      targetAudience: 'Individual',
      subscriptionType: ['Free'],
      requireRSVP: false,
      showOnAccountPage: true,
      displayTitle: 'Special EU Offer',
      displayMessage: 'Upgrade today and save 20% on Pro.',
      url: 'https://meshy.ai/upgrade',
      activityForm: { type: 'Discount', cycle: 'Monthly', discountValue: 20 },
    },
    {
      id: 'STR-10004',
      title: 'Black Friday Preview',
      description: 'Draft strategy for upcoming Black Friday campaign.',
      reviewer: 'Alice Chen',
      projectName: 'Holiday 2026',
      country: 'US',
      startTime: offsetISO(20),
      endTime: offsetISO(50),
      status: 'Draft',
      creator: 'Bob Wang',
      targetAudience: 'Individual',
      subscriptionType: ['Pro', 'Studio'],
      requireRSVP: false,
      showOnAccountPage: true,
      displayTitle: 'Black Friday Early Access',
      displayMessage: 'Get notified when our biggest sale goes live.',
      url: 'https://meshy.ai/black-friday',
      activityForm: { type: 'Discount', cycle: 'Yearly', discountValue: 40 },
    },
    {
      id: 'STR-10005',
      title: 'APAC Team Launch',
      description: 'Regional launch promotion pending final approval.',
      reviewer: 'David Kim',
      projectName: 'APAC Expansion',
      country: 'SG',
      startTime: offsetISO(15),
      endTime: offsetISO(60),
      status: 'Pending Review',
      creator: 'Emily Liu',
      targetAudience: 'Team',
      subscriptionType: ['Pro'],
      requireRSVP: true,
      showOnAccountPage: true,
      displayTitle: 'Welcome to Meshy APAC',
      displayMessage: 'Exclusive 25% off for new team accounts.',
      url: 'https://meshy.ai/apac',
      activityForm: { type: 'Discount', cycle: 'Monthly', discountValue: 25 },
    },
  ];
}

export function createEmptyStrategy() {
  return {
    id: '',
    title: '',
    description: '',
    reviewer: '',
    projectName: '',
    country: '',
    startTime: '',
    endTime: '',
    status: 'Draft',
    creator: '',
    targetAudience: 'Individual',
    subscriptionType: [],
    requireRSVP: false,
    showOnAccountPage: false,
    displayTitle: '',
    displayMessage: '',
    url: '',
    activityForm: {
      type: 'Discount',
      cycle: 'Monthly',
      discountValue: 0,
    },
  };
}

export function generateStrategyId() {
  return `STR-${Date.now()}`;
}
