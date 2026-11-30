// Public world names and destinations come from https://www.snrglabs.com/.
// Asset discussion prompts and commissioning gates are proposals for the meeting.
export const worlds = [
  [
    'Speed to Lead',
    'Service',
    'Lead response and follow-up for teams handling inbound demand.',
    '/speed-to-lead',
  ],
  [
    'Business Infrastructure',
    'Service',
    'Operating systems and processes for business owners.',
    '/worlds/business-infrastructure',
  ],
  [
    'Aeon',
    'AI product',
    'Business intelligence and automation under development. Plan for human routing during a pilot.',
    '/worlds/aeon',
  ],
  [
    'Telephony',
    'Infrastructure',
    'Calling software, servers and setup for sales operations.',
    '/worlds/telephony',
  ],
  [
    'The Sales Floor',
    'Team',
    'A staffed sales operation for businesses that need people to handle calls.',
    '/worlds/sales-floor',
  ],
  [
    'Amazon FBM',
    'Product',
    'Merchant-fulfilled Amazon business setup.',
    '/amazon-fbm',
  ],
  [
    'Vulpine',
    'Company',
    'Cabinet and finish supply for multifamily builders.',
    '/worlds/vulpine',
  ],
  [
    'Get Legal',
    'Service',
    'Business formation and setup support.',
    '/worlds/get-legal',
  ],
  [
    'The Academy',
    'Education',
    'Practical skills education for people building a livelihood.',
    'https://academy.snrglabs.com',
  ],
  [
    'Signature Apps',
    'Strategic partner',
    'Independent software and app development partner with capital capacity. Participation and budget are open for discussion.',
    'https://sigappco.com',
  ],
  [
    'Atom',
    'Early access',
    'Atomic arbitrage technology presented through an early-access experience.',
    '/atom',
  ],
  [
    'NGCG',
    'Strategic partner',
    'New Generation Consumer Group, Inc. Independent strategic partner with capital capacity. Distribution and funding roles are open for discussion.',
    'https://ngcg.us',
  ],
].map(([name, kind, detail, path]) => ({
  name,
  kind,
  detail,
  url: new URL(path, 'https://www.snrglabs.com').href,
}))

export const assets = [
  [
    'Spare Hours',
    'Which readers of the spare-time income guides would benefit from a next-step conversation?',
  ],
  [
    'Owner Practice',
    'Which owner decision should the first exercise help someone make?',
  ],
  [
    'Parcel Method',
    'Which fulfillment question would make a useful entry point for a merchant?',
  ],
  [
    'Service Standard',
    'Which service delivery problem should a visitor be able to assess?',
  ],
  [
    'Quick Earnings',
    'Which free guide should a reader receive first, and how should they opt in to a follow-up?',
  ],
  [
    'Empire Builder',
    'Which stage of building a business should the first offer address?',
  ],
  [
    'ATOM Simulator',
    'What should a visitor learn from a simulation before requesting an early-access conversation?',
  ],
  [
    'Delta Relay',
    'What user need should the first Delta Relay campaign address, and who can receive the inquiry?',
  ],
  [
    'Delta Relay Playbook',
    'Which practical step should a reader take after working through the playbook?',
  ],
  [
    'ATOM Playbook',
    'Which concept should the guide teach before inviting the reader to explore ATOM?',
  ],
].map(([name, prompt]) => ({ name, prompt }))

export const gates = [
  {
    title: 'Commission the asset',
    description:
      'Choose the first property and make its free offer deliverable.',
    tasks: [
      [
        'offer',
        'Agree on brand, audience and offer',
        'Record the asset name, intended reader and exact promise in the roundtable.',
      ],
      [
        'delivery',
        'Test the visitor journey',
        'Open the landing page on a phone, submit the form with consent, and confirm the guide or tool arrives.',
      ],
      [
        'routing',
        'Prove the commercial handoff',
        'Send a test inquiry to the selected world. Have the receiving lead acknowledge it and record the next step.',
      ],
      [
        'tracking',
        'Verify consent and attribution',
        'Check the privacy copy, unsubscribe path and campaign source from first click through the handoff.',
      ],
    ],
  },
  {
    title: 'Activate the campaign',
    description:
      'Launch a bounded test after the receiving team and budget owner agree.',
    tasks: [
      [
        'creative',
        'Approve the channel and creative',
        'Match one message and call to action to the selected audience. Confirm where the campaign will run.',
      ],
      [
        'spend',
        'Authorize the test separately',
        'Record the actual approval, spending limit and stop condition with the budget owner before buying media.',
      ],
      [
        'activate',
        'Release and check the first inquiry',
        'Publish the agreed campaign and have a person verify the first real handoff.',
      ],
    ],
  },
  {
    title: 'Review and decide',
    description:
      'Connect campaign spend to opportunities the receiving team accepts.',
    tasks: [
      [
        'scorecard',
        'Reconcile the campaign record',
        'Marketing reports spend, visits and inquiries. Sales records accepted opportunities, reasons for decline and next steps.',
      ],
      [
        'review',
        'Hold the review',
        'Compare spend per accepted opportunity with the agreed ceiling. If none were accepted, leave the unit cost undefined.',
      ],
      [
        'next',
        'Choose the next action',
        'Record whether to continue, revise or pause, who owns the next move and when the group will review it.',
      ],
    ],
  },
]

export const curriculum = [
  [
    'Direct the work',
    'Turn a business need into a brief. Give an agent context and acceptance criteria, inspect its output and revise it.',
  ],
  [
    'Build the application',
    'Use Git and GitHub to track changes. Connect a frontend to a database and implement sign-in, roles and permissions.',
  ],
  [
    'Operate the infrastructure',
    'Set up a server, connect over SSH, deploy an agent, manage credentials and check API health.',
  ],
  [
    'Release and recover',
    'Preview a change, test the live workflow, monitor logs and rehearse a rollback before teaching someone else the process.',
  ],
]

export const topics = [
  [
    'brand',
    'Branding',
    'Whose name should lead, and who needs to approve the copy?',
  ],
  ['audience', 'Target audience', 'Which buyer, at what moment of need?'],
  ['offer', 'Free offer', 'What can the visitor use immediately?'],
  [
    'channel',
    'Distribution',
    'Which channel will reach this audience, and who controls it?',
  ],
  [
    'handoff',
    'Commercial handoff',
    'What qualifies an inquiry, and what happens after someone asks for help?',
  ],
]
export const scenarios = ['Focused pilot', 'Channel comparison', 'Expansion']
export const costs = [
  'Creative & offer production',
  'Campaign distribution',
  'Handoff & operations',
  'Measurement & review',
]
export const film = null // When approved, set { src: '/briefing.mp4', captions: '/briefing.vtt' }.
