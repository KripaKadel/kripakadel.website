/* ============================================================================
   CONTENT — this is the only file you need to edit to update the site.
   Everything on every page is generated from the object below.

   Anything wrapped in [SQUARE BRACKETS] is a placeholder. It renders with an
   orange dotted underline on the site so you can spot what's left. The draft
   badge in the bottom-right corner counts them for you.

   When you're done: set draftMode to false at the bottom.
   ========================================================================== */

window.PORTFOLIO = {

  /* --- Identity ---------------------------------------------------------- */
  site: {
    name: 'Kripa Kadel',
    shortName: 'Kripa',
    role: 'Product Designer',
    // Shown in <title> and social previews.
    tagline: 'Product Designer — mobile apps, web products & email',
    description:
      'Kripa Kadel is a product designer working across mobile and web, from flows and structure through to the final interface. Also designs marketing, product and lifecycle email.',
    // Set this once you have a domain — used for canonical + social preview URLs.
    url: '[https://yourdomain.com]',
    location: 'Pokhara, Nepal',
  },

  /* --- Hero -------------------------------------------------------------- */
  hero: {
    available: true,
    availability: 'Available for freelance — [MONTH YEAR]',
    eyebrow: 'Product designer',
    headline: 'Solving Problems\nThrough Thoughtful Design',
    intro:
      "2+ years of experience turning complex ideas into intuitive, human-centered interfaces.",
    // The picture in the hero Polaroid. The About section keeps its own
    // halftone portrait (about.portrait).
    portrait: { src: 'assets/img/portrait-hero.jpg', alt: 'Illustrated portrait of Kripa Kadel, smiling, in a burgundy sweater' },
    primaryCta: { label: 'See selected work', href: '#work' },
    secondaryCta: { label: 'Start a project', href: '#contact' },
    disciplines: ['Product Design', 'Web', 'Mobile', 'SaaS', 'Design Systems', 'Email'],
  },

  /* --- Work -------------------------------------------------------------- */
  workIntro: {
    eyebrow: 'Case studies',
    heading: 'Selected work',
    body: '',
  },

  /* Each project becomes a spread on the homepage AND a full case-study page.
     The homepage spread shows `showcase` (three images: one wide, two below);
     without it, it uses the hero and the first two gallery images.
     Missing images show a labelled placeholder tile.
     To add a fourth: copy one object below, then duplicate any folder in
     /work, rename it to match the new slug, and change the data-project
     attribute at the top of its index.html. Nothing else.

     Two optional fields control how much narrative a case study carries:
       - decisions[]  the "Key design decisions" block. Delete it and the
                      block disappears.
       - solution     a single closing paragraph. Left empty on all three,
                      because the decisions block says it better. */
  projects: [

    /* ---------------------------------------------------------------- 01 */
    {
      slug: 'siknekura',
      title: 'Siknekura',
      subtitle: 'One learning platform for four ways of learning: video courses, daily learning paths, exam preparation and paid communities.',
      category: 'Web App · LMS · SaaS',
      disciplines: ['Product Design', 'Web App', 'Design System'],
      platform: 'Web · Responsive',
      year: '2026',
      // ↓ Role and Project Scope on the homepage card.
      position: 'Product Designer',
      scope: 'SaaS · LMS · Web App · EdTech',
      role: ['Product design', 'Information architecture', 'User flows', 'UI design', 'Design system', 'Dashboards & analytics'],
      timeline: '[e.g. 10 weeks]',
      team: '[e.g. Solo designer, working with 2 engineers and the founder]',
      cover: { src: '', alt: '' },
      thumb: { src: 'assets/img/work/siknekura-thumb.jpg', kind: 'desktop', alt: 'Siknekura sign-in screen: a Welcome Back form beside a violet panel reading Upgrade Your Skills, Shape Your Future, with a preview of the course catalogue' },
      hero: { src: 'assets/img/work/siknekura-hero.jpg', kind: 'desktop', alt: 'Siknekura tutor dashboard: total revenue, students, courses and rating, an earnings overview chart, available balance, and the tutor’s courses' },
      // Homepage gallery: one wide image, then two below. showcaseTone sets
      // the card colour: 'tint' (sage), 'dark' (forest) or leave out for plain.
      showcaseTone: 'tint',
      showcase: [
        { src: 'assets/img/work/siknekura-hero.jpg', kind: 'desktop', alt: 'Siknekura tutor dashboard with revenue, students, an earnings chart and the tutor’s courses' },
        { src: 'assets/img/work/siknekura-2.jpg', kind: 'desktop', alt: 'Course player with video, lesson tabs and the module list' },
        { src: 'assets/img/work/siknekura-5.jpg', kind: 'desktop', alt: 'Exam results with score, rank and subject-wise performance' },
      ],

      overview:
        'Siknekura is a learning platform for Nepal where the same account can learn and teach. It brings together four kinds of learning that normally live in four different products: self-paced video courses you buy once, short daily lessons along a learning path, timed mock tests for Lok Sewa and other competitive exams, and paid communities run by a tutor. A student might finish a ten-minute lesson on their learning path in the morning, sit a mock test in the evening, and ask a question in their community afterwards. A tutor publishes courses, runs live classes, builds a community, and watches enrolment and revenue from one dashboard.',
      challenge:
        'Each of the four modes has a different rhythm. A course is long and self-paced. A learning path is short and daily. An exam is timed and silent. A community is open-ended and social. Stitched together carelessly, they become four products sharing a logo: four navigations, four ideas of progress, and four places to pay. The platform also has two sides. Tutors need to price, publish, teach live and get paid, and those tools cannot leak into the student experience or the other way round. On top of that, the audience ranges from a first-time online learner to someone preparing for a government exam, in English and in Nepali.',
      approach:
        'I owned the product design: the structure, the flows for both students and tutors, every screen, and the design system underneath. I started with the navigation, because where each mode lives and what the modes share had to be settled before any single screen made sense. Then I designed each mode around its own core loop, and built the tutor portal last, once I knew exactly what a tutor was publishing into. [ADD ONE SENTENCE: who you worked with and the constraints you designed inside, e.g. the brief, the deadline, what engineering had already built.]',

      process: [
        {
          title: 'Mapping four modes onto one structure',
          body: 'I listed what each mode needs at its centre: a player and a syllabus for courses, one question at a time for learning paths, a timer and a question palette for exams, a feed and channels for communities. Then I listed what they could share: one header, one sidebar, one search, one cart and one profile. That split became the architecture. The shell is shared, and each mode only owns the screen you work in.',
          media: { src: 'assets/img/work/siknekura-process-1.jpg', kind: 'wide', alt: 'Four screens side by side: the course player, a learning path question, a timed mock test and a community feed' },
        },
        {
          title: 'Design system',
          body: 'One typeface, Plus Jakarta Sans, in four weights, and a violet primary with a full set of shades, tints, greys and system colours. I kept green, amber and red strictly for meaning: correct, marked for review, wrong. That rule matters in a product where a quiz answer, an exam result and a payout status all sit in the same visual language. Cards, tables, sidebars, quiz questions and course rows are components, shared between the student and tutor sides.',
          media: { src: 'assets/img/work/siknekura-process-2.jpg', kind: 'wide', alt: 'Design system: Plus Jakarta Sans type scale beside the violet, greyscale and system colour palette' },
        },
        {
          title: 'Two sides, one account',
          body: 'Student and tutor are not separate products or separate logins. They are two views of the same account, with the same header and layout and a different sidebar. A single button at the bottom of the sidebar switches between them. A student sees what they are learning. A tutor sees what they have published, what is pending review and what is still a draft.',
          media: { src: 'assets/img/work/siknekura-process-3.jpg', kind: 'wide', alt: 'Student view of My Learnings beside the tutor view of Your Courses, sharing the same header and layout' },
        },
      ],

      decisions: [
        {
          title: 'One sidebar, four destinations, no mode switch',
          body: 'Learning Paths, My Learnings, My Communities, Live Classes and Exam Preparation sit side by side in one sidebar. I chose against a top-level switcher that would turn Siknekura into four mini-apps. People do not think "I am now in exam mode". They think "I have twenty minutes". A flat list lets them move from a lesson to a mock test in one click, and the cards inside each section follow the same pattern: what it is, how big it is, one primary action.',
          media: { src: 'assets/img/work/siknekura-decision-1.jpg', kind: 'wide', alt: 'Learning Paths challenge cards and the Exam Preparation list of mock tests, both inside the same sidebar and header' },
        },
        {
          title: 'Learning paths teach one question at a time',
          body: 'Inside a lesson, the navigation steps back. There is a progress bar, one question, and feedback the moment you answer, with a short explanation of why. I chose against reusing the course player here. A path is meant to take ten minutes a day, and the fastest way to make it feel like homework is to wrap it in a syllabus. Finishing a path gets its own moment, because a streak only works if the end feels like something.',
          media: { src: 'assets/img/work/siknekura-decision-2.jpg', kind: 'wide', alt: 'A learning path question with the correct answer highlighted and explained, next to the completion screen' },
        },
        {
          title: 'Exams look like the exam hall, not like the lesson',
          body: 'Mock tests use the same question component as learning paths and behave in the opposite way. There is no feedback until you submit. A countdown stays in view, and a question palette shows what is answered, unanswered and marked for review, so you can jump around the paper the way you would on the day. I chose against instant feedback because the point of a mock test is rehearsal. The reward comes at the end: a score, a breakdown, and a way to review every answer.',
          media: { src: 'assets/img/work/siknekura-decision-3.jpg', kind: 'wide', alt: 'A timed mock test with countdown and question palette, next to the results dialog showing score, correct and incorrect answers' },
        },
        {
          title: 'A community is a place with its own classroom',
          body: 'Each community has a feed with channels, a classroom for its courses, a calendar, a member list and its own price. I chose against bolting a comment thread onto every course. Discussion tied to one lesson goes quiet when the lesson ends, while a community keeps people around between courses. It also gives tutors a second way to earn: a monthly membership instead of a one-off sale.',
          media: { src: 'assets/img/work/siknekura-decision-4.jpg', kind: 'wide', alt: 'A community feed with channels and top members, next to the community About page with its tabs, member counts and price' },
        },
        {
          title: 'Tutor analytics answer two questions: are they finishing, and am I earning',
          body: 'The tutor side is built around completion and revenue, not views. Analytics lists every course with students, completion, watch time, revenue and rating, and a retention funnel shows where learners drop off. Revenue is split by course and by community, with the withdrawable balance always on screen. I chose against a wall of vanity charts. A tutor opening this page wants to know what to fix and what they can withdraw.',
          media: { src: 'assets/img/work/siknekura-decision-5.jpg', kind: 'wide', alt: 'Tutor Analytics with a course performance table, completion rates and a retention funnel, next to the Revenue page with growth chart and available balance' },
        },
      ],

      solution: '',

      gallery: [
        { src: 'assets/img/work/siknekura-1.jpg', kind: 'web', url: 'Siknekura · Tutor dashboard', alt: 'Tutor dashboard with revenue, students, earnings chart, course distribution and recent activity', caption: 'Tutor dashboard. Earnings, balance and activity on one screen.' },
        { src: 'assets/img/work/siknekura-2.jpg', kind: 'web', url: 'Siknekura · Course player', alt: 'Course player with video, lesson tabs and the module list with progress', caption: 'Course player. Progress and the full syllabus stay beside the video.' },
        { src: 'assets/img/work/siknekura-3.jpg', kind: 'wide', alt: 'Student view of a live class with video and live chat', caption: 'Live class, student side.' },
        { src: 'assets/img/work/siknekura-4.jpg', kind: 'wide', alt: 'Tutor live studio in a dark theme with screen share, chat, Q&A, polls, raised hands and session stats', caption: 'Live studio, tutor side. Dark, so the shared screen is the brightest thing in the room.' },
        { src: 'assets/img/work/siknekura-5.jpg', kind: 'wide', alt: 'Exam results with score, rank, subject-wise performance and recommended practice', caption: 'Exam results. Weak subjects link straight to practice.' },
        { src: 'assets/img/work/siknekura-6.jpg', kind: 'wide', alt: 'Community discovery grid with member counts and monthly prices', caption: '' },
        { src: 'assets/img/work/siknekura-7.jpg', kind: 'detail', alt: 'Pricing plans: Basic, Pro and Enterprise, priced in rupees with a monthly and yearly toggle', caption: 'Plans priced in rupees, monthly or yearly.' },
        { src: 'assets/img/work/siknekura-8.jpg', kind: 'detail', alt: 'Close crop of the lesson retention funnel from enrolled to completed', caption: 'Retention funnel. Where learners stop.' },
      ],

      metrics: [],
      outcome:
        'The design covers both sides of the platform end to end. For students: a guest experience, onboarding, courses with cart, checkout and certificates, learning paths, exam preparation with practice sets, mock tests and results, communities, live classes and subscription plans. For tutors: onboarding, course creation, community management, live class scheduling and a broadcast studio, analytics, revenue and withdrawals. All of it is built from one component library, with an English and Nepali toggle in the header throughout. [ADD WHAT HAPPENED NEXT, and only what is true: was it handed to engineering, built, tested with learners or tutors, presented to a client? If nothing has shipped yet, say that plainly.]',
      reflection:
        'The hardest decisions were about what the four modes should not share. My first instinct was to make everything consistent, and the product got better each time I let a mode behave differently for a good reason: no feedback in exams, no sidebar in a lesson, a dark studio for live teaching. If I started again I would settle the money model earlier. Courses are bought once, communities are monthly, and the platform has its own plans, and I designed those three flows at different times, so they still feel like three checkouts. I would also test the learning path with real learners before anything else. It carries the daily habit, and I designed it on judgement, not evidence.',
      links: [],
    },

    /* ---------------------------------------------------------------- 02 */
    {
      slug: 'hamrotube',
      title: 'HamroTube',
      subtitle: 'One streaming app for the two ways people actually watch: quick creator videos and full-length films.',
      category: 'Mobile App · Streaming',
      disciplines: ['Product Design', 'Mobile', 'Design System'],
      platform: 'Mobile · Tablet',
      year: '2026',
      position: 'Product Designer',
      scope: 'Streaming · Entertainment · Mobile App',
      role: ['Product design', 'Information architecture', 'UI design', 'Design system', 'Light & dark themes', 'Tablet layouts'],
      timeline: '[e.g. 8 weeks]',
      team: '[e.g. Solo designer, working with the founder and 2 engineers]',
      cover: { src: '', alt: '' },
      thumb: { src: 'assets/img/work/hamrotube-thumb.jpg', kind: 'mobile', alt: 'HamroTube home screen: a featured film with Watch Now and My List, a Continue Watching rail, and genre tiles' },
      hero: { src: 'assets/img/work/hamrotube-hero.jpg', kind: 'mobile', alt: 'HamroTube home screen in light theme, showing the featured film, Continue Watching and Explore the Mix' },
      // Homepage gallery: one wide image, then two below.
      showcaseTone: 'dark',
      showcase: [
        { src: 'assets/img/work/hamrotube-dark.jpg', kind: 'wide', alt: 'Two views of the HamroTube home screen in dark theme' },
        { src: 'assets/img/work/hamrotube-2.jpg', kind: 'mobile', alt: 'Movies tab with Coming Soon, Recently Added and Premium Picks rails' },
        { src: 'assets/img/work/hamrotube-3.jpg', kind: 'mobile', alt: 'Film detail screen with rating, synopsis, cast and More Like This' },
      ],

      overview:
        'HamroTube is a video platform for a Nepali audience that puts two things in one app: an open feed of creator videos, the way YouTube works, and a curated film catalogue, the way Netflix works. Someone can watch a twelve-minute explainer on the bus, pick a film like Kabaddi for the evening, and find both waiting in the same library the next day. Anyone can also upload, so every viewer account is a potential channel.',
      challenge:
        'Short videos and films are browsed in opposite ways. A video feed is endless, cheap to sample, and judged by a thumbnail, a channel name and a view count. A film is a commitment of two hours, chosen by poster, genre, cast and rating. Most products pick one model and build everything around it, so people end up with one app for each mood. Putting both in a single app risks the worst of each: a home screen that feels like two products stapled together, a library that splits in half, and a subscription that makes the free part feel like a trial.',
      approach:
        'I owned the design end to end: the structure of the app, every screen, and the system underneath them. I started from the navigation, because the question of where films stop and videos start had to be answered before any screen could be drawn, then built the component library and colour tokens early so that light and dark themes were a property of the system rather than a second round of design. [ADD ONE SENTENCE: who you worked with and the constraints you designed inside, e.g. the brief, the deadline, what engineering had already built.]',

      process: [
        {
          title: 'Moodboard and references',
          body: 'I started with what people already know: Netflix’s home screen, with its named rails and poster-first cards, and a set of dark, cinematic streaming concepts. Two things came out of it. Rails only work when the label says why the row exists, and almost every reference was a film app, so there was no ready-made pattern for putting a creator feed next to a catalogue. That part had to be designed, not borrowed.',
          media: { src: 'assets/img/work/hamrotube-process-1.jpg', kind: 'wide', alt: 'Moodboard with the Netflix home screen and several dark streaming app concepts' },
        },
        {
          title: 'Information architecture',
          body: 'Five destinations: Home, Movies, an upload button in the centre, Library and Profile. Home is the mixed front door, Movies is the catalogue, Library holds everything a person has touched, and Profile doubles as their channel. Subscription, billing, security and creator tools sit one level down in Settings so they never compete with watching.',
          media: { src: 'assets/img/work/hamrotube-process-2.jpg', kind: 'wide', alt: 'The four main tabs side by side: Home, Movies, Library and Profile, each with the same tab bar and centre upload button' },
        },
        {
          title: 'Design system',
          body: 'Two palettes built around one blue, #1D52D6, each with its own shades, tints, greys and system colours for light and dark. Type is DM Sans for headings and Inter for body, with separate scales for desktop, tablet and mobile. Navigation, buttons, icons and the film carousel are components. Every screen is assembled from these, which is what made it realistic to deliver sixteen screen types in both themes.',
          media: { src: 'assets/img/work/hamrotube-process-3.jpg', kind: 'wide', alt: 'Design system: type styles in DM Sans and Inter beside the light and dark colour palettes' },
        },
        {
          title: 'Tablet layouts',
          body: 'The same components reflowed for a wider canvas. The bottom tab bar becomes a side rail, upload moves into the top bar as a Create button, and rails show more posters per row. The tablet version is a layout change, not a redesign.',
          media: { src: 'assets/img/work/hamrotube-process-4.jpg', kind: 'wide', alt: 'Tablet layouts in dark theme: Home, Movies with a side navigation rail, and the film detail screen' },
        },
      ],

      decisions: [
        {
          title: 'One home, not a mode switch',
          body: 'The obvious solution was a toggle at the top: Videos on one side, Movies on the other. I chose a single Home that moves from committed to casual as you scroll: a featured film, Continue Watching, genre tiles, then the creator feed. A toggle makes people decide what kind of viewer they are before they have seen anything. The catalogue still gets its own tab for the evenings when someone knows they want a film.',
          media: { src: 'assets/img/work/hamrotube-decision-1.jpg', kind: 'wide', alt: 'Home screen from top to bottom: featured film, Continue Watching, Explore the Mix genre tiles, then the creator video feed' },
        },
        {
          title: 'Two card shapes, so the format reads before the title does',
          body: 'Films are always portrait posters with year and genre underneath. Creator videos are always landscape thumbnails with channel, views and age beside them. I chose against one universal card, which would have been tidier in the component library but would have forced people to read metadata to learn whether a tile costs them ten minutes or two hours. The shape answers that at a glance, even in mixed lists such as Library and Downloads.',
          media: { src: 'assets/img/work/hamrotube-decision-2.jpg', kind: 'wide', alt: 'Side by side: portrait film posters in the Movies tab and landscape video rows in the Home feed' },
        },
        {
          title: 'Premium is a label, not a wall',
          body: 'Paid films carry a small Premium badge and live in their own rail, and the upgrade prompt appears once, part-way down the Movies tab, as a card in the scroll. I chose against locked screens and interstitials because half of this product is free by design, and a paywall in the wrong place would make the free half feel like a demo. Plans are priced in rupees and compared on the two things that matter to a household: quality and number of screens.',
          media: { src: 'assets/img/work/hamrotube-decision-3.jpg', kind: 'wide', alt: 'Premium badge on film posters, the Unlock Everything card in the Movies tab, and the Subscription and Plans screen' },
        },
        {
          title: 'One library for everything you have touched',
          body: 'History, watchlists, downloads and liked videos live in a single Library tab regardless of format, and Continue Watching is repeated at the top of Home. I chose against separate "My videos" and "My movies" areas: people remember what they were watching, not which catalogue it came from.',
          media: { src: 'assets/img/work/hamrotube-decision-4.jpg', kind: 'wide', alt: 'Library tab with History, Watchlists, Downloads and Liked Videos, next to Continue Watching on Home' },
        },
        {
          title: 'Creating is always in reach, creator tools are not in the way',
          body: 'Upload sits in the centre of the tab bar, and the Profile tab is the person’s channel, with subscribers and uploads. Uploads, analytics and monetisation are tucked into Settings under Creator Tools. Most people will only ever watch, so I chose against a separate creator mode or studio app at this stage, and kept the cost for viewers to a single button.',
          media: { src: 'assets/img/work/hamrotube-decision-5.jpg', kind: 'wide', alt: 'Profile screen as a channel page with subscribers and uploads, next to the Home feed and the tab bar with its centre upload button' },
        },
      ],

      solution: '',

      gallery: [
        { src: 'assets/img/work/hamrotube-1.jpg', kind: 'mobile', alt: 'Home screen in light theme', caption: 'Home. Film first, feed last, one scroll.' },
        { src: 'assets/img/work/hamrotube-2.jpg', kind: 'mobile', alt: 'Movies tab with Coming Soon, Recently Added and Premium Picks rails', caption: 'Movies. Rails named the way people ask for films.' },
        { src: 'assets/img/work/hamrotube-3.jpg', kind: 'mobile', alt: 'Movie description screen for Kabaddi with rating, synopsis, cast and More Like This', caption: 'Film detail. Wishlist and Download sit beside the rating.' },
        { src: 'assets/img/work/hamrotube-4.jpg', kind: 'mobile', alt: 'Explore by Genre screen with a grid of genre tiles', caption: '' },
        { src: 'assets/img/work/hamrotube-5.jpg', kind: 'mobile', alt: 'Library tab with History, Watchlists, Downloads and Liked Videos', caption: '' },
        { src: 'assets/img/work/hamrotube-6.jpg', kind: 'mobile', alt: 'Home screen in dark theme', caption: 'Dark theme, from the same tokens.' },
        { src: 'assets/img/work/hamrotube-dark.jpg', kind: 'wide', alt: 'Two views of the Home screen in dark theme', caption: '' },
        { src: 'assets/img/work/hamrotube-7.jpg', kind: 'detail', alt: 'Close crop of the Subscription and Plans screen showing plan cards priced in rupees', caption: 'Plans compared on quality and screens, priced in rupees.' },
      ],

      metrics: [],
      outcome:
        'The design covers the whole product, not a highlight reel: onboarding with an interest picker, home, catalogue, film detail, genre browsing, search filters, library, downloads, history, notifications, profile, settings, subscription and billing. That is sixteen screen types across light and dark themes, plus tablet layouts, all built from one component library and one set of colour tokens. [ADD WHAT HAPPENED NEXT, and only what is true: was it handed to engineering, built, tested with anyone, presented to a client? If nothing has shipped yet, say that plainly.]',
      reflection:
        'The hard part was never a screen, it was the seam between two products, and the navigation took longer to settle than all of the UI that followed. If I started again I would prototype the player and the upload flow much earlier. They are the two moments where the video side and the film side behave most differently, and right now they are the least resolved parts of the file. I also made the Premium decisions on judgement, not evidence. Where the upgrade prompt belongs, and how often it should appear, is exactly the kind of question I would want to test with real viewers before calling it finished.',
      links: [],
    },

    /* ---------------------------------------------------------------- 03 */
    {
      slug: 'next-trekking',
      title: 'Next Trekking',
      subtitle: 'A trekking app for Nepal that takes a group from choosing a route to the last day on the trail: book, kit out, pay, and follow along.',
      category: 'Mobile App · Travel Booking',
      disciplines: ['Product Design', 'Mobile', 'UI'],
      platform: 'iOS · Android',
      year: '2025',
      position: 'Product Designer',
      scope: 'Travel · Trekking · Booking Platform · Mobile App',
      role: ['Product design', 'User flows', 'Wireframes', 'UI design', 'Component library', 'Guide app screens'],
      timeline: '[e.g. 6 weeks]',
      team: '[e.g. Solo designer, working with the founder]',
      cover: { src: '', alt: '' },
      thumb: { src: 'assets/img/work/next-trekking-thumb.jpg', kind: 'mobile', alt: 'Next Trekking home screen: a greeting, trip search, a 20% off first-trek banner, Popular Now trek cards and Upcoming Fixed Departures' },
      hero: { src: 'assets/img/work/next-trekking-hero.jpg', kind: 'mobile', alt: 'Next Trekking home screen asking Where’s your next trek, with search, a discount banner and popular treks' },
      // Homepage gallery: one wide image, then two below.
      showcaseTone: 'tint',
      showcase: [
        { src: 'assets/img/work/next-trekking-showcase.jpg', kind: 'wide', alt: 'Three Next Trekking screens side by side: Home, Trek Details for Annapurna Base Camp, and Your Booking' },
        { src: 'assets/img/work/next-trekking-2.jpg', kind: 'mobile', alt: 'Explore Treks with trip types, Popular Now, Explore by Regions and Top Destinations' },
        { src: 'assets/img/work/next-trekking-3.jpg', kind: 'mobile', alt: 'Trek Details for Annapurna Base Camp with Description, Itinerary and Package Info tabs' },
      ],

      overview:
        'Next Trekking is a booking app for treks and tours in Nepal, from a four-day village walk around Ghandruk to fourteen days on the way to Everest Base Camp. A traveller can browse by region or type of trip, read the route day by day, book for their whole group, add the gear they are missing, and manage the booking until it is time to leave. A second set of screens is for the guide, who sees the treks they are assigned to and posts a short update with photos at the end of each day.',
      challenge:
        'A trek is not a hotel night. People are committing to two weeks at altitude, often with friends, and the questions they need answered before paying are about effort, route, food, beds and kit, not just a date and a price. Most trekking agencies answer those questions in long PDFs and WhatsApp threads, and handle the booking itself by hand. The app had to hold all of that without turning a trek page into a brochure, let one person book for a group, and keep working after payment, when the questions change from "should I go" to "what do I pack" and "where are they now".',
      approach:
        'I owned the design from the first flow to the final screens. I mapped the whole journey as a user flow first, from splash and sign-in to booking, payment, cancellation and the review after the trek, and drew low-fidelity wireframes of the main tabs before any visual design. Then I built a small component library, so trek cards, booking cards, tabs and the navigation bar behaved the same everywhere, and designed the guide screens last, from the same parts. [ADD ONE SENTENCE: who you worked with and the constraints you designed inside, e.g. the brief, the deadline, what engineering had already built.]',

      process: [
        {
          title: 'User flow',
          body: 'I started by drawing the whole journey on one board: onboarding, sign-in and password reset, then Home, Explore, Saved, Booking and Profile. The useful part was the end of it. Mapping what happens after a booking, the questions of whether a trek is booked, whether it is finished, and what someone can do in each case, is what produced the active, pending and past states and the review that waits until the trek is over.',
          media: { src: 'assets/img/work/next-trekking-process-1.jpg', kind: 'wide', alt: 'User flow from splash screen and onboarding through sign-in, Home, Explore by region, Saved, Profile and Booking, ending with booking states and the review step' },
        },
        {
          title: 'Five tabs',
          body: 'The flow settled into five tabs: Home, Explore, Booking, Saved and Profile. Home is about what is coming up, with search, an offer, popular treks and fixed departures with dates. Explore is about where, by type of trip and by region. Booking holds everything already paid for or waiting to be. Saved and Profile stay out of the way until someone needs them.',
          media: { src: 'assets/img/work/next-trekking-process-2.jpg', kind: 'wide', alt: 'Home, Explore Treks and Your Booking screens side by side, each with the same five-tab navigation bar' },
        },
        {
          title: 'Component library',
          body: 'One deep green for actions and the active tab, pale mint surfaces for cards, and difficulty tags (Easy, Moderate, Difficult) that sit in the same corner of every trek photo. Trek cards, booking cards in each state, offer banners, buttons, tabs, a calendar and every state of the navigation bar are components. The booking card, for example, is one component with three states, so active, pending and past bookings can never drift apart.',
          media: { src: 'assets/img/work/next-trekking-process-3.jpg', kind: 'wide', alt: 'Component sheet: trek cards, offer banners, primary and secondary buttons, trip-type chips, difficulty tags, the navigation bar in each state and a booking card' },
        },
      ],

      decisions: [
        {
          title: 'Home is about when, Explore is about where',
          body: 'Home leads with search, one offer, Popular Now and Upcoming Fixed Departures, each with a date and a Book Now button. Explore splits the catalogue by type of trip (trekking, tours, peak climbs) and by region: Annapurna, Everest, Langtang and the rest. I chose against one long list of treks with filters. Someone who already knows they want Everest should get there in one tap, and someone with a free week in March should see what actually leaves in March.',
          media: { src: 'assets/img/work/next-trekking-decision-1.jpg', kind: 'wide', alt: 'Home with fixed departures and dates, next to Explore Treks with trip types, regions and top destinations' },
        },
        {
          title: 'The trek page answers the questions in the order people ask them',
          body: 'Every trek opens on the same header: difficulty, days, rating and price per person. Below it, tabs split the rest: a description with an overview grid of start and end point, meals, beds, maximum altitude, activity and group size, then a day-by-day itinerary, package details and a packing list. The itinerary ends with a video, an elevation chart and a route map. I chose tabs over one long scroll because a fourteen-day itinerary would push everything else off the page, and an elevation chart says more about how hard a trek is than any paragraph.',
          media: { src: 'assets/img/work/next-trekking-decision-2.jpg', kind: 'wide', alt: 'Trek Details with difficulty, rating, price, tabs and the Trek Overview grid, next to the itinerary tab with a trek video, an elevation chart and a route map' },
        },
        {
          title: 'The packing list is also the shop',
          body: 'Each trek has its own packing list: general gear, clothing, footwear, accessories and documents. Under it sit recommended items that can be added with a quantity, and they carry through to the booking. On the booking screen, gear for one person and gear shared by the group are listed separately, with the group itself above them. I chose against a separate store tab. Gear only matters in the context of a particular route, and the moment someone reads that they need a 65-litre pack is the moment they find out they do not have one.',
          media: { src: 'assets/img/work/next-trekking-decision-3.jpg', kind: 'wide', alt: 'Packing List with general gear, collapsible categories and recommended gear, next to the booking screen with the group, purchased gear and gear for the group' },
        },
        {
          title: 'Each booking state gets its own action',
          body: 'Your Booking filters by active, pending and past, and every card shows the state in its corner. Active and pending bookings offer Cancel. A past booking offers Write Review instead, so reviews come from people who actually went. Inside a booking, the payment breakdown sits above the cancel button, and a note says plainly that cancelling an active booking refunds half. I chose to put that sentence next to the button rather than in the terms, because it is the one fact that decides whether someone presses it.',
          media: { src: 'assets/img/work/next-trekking-decision-4.jpg', kind: 'wide', alt: 'Your Booking list with active, pending and past cards, next to Booking Details showing the payment breakdown, a 50% refund note and the Cancel Booking button' },
        },
        {
          title: 'The guide uses the same app, with a different job',
          body: 'Guides see the treks they are assigned to, built from the same parts as the traveller’s booking: dates, group size, route highlights, the daily itinerary and the list of trekkers. Their one extra tool is Give Trek Update, an accordion of days where they write a short message and add photos once the day is done. I chose against a separate guide app. It keeps one component library for both sides, and the updates give families at home something better than silence for two weeks.',
          media: { src: 'assets/img/work/next-trekking-decision-5.jpg', kind: 'wide', alt: 'Assigned Trek Details for a guide with itinerary and trekkers, next to Give Trek Update with a day-by-day message box and photo upload' },
        },
      ],

      solution: '',

      gallery: [
        { src: 'assets/img/work/next-trekking-1.jpg', kind: 'mobile', alt: 'Home screen with search, a discount banner, Popular Now and Upcoming Fixed Departures', caption: 'Home. Dates first, because treks leave on fixed days.' },
        { src: 'assets/img/work/next-trekking-2.jpg', kind: 'mobile', alt: 'Explore Treks with trip types, Popular Now, Explore by Regions and Top Destinations', caption: 'Explore. By kind of trip, or by region.' },
        { src: 'assets/img/work/next-trekking-3.jpg', kind: 'mobile', alt: 'Trek Details for Annapurna Base Camp', caption: 'Trek details. Difficulty, days, rating and price before anything else.' },
        { src: 'assets/img/work/next-trekking-4.jpg', kind: 'mobile', alt: 'Your Booking with active, pending and past bookings', caption: '' },
        { src: 'assets/img/work/next-trekking-5.jpg', kind: 'mobile', alt: 'Onboarding screen: Explore Amazing Trails, with an illustration of two trekkers reading a map', caption: '' },
        { src: 'assets/img/work/next-trekking-6.jpg', kind: 'mobile', alt: 'Assigned Trek Details for a guide', caption: 'Guide view. The same booking, seen from the trail.' },
        { src: 'assets/img/work/next-trekking-7.jpg', kind: 'detail', alt: 'Close crop of the Trek Overview grid: start and end point, meals, accommodation, maximum altitude, activity, group size and group type', caption: 'Trek overview. Eight answers in one glance.' },
      ],

      metrics: [],
      outcome:
        'The design covers the traveller app end to end: onboarding and sign-in, home, explore by type and region, trek details with description, itinerary, package info, packing list, FAQ and reviews, booking for a group with gear add-ons, payment, the booking list and details in every state, saved treks, profile and settings, blogs, travel tips and emergency contacts. It also covers the guide’s assigned treks and daily updates. All of it is built from one component library. [ADD WHAT HAPPENED NEXT, and only what is true: was it handed to engineering, built, tested with trekkers or guides, presented to a client? If nothing has shipped yet, say that plainly.]',
      reflection:
        'The most useful thing I did was finish the user flow before drawing screens. Booking states, the refund note and the review step all came out of following a booking past the payment screen. If I started again I would settle the details that make a booking app trustworthy earlier: prices still appear in both dollars and rupees across the file, and some sample data repeats. I would also take the itinerary and gear screens to a few real trekkers and a guide. Those are the screens I designed on judgement, and they carry the most weight on the day someone decides whether to go.',
      links: [],
    },
  ],

  /* --- Email design (secondary gallery) -----------------------------------
     A browsable strip, not a case study. Keep the labels short — one or two
     words each. Add or remove items freely; the carousel adapts. */
  email: {
    eyebrow: 'Email design',
    heading: 'A few emails I’ve designed.',
    body: 'Marketing, product, and lifecycle emails — built to survive Outlook and still look like the brand at 320px.',
    items: [
      { id: 'e01', label: 'Skincare · Ingredient spotlight', media: { src: 'assets/img/work/e01.webp', kind: 'email', alt: 'Skincare email spotlighting azelaic acid: a hero headline, three benefit callouts around the serum bottle, a product block with a Shop Now button, and trust badges' } },
      { id: 'e02', label: 'Skincare · Seasonal sale', media: { src: 'assets/img/work/e02.jpg', kind: 'email', alt: 'End-of-summer sale email for a skincare brand: group portrait hero, three product category tiles, an offer block and trust badges' } },
      { id: 'e03', label: 'Pet health · Product education', media: { src: 'assets/img/work/e03.webp', kind: 'email', alt: 'Dog multivitamin email in deep green: hero with a dog and the chews jar, a benefits checklist, a product card with Shop Now, and quality badges' } },
      { id: 'e04', label: 'Home decor · Seasonal best sellers', media: { src: 'assets/img/work/e04.webp', kind: 'email', alt: 'Autumn email for a lamp brand: a warm paper-lamp hero, a short seasonal story with a Visit Store button, a best-seller product grid, a photo mosaic and a footer link grid' } },
      { id: 'e05', label: 'Fitness · Social proof', media: { src: 'assets/img/work/e05.webp', kind: 'email', alt: 'Navy and white email for an incline stretching board: a hero with a deal countdown bar, a benefits checklist, three customer review cards and a product shot with Shop Now' } },
      { id: 'e06', label: 'Skincare · Routine collection', media: { src: 'assets/img/work/e06.webp', kind: 'email', alt: 'Skincare sale email: a hero with a model holding a serum, a discount code bar, a five-step routine product list, trust badges and a group portrait footer' } },
    ],
  },

  /* --- Services ----------------------------------------------------------- */
  services: {
    eyebrow: 'What I do',
    heading: 'Product design, and email.',
    items: [
      {
        title: 'Product Design',
        body: 'I design digital products across mobile and web — from flows and structure to polished interfaces.',
        tags: ['Mobile', 'Web'],
      },
      {
        title: 'Email Design',
        body: 'I design marketing, product, and lifecycle emails that communicate clearly and stay consistent with the brand.',
        tags: ['Marketing', 'Lifecycle'],
      },
    ],
  },

  /* --- Working process ---------------------------------------------------- */
  process: {
    eyebrow: 'Working process',
    steps: [
      { title: 'Understand', body: 'Understand the product, users, business goals, constraints, and problem.' },
      { title: 'Explore', body: 'Map flows, structure information, sketch ideas, and explore different directions.' },
      { title: 'Design', body: 'Turn the strongest direction into wireframes and high-fidelity UI.' },
      { title: 'Test & Refine', body: 'Review the design, identify issues, iterate, and improve the experience.' },
      { title: 'Deliver', body: 'Prepare the final designs, prototypes, and design documentation for development.' },
    ],
  },

  /* --- About ------------------------------------------------------------- */
  about: {
    eyebrow: 'About',
    heading: 'A bit about me',
    // "Some context" card. One string per paragraph; keep it to two.
    context: {
      title: 'Some context',
      paragraphs: [
        'I’m Kripa, a product designer in Pokhara, Nepal. For over two years I’ve been turning rough ideas into SaaS interfaces, mobile apps and lifecycle emails that people can actually read. Legible first, beautiful second.',
        'Outside Figma I draw intricate mandalas and go looking for good coffee, usually in that order.',
      ],
    },
    // Education sits in the narrow card, experience in the wide one.
    // Experience reads left to right as a horizontal timeline: finished roles
    // first, current ones last (the last item gets the "now" ring).
    education: {
      title: 'Education',
      items: [
        { years: '2022 — 2025', role: 'BSc (Hons) Computing', org: 'Informatics College Pokhara' },
      ],
    },
    experience: {
      title: 'Work experience',
      linkLabel: 'Resume',
      items: [
        { years: 'Jul — Nov 2024', role: 'UI/UX Designer Intern', org: 'Everest Technologies' },
        { years: 'Sep — Nov 2025', role: 'Email Designer', org: 'Emailssy' },
        { years: '2024 — Now', role: 'UI/UX Designer', org: 'Freelance' },
        { years: '2025 — Now', role: 'UI/UX Designer', org: 'Softup' },
      ],
    },
    // Two personal cards along the bottom.
    offGrid: {
      // Left: a few tilted snaps with a handwritten note pointing at them.
      hobby: {
        title: 'I draw mandalas',
        body: 'I find a little peace in turning simple patterns into something beautiful.',
        note: 'some of my favourites',
        // Drop the images into assets/img/ and set src. Empty src shows a placeholder.
        photos: [
          { src: 'assets/img/about/mandala-1.jpg', alt: 'Ink mandala framing a silhouette of a seated Buddha among flowers' },
          { src: 'assets/img/about/mandala-2.jpg', alt: 'Ink mandala with layered petals, swirls and hatched leaves' },
          { src: 'assets/img/about/mandala-3.jpg', alt: 'Detailed ink mandala with rings of feathered petals in a sketchbook' },
        ],
      },
      // Right: a full-bleed photo card that swipes through a few of your photos.
      gallery: {
        title: '& moments I’m proud of',
        photos: [
          // focus (optional) = which part of the photo stays in view when
          // it's cropped to the card, as CSS object-position.
          // caption = short line shown along the bottom of the photo.
          { src: 'assets/img/about/moment-2.jpg', focus: '50% 30%', caption: 'Graduation day, with my family', alt: 'Kripa in graduation cap and gown with her family' },
          { src: 'assets/img/about/moment-3.jpg', focus: '50% 50%', caption: 'Receiving the AAA Scholarship', alt: 'Kripa receiving the AAA Scholarship certificate at Informatics College Pokhara' },
          { src: 'assets/img/about/moment-4.jpg', focus: '40% 62%', caption: 'Receiving the scholarship for the second time', alt: 'Kripa holding her scholarship folder beside the AAA Scholarship banner on campus' },
          { src: 'assets/img/about/moment-1.jpg', focus: '50% 72%', caption: 'Hosted a Figma workshop', alt: 'Kripa receiving a certificate after hosting a Figma workshop, the workshop file projected behind her' },
        ],
      },
    },
    portrait: {
      src: 'assets/img/portrait-halftone.png',
      // Light dots for dark mode: same photo, highlights drawn instead of
      // shadows, so it stays a positive image on a dark page.
      srcDark: 'assets/img/portrait-halftone-dark.png',
      alt: 'Kripa Kadel, halftone portrait',
    },
  },

  /* --- Contact ----------------------------------------------------------- */
  contact: {
    eyebrow: '',
    heading: 'Let’s cook something cool.',
    body: '',
    // ↓ This is the address people will email you on. Swap it for a custom
    //   domain address (hello@yourdomain.com) when you have one.
    email: 'kreepakadel@gmail.com',
    emailSubject: 'Project enquiry',
  },

  /* --- Links ------------------------------------------------------------- */
  socials: [
    { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/kripa-kadel-b3211225a' },
    { platform: 'Dribbble', url: 'https://dribbble.com/Kreeeepa' },
    { platform: 'Behance', url: 'https://www.behance.net/krpakadel' },
    { platform: 'Instagram', url: 'https://www.instagram.com/kripa.designs/' },
  ],

  /* --- Navigation -------------------------------------------------------- */
  nav: [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
    // ↓ Resume PDF. Replace the file at this path to update it. Opens in a new tab.
    { label: 'Resume', href: 'assets/kripa-kadel-resume.pdf', newTab: true },
  ],

  /* Set to false when you've replaced the placeholders and want the
     bottom-right draft badge to disappear. */
  draftMode: false,
};
