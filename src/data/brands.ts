/**
 * Every brand on the site, in one place. Pages, the sitemap, llms.txt, schema
 * and the image scripts all read from here.
 *
 * Tiers set how much room a brand gets: 1 leads the homepage, 2 and 3 follow
 * and have their own page, 4 appears in the directory and links straight out.
 * Set `paused` to take a brand off the site without losing its entry.
 */
export const CATEGORIES = [
  'AI and developer tools',
  'Running a business',
  'Money and tax',
  'Health',
  'Law and compliance',
  'Building and property',
  'Trade and transport',
  'Sport and events',
  'Everyday life',
  'Learning and writing',
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface BrandStory {
  /** Page heading. */
  headline: string;
  intro: string;
  does: { title: string; text: string }[];
  audience: string;
  /** Marbling colours, strongest first. */
  inks: [string, string, string];
}

export interface Brand {
  slug: string;
  name: string;
  domain: string;
  /** The address the site settles on; most use www. */
  bare?: true;
  tier: 1 | 2 | 3 | 4;
  category: Category;
  line: string;
  paused?: true;
  story?: BrandStory;
}

const AI = 'AI and developer tools', BIZ = 'Running a business', FIN = 'Money and tax', HEALTH = 'Health', LAW = 'Law and compliance';
const PROP = 'Building and property', TRADE = 'Trade and transport', EVENTS = 'Sport and events', LIFE = 'Everyday life', LEARN = 'Learning and writing';

const b = (tier: 1 | 2 | 3 | 4, category: Category, name: string, domain: string, line: string, story?: BrandStory): Brand => ({
  slug: domain.split('.')[0], name, domain, tier, category, line, ...(story && { story }),
});

const ALL: Brand[] = [
  b(1, AI, 'OpenHelm', 'openhelm.ai', 'AI agents that grow and look after your product.', {
    headline: 'Agents that grow and look after your product',
    intro: 'OpenHelm gives a software product its own crew of AI agents. They write and publish its content, keep it visible in search, spot where users get stuck, fix bugs as they come in and answer customer email. Anything that matters waits for your approval.',
    does: [
      { title: 'Search growth', text: 'Keyword plans built on real search volumes, articles published to your own site, and indexing problems found and fixed.' },
      { title: 'Product care', text: 'Bug reports become reviewed fixes, and drop-off points in the product turn into suggestions.' },
      { title: 'Customer email', text: 'Incoming messages are sorted and answered, with the difficult ones passed to a person.' },
    ],
    audience: 'Founders and small product teams',
    inks: ['#C4483A', '#22223A', '#E9B9A6'],
  }),
  b(1, BIZ, 'Remery', 'remery.ai', 'AI customer support, retention and growth for online shops.', {
    headline: 'Customer relationships, looked after by AI',
    intro: 'Remery is an AI assistant for online shops and small businesses. It chats to visitors on the website, keeps in touch over WhatsApp after they buy, and brings in new customers through search.',
    does: [
      { title: 'Website chat', text: 'Answers product questions in the brand’s own voice and helps people choose.' },
      { title: 'WhatsApp marketing', text: 'Follow-ups, restock alerts and care tips, timed around each customer.' },
      { title: 'Search growth', text: 'Articles and pages planned around what shoppers look for.' },
    ],
    audience: 'Ecommerce brands and small businesses',
    inks: ['#1F66D1', '#0F9AA8', '#0E1B33'],
  }),
  b(1, EVENTS, 'Maindraw', 'maindraw.ai', 'Tournament software for professional tennis.', {
    headline: 'Everything off the court, run from one desk',
    intro: 'Maindraw runs the parts of a professional tennis tournament that happen away from the match: practice courts, player transport and prize money. It follows the ITF, ATP and WTA rules, and it’s free for players and coaches.',
    does: [
      { title: 'Practice courts', text: 'Bookings checked against warm-up, peak-hour and court-sharing rules, with the reason shown each time.' },
      { title: 'Player transport', text: 'Shuttle timetables and driver rotas that move with the order of play.' },
      { title: 'Prize money', text: 'Prizes calculated from results, approved once, paid out and receipted.' },
    ],
    audience: 'Tournament directors, organisers and supervisors',
    inks: ['#11623F', '#CDEB45', '#0B2A1E'],
  }),
  b(2, AI, 'ThreadCamp', 'threadcamp.com', 'The email API for AI agents.', {
    headline: 'A real email address for every AI agent',
    intro: 'ThreadCamp gives software agents inboxes they can use. One API creates the address, receives and sends mail, and forwards it on, with a person able to approve messages before they go.',
    does: [
      { title: 'Inboxes', text: 'Create an address in one call, with threads, attachments and labels.' },
      { title: 'Approvals', text: 'Choose per inbox whether an agent sends freely, asks first or lets you know.' },
      { title: 'Forwarding', text: 'Send mail for any address on your domain to an inbox, a webhook or a colleague.' },
    ],
    audience: 'Developers building with AI agents',
    inks: ['#5B7BF0', '#0C1226', '#B9C6FA'],
  }),
  b(2, AI, 'Helm7', 'helm7.com', 'Hosting, database, auth and storage on one bill.', {
    headline: 'Your whole app stack in one place',
    intro: 'Helm7 hosts an application and everything around it: Postgres, sign-in, file storage, scheduled jobs and domains. You can run it from a dashboard, a terminal or an AI agent, and see what a change will cost before you make it.',
    does: [
      { title: 'One platform', text: 'Services, databases, files and domains sit together and are billed together.' },
      { title: 'Prices up front', text: 'Every change shows its monthly cost and whether it can be undone.' },
      { title: 'Built for agents', text: 'The same controls work through a dashboard, an API or an AI assistant.' },
    ],
    audience: 'Developers and small software companies',
    inks: ['#2B7355', '#DDEBDD', '#12251C'],
  }),
  b(2, LIFE, 'Slothdom', 'slothdom.com', 'Sleep better, scroll less, look after a sloth.', {
    headline: 'Sleep better. Scroll less.',
    intro: 'Slothdom is a sleep tracker for iPhone with a small sloth in it. It blocks distracting apps at bedtime, wakes you gently inside a window you choose, and turns a good night into energy for your sloth.',
    does: [
      { title: 'Sleep tracking', text: 'How long you slept and an estimate of each stage, from the bedside table.' },
      { title: 'App blocking', text: 'Pauses the apps you pick while you wind down or need to concentrate.' },
      { title: 'A shared village', text: 'Compare habits with friends and dress up the sloth your sleep looks after.' },
    ],
    audience: 'Anyone who meant to be asleep an hour ago',
    inks: ['#5A6B33', '#D9A24A', '#2A2013'],
  }),
  b(2, FIN, 'Plenence', 'plenence.com', 'UK tax returns for individuals and trusts.', {
    headline: 'Your UK tax return, prepared for you',
    intro: 'Plenence reads the paperwork you already have, works out how UK tax affects you or your trust, and prepares the return. You check each figure, and each one links back to the document or rule behind it.',
    does: [
      { title: 'Personal returns', text: 'Plain questions, one at a time, with the tax worked out as you answer.' },
      { title: 'Trust returns', text: 'The SA900 prepared from the trust’s records, with a certificate for each beneficiary paid.' },
      { title: 'Financial planning', text: 'The same documents feed a picture of pensions, savings and inheritance tax.' },
    ],
    audience: 'UK taxpayers, families and trustees',
    inks: ['#1E5B4A', '#DB9E72', '#D5CDBD'],
  }),
  b(3, AI, 'Contextely', 'contextely.com', 'The company knowledge base your AI tools can read.', {
    headline: 'Company knowledge, for everyone allowed to see it',
    intro: 'Contextely keeps a company’s policies, projects and decisions in one place, then gives each person, and each of their AI tools, exactly the part they should see.',
    does: [
      { title: 'Private by default', text: 'Nothing is shared until someone chooses to share it, and they see the effect first.' },
      { title: 'Ready for AI', text: 'Claude, ChatGPT and other tools can search it with the same limits as the person asking.' },
      { title: 'Many views', text: 'The same records as a table, board, calendar, timeline or org chart.' },
    ],
    audience: 'Growing companies using AI at work',
    inks: ['#1F6B4B', '#A9CDB5', '#EDE6C8'],
  }),
  b(3, BIZ, 'Ledgeur', 'ledgeur.com', 'Meeting notes that never leave your machine.', {
    headline: 'Every meeting on the record, none of it on a server',
    intro: 'Ledgeur transcribes meetings and works out who said what, entirely on your own computer. It’s free and open source, and no bot joins the call.',
    does: [
      { title: 'Local transcription', text: 'The speech model runs on your machine, so the audio stays there.' },
      { title: 'Speaker names', text: 'Name a voice once and it’s recognised in later meetings.' },
      { title: 'No sign-up', text: 'Start recording straight away. An account only adds sync and agent access.' },
    ],
    audience: 'Anyone who’d rather not upload their conversations',
    inks: ['#2B62E3', '#F0A9B5', '#121A33'],
  }),
  b(3, BIZ, 'YawnMail', 'yawnmail.com', 'Your inbox as a short list of things to do.', {
    headline: 'Your inbox, as a short list of things to do',
    intro: 'YawnMail reads new Gmail messages and groups them into a prioritised list of tasks. Open one to see the emails behind it, then clear the lot at once.',
    does: [
      { title: 'A short list', text: 'Around thirty tasks at most, each with a line on what to do.' },
      { title: 'Snooze anything', text: 'Push a task or a single email to a better day.' },
      { title: 'Gmail stays put', text: 'Your address, labels and filters don’t change.' },
    ],
    audience: 'People with a busy Gmail inbox',
    inks: ['#E85F2C', '#F6D3B8', '#3A2230'],
  }),
  b(3, BIZ, 'GuardTwo', 'guardtwo.com', 'Cyber security for small businesses.', {
    headline: 'Cyber security for small businesses',
    intro: 'GuardTwo helps small teams protect the accounts, payments and systems they depend on. A free five-question check gives you a list of what to fix first.',
    does: [
      { title: 'The free check', text: 'Covers email, phishing, devices, backups and what to do when something goes wrong.' },
      { title: 'Website checks', text: 'See what your site exposes to the outside world.' },
      { title: 'Software protection', text: 'Scheduled checks, code scanning and access tests for apps you own.' },
    ],
    audience: 'Small businesses without a security team',
    inks: ['#33428F', '#0D1230', '#C7CEF2'],
  }),
  b(3, BIZ, 'PilotTwo', 'pilottwo.com', 'What-if planning for stock, cash and prices.', {
    headline: 'Test a decision before you make it',
    intro: 'PilotTwo simulates a business thousands of times to show what a reorder, a price change or a late shipment is likely to do to stock, profit and cash.',
    does: [
      { title: 'Stock', text: 'The odds of running out, and when to reorder each product.' },
      { title: 'Cash', text: 'A week-by-week range that includes orders, fees and fixed costs.' },
      { title: 'Prices', text: 'What a rise or a discount does to demand and margin.' },
    ],
    audience: 'Online shops and stock-based businesses',
    inks: ['#5561D8', '#E7A76B', '#D8DBF6'],
  }),
  b(3, BIZ, 'PilotThree', 'pilotthree.com', 'Demand forecasting for public services.', {
    headline: 'Plan public services for the demand that’s coming',
    intro: 'PilotThree forecasts calls, incidents or attendances as a range, compares them with the staff on the rota, and shows the days likely to fall short. It uses daily counts only, never personal data.',
    does: [
      { title: 'Forecasts as ranges', text: 'Eight weeks ahead, with the uncertainty shown.' },
      { title: 'Checked on your history', text: 'It hides your most recent weeks, predicts them and shows how close it came.' },
      { title: 'Rota gaps', text: 'How many people each weekday needs, and where you’re short.' },
    ],
    audience: 'Emergency services, councils and health teams',
    inks: ['#1899A8', '#B4432F', '#D3ECEE'],
  }),
  b(3, EVENTS, 'Fest8', 'fest8.com', 'Ticketing where organisers keep the ticket price.', {
    headline: 'Sell more tickets, and get people coming back',
    intro: 'Fest8 is ticketing for UK event organisers. You keep the whole ticket price, and regulars get first access when you announce the next date.',
    does: [
      { title: 'Tickets and add-ons', text: 'Sell admission and upgrades together.' },
      { title: 'Early access', text: 'Followers hear first, then sales open to everyone.' },
      { title: 'Waiting lists', text: 'Returned tickets go back on sale to people who want them.' },
    ],
    audience: 'UK organisers, from club nights to school fairs',
    inks: ['#4A3FD0', '#E9E4FF', '#F08C6B'],
  }),
  b(3, FIN, 'Replicly', 'replicly.com', 'Buffett-inspired research on US companies.', {
    headline: 'Reads the whole market, hands you the shortlist',
    intro: 'Every fortnight Replicly puts US-listed companies through Warren Buffett’s documented principles, reads the annual reports of those that pass, and values the best. It’s research and education, not financial advice.',
    does: [
      { title: 'The screen', text: 'Company filings tested against published rules, not opinion.' },
      { title: 'The reading', text: 'Annual reports read in full for the companies that survive.' },
      { title: 'Your scale', text: 'The list adjusts to how much you invest.' },
    ],
    audience: 'Long-term private investors',
    inks: ['#3C4250', '#B08A4E', '#D9DBE1'],
  }),
  b(3, AI, 'llm11', 'llm11.com', 'Sends each AI request to the cheapest model that can answer it.', {
    headline: 'The cheapest model that can answer',
    intro: 'llm11 sits between an application and the AI models it uses. It judges each request, sends it to the least expensive model that can handle it, checks the answer, and returns a receipt.',
    does: [
      { title: 'Routing', text: 'Simple requests go to small models, hard ones to large models.' },
      { title: 'Checking', text: 'Answers are verified in proportion to what’s at stake.' },
      { title: 'Receipts', text: 'Each response shows the model used and what it cost.' },
    ],
    audience: 'Teams with a growing AI bill',
    inks: ['#25B488', '#0B0F1C', '#9BE3CB'],
  }),

  b(4, AI, 'Vouchity', 'vouchity.com', 'Trust scores for the tools AI agents connect to.'),
  b(4, AI, 'Meterary', 'meterary.com', 'AI model prices, tracked and checked.'),
  b(4, AI, 'Spend7', 'spend7.com', 'Scores payments made by AI agents before they settle.'),
  b(4, AI, 'Scoutern', 'scoutern.com', 'Shows how AI assistants describe your brand.'),
  b(4, AI, 'Feedlark', 'feedlark.com', 'Free feedback boards, roadmaps and changelogs.'),
  b(4, AI, 'SecretPigeon', 'secretpigeon.com', 'Send a password by a link that destroys itself.'),

  b(4, BIZ, 'Crafty', 'hicrafty.com', 'Helps charities write National Lottery Awards for All bids.'),
  b(4, BIZ, 'Recruit0', 'recruit0.com', 'Recruiting for small teams.'),
  b(4, BIZ, 'SentinelTen', 'sentinelten.com', 'IT admin for Google Workspace and Microsoft 365.'),
  b(4, BIZ, 'InkRobin', 'inkrobin.com', 'Free, simple e-signatures.'),
  b(4, BIZ, 'JobPlumb', 'jobplumb.com', 'Free job management for service businesses.'),
  b(4, BIZ, 'Lugbird', 'lugbird.com', 'Software for independent car repair shops.'),
  b(4, BIZ, 'TableHelm', 'tablehelm.com', 'Restaurant reservations with no cover fee.'),
  b(4, BIZ, 'CleanPigeon', 'cleanpigeon.com', 'Managed office cleaning for one monthly price.'),
  b(4, BIZ, 'SKUHelm', 'skuhelm.com', 'Product feeds for shopping in ChatGPT.'),
  b(4, BIZ, 'Hustl', 'hustlhq.com', 'Fee calculators and a profit ledger for resellers.'),
  b(4, BIZ, 'RotaBay', 'rotabay.com', 'Fair on-call rotas for medical teams.'),
  b(4, BIZ, 'Lass0', 'lass0.com', 'Copy text from anything on your screen.'),

  b(4, FIN, 'Duebay', 'duebay.com', 'Chases unpaid invoices for small teams.'),
  b(4, FIN, 'Ledgerary', 'ledgerary.com', 'Turns bank statements into spreadsheets.'),
  b(4, FIN, 'Ledgerler', 'ledgerler.com', 'Bank reconciliation and month-end close.'),
  b(4, FIN, 'Ledgerage', 'ledgerage.com', 'Lease accounting under ASC 842 and IFRS 16.'),
  b(4, FIN, 'Foundily', 'foundily.com', 'Cap table and dilution calculators for founders.'),
  b(4, FIN, 'Perdiemwise', 'perdiemwise.com', 'US per diem and mileage rates, calculated.'),
  b(4, FIN, 'WageCoach', 'wagecoach.com', 'Check your US pay and recover unpaid wages.'),
  b(4, FIN, 'Frifti', 'frifti.com', 'Find unclaimed money in all 50 US states.'),

  b(4, HEALTH, 'Benefily', 'benefily.com', 'Which Medicare plans need prior authorization, drug by drug.'),
  b(4, HEALTH, 'Denial7', 'denial7.com', 'Checks US medical claims before they’re sent.'),
  b(4, HEALTH, 'Patientary', 'patientary.com', 'Look up US provider numbers and diagnosis codes.'),
  b(4, HEALTH, 'Trial0', 'trial0.com', 'Find clinical trials that fit you, free.'),
  b(4, HEALTH, 'CycleHelm', 'cyclehelm.com', 'Ovulation and due date calculators that keep track.'),
  b(4, HEALTH, 'Dry100', 'dry100.com', 'A private sobriety counter you can share.'),
  b(4, HEALTH, 'Mealary', 'mealary.com', 'Nutrition analysis and US food labels.'),
  b(4, HEALTH, 'ModelCharter', 'modelcharter.com', 'AI policies for small healthcare practices.'),

  b(4, LAW, 'LingoDocket', 'lingodocket.com', 'Certified translations for US immigration.'),
  b(4, LAW, 'Notarley', 'notarley.com', 'Keeps foreign-language evidence in order.'),
  b(4, LAW, 'Chartely', 'chartely.com', 'Medical chronologies for injury lawyers.'),
  b(4, LAW, 'Contract10', 'contract10.com', 'Every closing deadline in a property contract.'),
  b(4, LAW, 'Brandmity', 'brandmity.com', 'Trademark search and monitoring.'),
  b(4, LAW, 'Patent77', 'patent77.com', 'Prior-art search and patent checks.'),
  b(4, LAW, 'Screen100', 'screen100.com', 'Sanctions and watchlist screening.'),
  b(4, LAW, 'Bill100', 'bill100.com', 'Follow US bills in plain English.'),
  b(4, LAW, 'Job13', 'job13.com', 'Is a workplace injury OSHA recordable?'),
  b(4, LAW, 'Conformery', 'conformery.com', 'CE, UKCA and FCC requirements, checked.'),
  b(4, LAW, 'RenewBird', 'renewbird.com', 'Tracks professional licences and renewals.'),

  b(4, PROP, 'PremiseBay', 'premisebay.com', 'Every inspection a building owes, booked and filed.'),
  b(4, PROP, 'Sourceory', 'sourceory.com', 'Build America, Buy America checks with citations.'),
  // Homepage has returned a 500 since 22 December 2026. Remove `paused` once it's back.
  { ...b(4, PROP, 'Transectly', 'transectly.com', 'Environmental site assessments for US property.'), paused: true },
  b(4, PROP, 'PermitBird', 'permitbird.com', 'Wetland and stormwater permits, worked out.'),
  b(4, PROP, 'DeckHelm', 'deckhelm.com', 'A deck calculator that follows US building code.'),
  b(4, PROP, 'RoofHelm', 'roofhelm.com', 'Roof snow load, pitch and rafter calculators.'),
  b(4, PROP, 'Slopeify', 'slopeify.com', 'Retaining wall design and cost calculator.'),
  b(4, PROP, 'Grannio', 'grannio.com', 'Can you build an annexe, and what would it cost?'),

  b(4, TRADE, 'Classify7', 'classify7.com', 'Dangerous goods classification for shippers.'),
  b(4, TRADE, 'PortRobin', 'portrobin.com', 'Customs codes and US import duty.'),
  b(4, TRADE, 'Rigbird', 'rigbird.com', 'Dispatch and fuel tax for small trucking firms.'),
  b(4, TRADE, 'Haul10', 'haul10.com', 'What US truckers owe the government, and when.'),

  b(4, EVENTS, 'Event70', 'event70.com', 'Plan and run in-person events.'),

  b(4, LIFE, 'Cinema Browser', 'cinemabrowser.com', 'An ad-blocking browser for iPhone and iPad.'),
  b(4, LIFE, 'ParentHelm', 'parenthelm.com', 'Shared calendars for separated parents.'),
  b(4, LIFE, 'Charthood', 'charthood.com', 'A free birth chart calculator.'),
  b(4, LIFE, 'Threadhood', 'threadhood.com', 'Turns a photo into a cross-stitch pattern.'),
  { ...b(4, LIFE, 'Chaos', 'downloadchaos.com', 'Capture and organise your thoughts.'), bare: true },
  { ...b(4, LIFE, 'Today', 'thetoday.app', 'Build habits from your to-do list.'), bare: true },
  b(4, LIFE, 'Will This Happen', 'willthishappen.com', 'Live odds on real-world questions.'),

  b(4, LEARN, 'GradeHack', 'gradehack.com', 'Helps UK students choose modules, using real grade data.'),
  b(4, LEARN, 'Learnaway', 'learnaway.ai', 'Shows teachers how homework was written.'),
  b(4, LEARN, 'NeverPrompted', 'neverprompted.com', 'A free writing editor for stiff drafts.'),
  b(4, LEARN, 'WatermarkRemoverPro', 'watermarkremoverpro.com', 'Checks and edits AI-assisted writing on your device.'),
];

export const BRANDS: Brand[] = ALL.filter((x) => !x.paused);
export const FEATURED = BRANDS.filter((x): x is Brand & { story: BrandStory } => Boolean(x.story));
export const tier = (n: 1 | 2 | 3) => FEATURED.filter((x) => x.tier === n);
export const brand = (slug: string) => BRANDS.find((x) => x.slug === slug);
export const brandUrl = (x: Brand) => `https://${x.bare ? '' : 'www.'}${x.domain}/`;
/** A brand's page here if it has one, otherwise its own site. */
export const brandHref = (x: Brand) => (x.story ? `/brands/${x.slug}` : brandUrl(x));
