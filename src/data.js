export const executiveKPIs = [
  { label: 'Booking Conversion', value: '4.2%', change: '+0.5%', isPositive: true },
  { label: 'Customer Satisfaction', value: '4.8/5', change: '+0.2', isPositive: true },
  { label: 'Repeat Booking Rate', value: '28%', change: '+2.1%', isPositive: true },
  { label: 'Refund Resolution', value: '1.2 days', change: '-0.5 days', isPositive: true },
  { label: 'Recommendation Clicks', value: '42%', change: '+5.4%', isPositive: true },
];

export const sentimentData = [
  { name: 'Jan', Positive: 65, Neutral: 20, Negative: 15 },
  { name: 'Feb', Positive: 68, Neutral: 19, Negative: 13 },
  { name: 'Mar', Positive: 72, Neutral: 18, Negative: 10 },
  { name: 'Apr', Positive: 75, Neutral: 15, Negative: 10 },
  { name: 'May', Positive: 82, Neutral: 12, Negative: 6 },
];

export const complaintCategories = [
  { name: 'Hidden Fees', value: 35 },
  { name: 'Refund Delays', value: 30 },
  { name: 'Support Wait Time', value: 20 },
  { name: 'Search Overload', value: 15 },
];

export const funnelData = [
  { name: 'Search', value: 100000 },
  { name: 'Comparison', value: 65000 },
  { name: 'Cart/Checkout', value: 25000 },
  { name: 'Booking Complete', value: 8500 },
];

export const personalizationData = [
  { name: 'Jan', AI_Recommended: 1200, Standard: 3100 },
  { name: 'Feb', AI_Recommended: 1500, Standard: 2900 },
  { name: 'Mar', AI_Recommended: 2100, Standard: 2800 },
  { name: 'Apr', AI_Recommended: 2800, Standard: 2600 },
  { name: 'May', AI_Recommended: 3600, Standard: 2400 },
];

// --- ADVANCED RESOLUTION CENTER DATA ---

export const resolutionIssues = [
  {
    id: 'issue-1',
    category: 'Hidden Fees / Pricing Transparency',
    severity: 'High',
    volume: 12450,
    trend: '+12% this month',
    description: 'Users feel deceived when final prices jump significantly at the checkout stage due to taxes and resort fees.',
    reviews: [
      { id: 'r1', user: 'Sarah J.', text: 'Thought I found a great deal for $120/night. Got to checkout and it was $185 with taxes and "resort fees". Absolute scam feeling.', date: '2 hours ago', sentiment: -0.9 },
      { id: 'r2', user: 'Mike T.', text: 'Why can\'t you just show the full price upfront? Wasted 20 minutes comparing hotels only to realize the prices were completely misleading.', date: '4 hours ago', sentiment: -0.85 },
      { id: 'r3', user: 'Elena P.', text: 'The price literally changed while I was typing my credit card. Disgusting practice.', date: '1 day ago', sentiment: -0.95 },
    ],
    solutions: [
      { id: 's1', title: 'Upfront Pricing Toggle', desc: 'Add a prominent toggle on search results: "Show total price including taxes & fees".', impact: 'High', effort: 'Low' },
      { id: 's2', title: 'Fee Breakdown Tooltip', desc: 'Introduce an interactive hover-state breakdown of all fees early in the funnel.', impact: 'Medium', effort: 'Low' },
      { id: 's3', title: 'Price Lock Feature', desc: 'Guarantee the viewed price for 15 minutes to reduce anxiety during the cart phase.', impact: 'High', effort: 'High' }
    ]
  },
  {
    id: 'issue-2',
    category: 'Refund & Cancellation Confusion',
    severity: 'Medium',
    volume: 8300,
    trend: '-5% this month',
    description: 'Customers are unable to track their refund status and get frustrated navigating the cancellation policies.',
    reviews: [
      { id: 'r4', user: 'David W.', text: 'Cancelled my flight 2 weeks ago. Still no refund, and nowhere on the app tells me the status. Had to call support.', date: '3 hours ago', sentiment: -0.8 },
      { id: 'r5', user: 'Amanda C.', text: 'The cancellation policy was buried in the fine print. I thought I had free cancellation but I only got Expedia credits.', date: '12 hours ago', sentiment: -0.75 },
    ],
    solutions: [
      { id: 's4', title: 'Visual Refund Tracker', desc: 'Deploy a "Domino\'s Pizza Tracker" style visual progress bar for refunds in the user profile.', impact: 'High', effort: 'Medium' },
      { id: 's5', title: 'Policy Summarizer AI', desc: 'Use AI to generate a 3-bullet point summary of the exact cancellation policy before the booking button.', impact: 'High', effort: 'Low' }
    ]
  },
  {
    id: 'issue-3',
    category: 'Search Overload / Decision Fatigue',
    severity: 'Low',
    volume: 5200,
    trend: '+2% this month',
    description: 'Users are overwhelmed by too many similar options and drop off before making a decision.',
    reviews: [
      { id: 'r6', user: 'Chris B.', text: 'Too many hotels in Vegas. I scrolled for an hour, got overwhelmed, and just closed the app.', date: '1 day ago', sentiment: -0.6 },
      { id: 'r7', user: 'Jessica L.', text: 'The filters are okay, but I wish it just told me which 3 hotels are best for a family of 4 near the beach.', date: '2 days ago', sentiment: -0.5 },
    ],
    solutions: [
      { id: 's6', title: 'AI Curated "Top 3" Bundles', desc: 'Inject an AI-generated "Expedia Recommends" banner showing only 3 highly tailored options based on past behavior.', impact: 'High', effort: 'High' },
      { id: 's7', title: 'Match Score UI', desc: 'Add a "% Match" badge to listings indicating how well it fits their specific search parameters.', impact: 'Medium', effort: 'Medium' }
    ]
  }
];

// --- POSITIVE HIGHLIGHTS DATA ---

export const positiveStrengths = [
  {
    id: 'strength-1',
    feature: 'One Key Loyalty Rewards',
    customerValue: 'Encourages repeat bookings across flights, hotels, and cars.',
    businessImpact: 'Improved retention & LTV',
    sentimentScore: 98,
    reviews: [
      { user: 'Thomas K.', text: 'I love that I can earn points on a flight and use them for my hotel on the same trip. Makes sticking with Expedia a no-brainer.' },
      { user: 'Maria S.', text: 'The VIP access hotels are fantastic. Getting a room upgrade just for being a member is such a great feeling.' }
    ],
    icon: 'Star'
  },
  {
    id: 'strength-2',
    feature: 'Package Deals (Flight + Hotel)',
    customerValue: 'Significant cost savings and simplified booking.',
    businessImpact: 'Increased cart value & conversion',
    sentimentScore: 94,
    reviews: [
      { user: 'Robert D.', text: 'Booking my flight and hotel together saved me over $300. Plus, I don\'t have to manage two different confirmation numbers.' },
      { user: 'Linda M.', text: 'So much easier to just buy the bundle. I always look for the "Bundle and Save" badge now.' }
    ],
    icon: 'Package'
  },
  {
    id: 'strength-3',
    feature: 'Price Tracking & Protection',
    customerValue: 'Builds immense booking confidence.',
    businessImpact: 'Increased trust & early bookings',
    sentimentScore: 91,
    reviews: [
      { user: 'James C.', text: 'The price drop protection gives me peace of mind. I book months in advance knowing if it drops, I get the difference back.' },
      { user: 'Patricia L.', text: 'The app notified me when prices were lowest for my route to Hawaii. Ended up booking immediately!' }
    ],
    icon: 'TrendingDown'
  }
];

// --- PRODUCT ENHANCEMENT ANALYSIS DATA ---

export const enhancementRoadmap = [
  { id: 'e1', feature: 'Upfront Pricing Toggle', status: 'Rolled Out', progress: 100, impact: '+8% Conversion', phase: 'Launch' },
  { id: 'e2', feature: 'AI Cancellation Summarizer', status: 'A/B Testing', progress: 75, impact: '-15% Support Calls', phase: 'Testing' },
  { id: 'e3', feature: 'Visual Refund Tracker', status: 'In Development', progress: 40, impact: '+12% CSAT', phase: 'Build' },
  { id: 'e4', feature: 'AI Curated "Top 3" Bundles', status: 'Prototyping', progress: 15, impact: '+5% Rev/User', phase: 'Design' },
];

export const roiMatrix = [
  { name: 'Upfront Pricing', effort: 20, impact: 90, category: 'Quick Win' },
  { name: 'AI Summarizer', effort: 40, impact: 80, category: 'Major Project' },
  { name: 'Refund Tracker', effort: 60, impact: 85, category: 'Major Project' },
  { name: 'Top 3 Bundles', effort: 85, impact: 95, category: 'Strategic Initiative' },
  { name: 'Match Score UI', effort: 50, impact: 60, category: 'Fill In' },
  { name: 'Price Lock (15m)', effort: 90, impact: 70, category: 'Thankless Task' }
];
