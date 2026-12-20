/*
  The Collection.
  Every fact here comes from the project's own source code or from Fera directly.
  Nothing is estimated: no metrics, outcomes, clients or testimonials.
  Screenshots in /public/exhibits were captured from each project's real build.
*/

export type Tone = "lavender" | "coral" | "mint" | "butter" | "blush" | "peach";

export type Status = "Completed" | "Concept" | "In progress" | "Client project" | "Open Call 2026" | "Academic" | "Team project";

export interface Shot {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  device?: "desktop" | "mobile";
}

export interface Section {
  kicker: string;
  title: string;
  body?: string[];
  points?: { title: string; text: string }[];
  shots?: Shot[];
  steps?: string[];
  stat?: { value: string; label: string; text: string };
}

export interface Exhibit {
  slug: string;
  no: string;
  title: string;
  short?: string; // name used where space is tight, e.g. the collection reel
  discipline: "design" | "build" | "both";
  medium: string; // category, written like a gallery "medium" line
  year?: string;
  badge?: { value: string; label: string };
  meta?: { label: string; value: string }[];
  statuses: Status[];
  tone: Tone;
  summary: string; // one line for the collection wall
  intro: string; // standfirst on the case page
  role: string[];
  stack: string[];
  links: { label: string; href: string }[];
  linkNote?: string;
  cover: Shot;
  secondary?: Shot;
  sections: Section[];
}

const desk = (src: string, alt: string, caption: string): Shot => ({
  src: `/exhibits/${src}.webp`,
  alt,
  caption,
  width: 1440,
  height: 900,
  device: "desktop",
});
const phone = (src: string, alt: string, caption: string): Shot => ({
  src: `/exhibits/${src}.webp`,
  alt,
  caption,
  width: 390,
  height: 844,
  device: "mobile",
});

export const exhibits: Exhibit[] = [
  {
    slug: "readsmartly",
    no: "01",
    title: "ReadSmartly",
    discipline: "both",
    medium: "Product design & web app development",
    year: "2026",
    statuses: ["Completed", "Academic"],
    tone: "lavender",
    summary:
      "An AI-assisted study companion that tracks reading, plans the semester around exam dates and quizzes students on their own notes.",
    intro:
      "ReadSmartly was my final-year Computer Science thesis project: a progressive web app that helps university students build a reading habit and arrive at exams prepared. I designed and built it end to end, from the landing page and onboarding to the dashboard, timers and AI features.",
    role: ["Product & UX/UI design", "Front-end development", "Firebase integration", "Thesis research & write-up"],
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap 5", "Firebase Auth", "Cloud Firestore", "Chart.js", "Service worker (PWA)", "Vercel"],
    links: [
      { label: "Visit the live app", href: "https://readsmartly.vercel.app/" },
    ],
    cover: desk(
      "readsmartly-landing",
      "ReadSmartly landing page: headline 'Study smarter. Miss nothing.' beside a dashboard and phone mock-up",
      "Landing page. The hero shows the product rather than describing it.",
    ),
    secondary: phone(
      "readsmartly-mobile",
      "ReadSmartly landing page on a phone",
      "The same entrance, rebuilt for a phone screen.",
    ),
    sections: [
      {
        kicker: "The opportunity",
        title: "Students don't fall behind in one day. They drift.",
        body: [
          "Reading for a course is easy to postpone until the exam is close. ReadSmartly is built around that moment before a student slips: it keeps a visible streak, turns exam dates into daily page targets and redistributes the load automatically when a day is missed.",
        ],
      },
      {
        kicker: "First visit",
        title: "A two-minute onboarding that builds the plan for you",
        body: [
          "New students choose what kind of learner they are, add their courses and take a 60-second reading-speed test with a short comprehension check. The app uses the courses, page counts, exam dates and measured reading speed to generate a personalised daily study plan.",
        ],
        shots: [
          desk(
            "readsmartly-onboarding",
            "ReadSmartly onboarding step one: name, AI assistant name and student type",
            "Onboarding, step one of five: a progress bar shows Welcome, Courses, Speed, Plan and Done.",
          ),
        ],
      },
      {
        kicker: "Design decisions",
        title: "What the product does, and why it is shaped that way",
        points: [
          {
            title: "Readiness, not just activity",
            text: "Each course gets a live exam-readiness score that combines pages completed, reading pace and days remaining, so progress is measured against the deadline that matters.",
          },
          {
            title: "Notes that come back as questions",
            text: "After a session, students write or dictate a short summary. Before the next session, the AI turns those notes into review questions.",
          },
          {
            title: "Low effort to log",
            text: "A reading timer, a Pomodoro mode and voice notes (transcribed in the browser) keep logging a session quick.",
          },
          {
            title: "A dashboard that starts honest",
            text: "Streak, pages, sessions and pages-per-hour start at zero and grow with real use, with a 14-day chart, a monthly calendar and a weekly review that exports to PDF.",
          },
        ],
        shots: [
          desk(
            "readsmartly-readiness",
            "ReadSmartly landing section explaining the exam readiness score with sample course bars",
            "The readiness section of the landing page. Figures shown are sample data in the marketing mock-up.",
          ),
          desk(
            "readsmartly-dashboard",
            "ReadSmartly dashboard for a new user: streak card, stats and pages-read chart",
            "The signed-in dashboard on day one, before any sessions are logged.",
          ),
        ],
      },
    ],
  },
  {
    slug: "we-go",
    no: "02",
    title: "WE-GO",
    discipline: "design",
    medium: "UX/UI design · Mobile app",
    year: "2026",
    statuses: ["In progress", "Academic"],
    tone: "butter",
    summary:
      "A mobile app for finding company when your usual people can't make it. Pick a plan, see who else is going and ask someone to go with you.",
    intro:
      "WE-GO is my UX/UI design capstone: a mobile app that helps people find company for plans and outings when their usual people are unavailable. Its idea is plans first, people second. I designed the product end to end, from onboarding and discovery to requests, chat and hosting a plan, across 30 screens.",
    role: ["UX research & flows", "UI design", "Prototyping in Figma"],
    stack: ["Figma"],
    links: [],
    cover: {
      src: "/exhibits/wego-cover.webp",
      alt: "Four WE-GO phone screens: the purple splash screen, the 'Plans? Better together.' intro, the 'Who's going' list and a chat with Tomi",
      caption: "Splash, intro, who's going and chat. A bright, friendly system built around plans, not profiles.",
      width: 1440,
      height: 900,
      device: "desktop",
    },
    sections: [
      {
        kicker: "The problem",
        title: "The plan is good. Your people just can't come.",
        body: [
          "Most plans fall through for one simple reason: the friends you'd usually go with are busy. WE-GO starts from the plan instead of the person. You find a beach hangout, a film or a brunch, see who else is going, and ask one of them to go with you.",
        ],
      },
      {
        kicker: "First visit",
        title: "An entrance that sets the tone",
        body: [
          "The onboarding is short and warm: a promise ('Plans? Better together.'), sign-up with Apple, Google or email, then a simple profile so others know who they're meeting.",
        ],
        shots: [
          phone("wego-intro", "WE-GO intro screen: 'Plans? Better together.' with photos of friends and stickers reading Movie tonight, Coffee and Beach day", "Intro"),
          phone("wego-signup", "WE-GO sign-up screen: 'Let's get you in.' with Apple, Google and email options", "Sign up"),
          phone("wego-create-profile", "WE-GO create-profile screen with a photo, name and short bio", "Create your profile"),
        ],
      },
      {
        kicker: "Finding company",
        title: "From a plan to a person in four taps",
        body: [
          "Home shows what's happening tonight and this weekend nearby. Open a plan, see who's going and who's interested, check what you have in common, then send a request with a short note.",
        ],
        shots: [
          phone("wego-home", "WE-GO home screen: 'Hey Fera, what's the plan?' with category chips and plans near Calavi, Cotonou", "Home. Photo placeholders mark where imagery goes."),
          phone("wego-whos-going", "WE-GO 'Who's going' list showing people going and interested, with shared interests", "Who's going"),
          phone("wego-profile-tomi", "WE-GO participant profile for Tomi, with shared interests and the plan they're going to", "A participant's profile"),
          phone("wego-send-request", "WE-GO send-request sheet with an optional note and quick-note suggestions", "Send a request"),
        ],
      },
      {
        kicker: "Design decisions",
        title: "Designed for meeting strangers safely",
        points: [
          {
            title: "Both people choose",
            text: "A chat only opens when the other person accepts. Declining is private, so saying no never feels awkward.",
          },
          {
            title: "Public places only",
            text: "Hosts pick a public meeting place that everyone can see, and the app reminds you to let a friend know where you're going. Profiles and chats have report and block options.",
          },
          {
            title: "Common ground up front",
            text: "Every person in a plan shows 'You both like...', so choosing who to ask is based on shared interests, not just a photo.",
          },
          {
            title: "Company size is a real choice",
            text: "One person, a small group or a bigger group: hosts set it, and visitors can filter by it alongside date, distance, category and cost in CFA.",
          },
        ],
        shots: [
          phone("wego-requests", "WE-GO requests screen with Accept and Decline, noting that declining is private", "Requests: declining is private"),
          phone("wego-going-together", "WE-GO 'You're going together!' confirmation with a safety reminder to meet at the plan's public spot", "Matched, with a safety reminder"),
          phone("wego-chat", "WE-GO chat with Tomi, with quick replies: On my way, I'm here, Running late", "Chat with quick replies for the day"),
        ],
      },
      {
        kicker: "Hosting",
        title: "Create a plan in three steps",
        body: [
          "Hosts describe the plan, set when and where, then choose who they're looking for: group size, spots to fill and whether to approve people before they join. A preview shows exactly how others will see it before it goes live.",
        ],
        shots: [
          phone("wego-create-1", "WE-GO create plan step 1: title, category and description", "Step 1: basics"),
          phone("wego-create-2", "WE-GO create plan step 2: date, time, public meeting place and cost", "Step 2: when and where"),
          phone("wego-create-3", "WE-GO create plan step 3: group size, spots, who can join and approval toggle", "Step 3: company"),
          phone("wego-my-plans", "WE-GO My plans screen listing a plan the user is going to and one they're hosting", "My plans"),
        ],
      },
    ],
  },
  {
    slug: "temu-product-comparison",
    no: "03",
    title: "A Better Way to Compare Before Buying",
    short: "Compare Before Buying",
    discipline: "design",
    medium: "UX/UI design · Product design · Feature improvement",
    statuses: ["Concept", "Academic"],
    tone: "peach",
    badge: { value: "100/100", label: "Assignment score" },
    meta: [
      { label: "Product context", value: "Temu mobile shopping (proposed concept, not a live feature)" },
      { label: "Product explored", value: "Samsung Galaxy Buds" },
      { label: "Duration", value: "2 weeks" },
    ],
    summary:
      "A proposed comparison feature for Temu that lets shoppers put similar products side by side instead of jumping between listings. Explored through Samsung Galaxy Buds.",
    intro:
      "This UX/UI course assignment explores one small but real moment in online shopping: choosing between several similar products. Instead of redesigning Temu, I proposed a comparison feature that fits into the existing journey, then worked it through research, a user flow and low-fidelity wireframes.",
    role: ["User research", "User flow", "Low-fidelity wireframes"],
    stack: ["Figma", "Tally (survey)"],
    links: [],
    cover: {
      src: "/exhibits/temu-cover.webp",
      alt: "Four low-fidelity wireframes: search results, a comparison list, a side-by-side comparison table and a choose-your-product screen",
      caption: "Low-fidelity wireframes: search, comparison list, side-by-side compare and choose.",
      width: 1440,
      height: 900,
      device: "desktop",
    },
    sections: [
      {
        kicker: "The background",
        title: "More choice doesn't always make choosing easier",
        body: [
          "A shopper looking for Samsung Galaxy Buds on Temu finds several similar listings. To understand each one's price, ratings and specifications, they have to open them one by one and remember what they saw on the last page.",
          "That back and forth adds effort right at the moment of decision. The project focuses on improving just this part of the shopping experience.",
        ],
      },
      {
        kicker: "Understanding the problem",
        title: "Asking shoppers how they compare today",
        body: [
          "I ran a short online survey with four Temu users about how they shop, what gets in the way and what they'd like to see improved. The research objective was to understand what stops people from choosing confidently between similar products.",
        ],
        points: [
          { title: "3 of 4", text: "use Temu mainly for deals and discounts." },
          { title: "2 of 4", text: "reported difficulty comparing product options." },
          { title: "2 of 4", text: "rated the current comparison experience as dissatisfying." },
          {
            title: "Issues they raised",
            text: "Comparing specifications and prices across products, cluttered navigation, trusting reviews and judging quality, and concerns around checkout, delivery and returns.",
          },
        ],
      },
      {
        kicker: "The problem",
        title: "How might we help shoppers compare similar products without switching between listings?",
        body: [
          "When product information is spread across separate pages, shoppers compare details manually and rely on memory. That makes it harder to see the differences quickly and to know which product suits them best.",
        ],
      },
      {
        kicker: "The opportunity",
        title: "Add one feature, don't rebuild the store",
        body: [
          "The proposed solution lets shoppers select several products and view them side by side, focusing on price, customer ratings, specifications and other relevant details. The aim is to make differences obvious and reduce the effort of weighing up alternatives.",
        ],
      },
      {
        kicker: "User flow",
        title: "The proposed journey, from browsing to checkout",
        steps: [
          "Browse or search products",
          "Find a product of interest",
          "Select products to compare",
          "Open the comparison view",
          "Review side by side",
          "Choose the preferred option",
          "Continue to checkout",
        ],
        body: [
          "If the shopper isn't satisfied after comparing, the flow loops back to the comparison list so they can add or remove items.",
        ],
        shots: [
          {
            src: "/exhibits/temu-flow.webp",
            alt: "Temu user flow diagram: open Temu, search or browse, view results, select items to compare, open comparison list, compare side by side, choose preferred product (loop back if not satisfied), add to cart, checkout, place order, order confirmation",
            caption: "The user flow, with a loop back to the comparison list when the shopper isn't satisfied.",
            width: 2000,
            height: 836,
            device: "desktop",
          },
        ],
      },
      {
        kicker: "UX approach",
        title: "Why the comparison works the way it does",
        points: [
          {
            title: "Deliberate product selection",
            text: "Shoppers tick products straight from search results into a comparison list, so they never have to remember listings they've already seen.",
          },
          {
            title: "Side by side",
            text: "Putting products in one view makes differences visible at a glance, without repeatedly navigating between pages.",
          },
          {
            title: "A scannable hierarchy",
            text: "Price, rating and reviews come first, then specifications like Bluetooth version, noise cancellation, battery life and water resistance, in consistent rows that are easy to scan.",
          },
          {
            title: "A clear way out",
            text: "The comparison ends in a decision: select a product, add it to the cart and continue to checkout, or keep shopping.",
          },
        ],
      },
      {
        kicker: "Wireframes",
        title: "Selecting, comparing and choosing",
        shots: [
          {
            src: "/exhibits/temu-search.webp",
            alt: "Wireframe: search results for wireless earbuds with a select circle on each product",
            caption: "Select from search results",
            width: 390,
            height: 847,
            device: "mobile",
          },
          {
            src: "/exhibits/temu-list.webp",
            alt: "Wireframe: comparison list of three Galaxy Buds with Compare Now (3) and Continue Shopping",
            caption: "Comparison list",
            width: 390,
            height: 847,
            device: "mobile",
          },
          {
            src: "/exhibits/temu-compare.webp",
            alt: "Wireframe: side-by-side comparison of three products by price, rating, reviews, Bluetooth, noise cancellation, battery life and water resistance",
            caption: "Side-by-side comparison",
            width: 390,
            height: 847,
            device: "mobile",
          },
          {
            src: "/exhibits/temu-choose.webp",
            alt: "Wireframe: choose your product, with one product selected and Add to cart",
            caption: "Choose and add to cart",
            width: 390,
            height: 847,
            device: "mobile",
          },
        ],
      },
      {
        kicker: "Into checkout",
        title: "The decision carries straight through",
        shots: [
          {
            src: "/exhibits/temu-cart.webp",
            alt: "Wireframe: shopping cart with the chosen Galaxy Buds and accessories",
            caption: "Cart",
            width: 390,
            height: 847,
            device: "mobile",
          },
          {
            src: "/exhibits/temu-checkout.webp",
            alt: "Wireframe: checkout with shipping address, payment method and totals",
            caption: "Checkout",
            width: 390,
            height: 847,
            device: "mobile",
          },
          {
            src: "/exhibits/temu-confirmation.webp",
            alt: "Wireframe: order placed successfully, with order details and estimated delivery",
            caption: "Order confirmation",
            width: 390,
            height: 847,
            device: "mobile",
          },
        ],
      },
      {
        kicker: "Outcome",
        title: "A low-fidelity concept for comparing with confidence",
        body: [
          "The project resulted in a low-fidelity UX concept for a product comparison feature within Temu's shopping experience, bringing the relevant information together so shoppers can weigh alternatives in one place.",
        ],
        stat: {
          value: "100/100",
          label: "Assignment assessment",
          text: "The assessment recognised the clarity of the problem understanding, user needs, user flow and wireframing.",
        },
      },
      {
        kicker: "What I learned",
        title: "Small fixes can matter as much as new products",
        body: [
          "This project reinforced how valuable it is to look for friction inside experiences that already exist. A useful feature doesn't have to be a whole new product. Sometimes improving one specific interaction is what makes the experience more convenient.",
          "It also showed me how closely problem definition, user needs, information organisation and interface design depend on each other.",
        ],
      },
    ],
  },
  {
    slug: "sweetsips",
    no: "04",
    title: "SweetSips",
    discipline: "both",
    medium: "Brand website & ordering experience",
    year: "2025",
    statuses: ["Completed", "Academic"],
    tone: "coral",
    summary:
      "A bright, animated website for a student-run parfait and smoothie brand in Cotonou: smoothies that change on their own, a parfait that builds as you scroll, topping customisation and a delivery checkout.",
    intro:
      "SweetSips is a health-focused parfait and smoothie brand based in Cotonou, started by a student team as a school entrepreneurship project, with me as COO. I designed and built the website on my own, to introduce the brand, present the menu and let customers place an order. In 2026 I redesigned it with a new look and motion.",
    role: ["Sole web designer & developer", "COO of the student team"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Vercel"],
    links: [
      { label: "Visit the live site", href: "https://sweetsips-landing-page-project.vercel.app/" },
    ],
    cover: desk(
      "sweetsips-hero",
      "SweetSips homepage: a mango smoothie on a warm yellow background with the headline 'Mango Burst' and an Add for 1,800 CFA button",
      "The homepage cycles through the four smoothies on its own, changing colour with each one.",
    ),
    secondary: phone("sweetsips-mobile", "SweetSips homepage on a phone", "The same moving hero on mobile, with the cart always in reach."),
    sections: [
      {
        kicker: "The brief",
        title: "Make healthy feel like a treat",
        body: [
          "The brand promise is simple: fresh, hygienic, affordable fruit blends for busy people in the city. The site needed to sell that in a glance, then get out of the way so customers could order.",
        ],
      },
      {
        kicker: "Where it started",
        title: "A good menu in a template",
        body: [
          "The first version, from 2025, did its job: it showed the menu and took orders. But it looked like many other sites built from a template, the photos sat in boxes so the food never stood out, and a few things only pretended to work.",
        ],
        points: [
          { title: "Generic look", text: "Default type and colours that could belong to any brand." },
          { title: "Food in boxes", text: "Small card photos, nothing that made you hungry at first glance." },
          { title: "A form that went nowhere", text: "The contact form showed a 'sent' message without sending anything." },
          { title: "Placeholder links", text: "The footer's social buttons pointed to the Instagram and TikTok home pages." },
        ],
        shots: [
          desk("sweetsips-before", "The 2025 SweetSips homepage: a coral-tinted photo banner with the headline 'Fresh Fruit Parfaits & Smoothies, Made with Love'", "Before: the 2025 homepage."),
        ],
      },
      {
        kicker: "Process",
        title: "Keep what was real, rebuild the rest",
        steps: [
          "Audited the old site and kept every real price, topping, delivery fee and team name.",
          "Set a new direction: a bold grotesque typeface and a fruit palette of berry, mango, leaf and cream.",
          "Drew the drinks and fruit in code first. They looked like illustrations, not food, so I dropped them.",
          "Made a matching set of product photos, same glass, light and angle, so every stage of the parfait lines up.",
          "Built the motion around those photos, then tested on desktop and phone until each step felt clean.",
        ],
      },
      {
        kicker: "The redesign",
        title: "Let the food do the moving",
        points: [
          { title: "A hero that changes flavour", text: "The smoothies take turns on their own, and the background, price and Add button change with each one." },
          { title: "Built layer by layer", text: "One scroll adds one layer: yogurt, granola, berries, tropical fruit, then the crown. The words and the photo always match." },
          { title: "Motion with manners", text: "Visitors who turn off motion on their device get the finished picture, without the movement." },
        ],
        shots: [
          desk("sweetsips-story", "SweetSips 'Built layer by layer' section on step 5 of 5, 'Crown it', with a full parfait in a tall glass", "Step five of the parfait story: the finished cup."),
        ],
      },
      {
        kicker: "Ordering",
        title: "From menu to doorstep on one page",
        points: [
          { title: "A menu you can taste", text: "Parfaits and smoothies are shown with photography, a short description and a price in CFA." },
          { title: "Build your own", text: "Start from the yogurt base and tap toppings, each priced so the total stays clear." },
          { title: "Delivery choices", text: "Checkout offers regular or shared delivery, with the delivery fee shown before the order is placed." },
        ],
        shots: [
          desk("sweetsips-menu", "SweetSips menu section with Parfaits and Smoothies tabs, parfait cards and prices in CFA", "The menu: two tabs, clear prices and one action per item."),
          desk("sweetsips-build", "SweetSips Build your own section with mango, strawberries and granola picked and a total of 2,500 CFA", "Build your own: tap toppings and watch the total."),
        ],
      },
      {
        kicker: "What I learned",
        title: "Real beats clever",
        body: [
          "The animations that worked were the simple ones built on real photos. Drawn fruit and pieces dropped into a glass looked like a collage, however carefully placed. Moving between real photos, one clear step at a time, felt like food.",
          "The other lesson was control: one scroll, one step. Letting people scroll freely through the parfait made the picture and the words drift apart.",
        ],
      },
    ],
  },
  {
    slug: "gamerzverse",
    no: "05",
    title: "GamerzVerse",
    discipline: "build",
    medium: "Web platform, front-end development",
    year: "2025",
    statuses: ["Concept", "Academic"],
    tone: "mint",
    summary:
      "A play-to-earn gaming platform concept featuring Whot, Ludo Naija and Ayo Olopon, with accounts, a wallet and leaderboards.",
    intro:
      "GamerzVerse is a concept for a play-to-earn gaming platform centred on familiar Nigerian games, created by a student team as a school project. I was the team's front-end developer and built the website: its pages, flows and interface.",
    role: ["Website build (front end)", "Front-end developer on the student team"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "Vercel"],
    links: [
      { label: "Visit the live site", href: "https://gamerzverse.vercel.app/" },
    ],
    cover: desk(
      "gamerzverse-hero",
      "GamerzVerse homepage: a dark hero with a hooded gamer holding a controller and the headline 'Play. Earn. Dominate.'",
      "Homepage. Dark, high-contrast and built around one line.",
    ),
    secondary: phone("gamerzverse-mobile", "GamerzVerse homepage on a phone", "The hero on mobile, with full-width actions."),
    sections: [
      {
        kicker: "The idea",
        title: "Games people already know, on a modern platform",
        body: [
          "Instead of unfamiliar titles, the platform is built around Whot, Ludo Naija and Ayo Olopon, games many players grew up with. Around them sit sign-up with email verification, a dashboard, a wallet, a leaderboard and a help chatbot.",
        ],
      },
      {
        kicker: "Interface",
        title: "Three steps, said three ways",
        body: [
          "Play, earn, withdraw: the same idea repeats in the hero, the how-it-works steps and the game marketplace, so a new visitor understands the platform before signing up.",
        ],
        shots: [
          desk("gamerzverse-how", "GamerzVerse 'How GamerzVerse Works' section with three numbered steps: Play, Earn, Withdraw", "How it works, in three numbered steps."),
          desk("gamerzverse-games", "GamerzVerse game marketplace with cards for Whot, Ludo Naija and Ayo Olopon", "The game marketplace. Player counts and point rates are demo values in the concept."),
        ],
      },
    ],
  },
  {
    slug: "gracelink-empire",
    no: "06",
    title: "GL Hairs Store",
    discipline: "both",
    medium: "E-commerce website, design & development",
    year: "2026",
    statuses: ["In progress", "Client project"],
    tone: "blush",
    summary:
      "An online store for a Nigerian hair business selling human hair, extensions and ponytails, with guest checkout, order tracking and bank-transfer payments.",
    intro:
      "GL Hairs Store is an e-commerce website I'm designing and building for a Nigerian hair business. It's in active development: the storefront, checkout and the owner's tools are working in a demo while the business's real products and details are connected.",
    role: ["Web design", "Front-end & back-end development", "Client project"],
    stack: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
    links: [],
    linkNote: "Not public yet. The live site will be linked here at launch.",
    cover: {
      src: "/exhibits/gracelink-hero.webp",
      alt: "GL Hairs Store homepage: straight human hair bundles on the left and curly ponytails on the right, with Shop Human Hair and Shop Ponytails buttons",
      caption: "Homepage. Two product photos, straight bundles and curly ponytails, lead straight into the main categories.",
      width: 1520,
      height: 730,
      device: "desktop",
    },
    sections: [
      {
        kicker: "The brief",
        title: "A real shop, without payment-gateway fees",
        body: [
          "The business sells in Naira and wanted to avoid the fees that come with payment gateways. So customers pay by bank transfer and the owner confirms each payment, instead of routing money through a provider. The work is making that flow feel simple for customers and manageable for the owner.",
        ],
      },
      {
        kicker: "Design decisions",
        title: "Built around how the business actually runs",
        points: [
          {
            title: "Delivery priced by area",
            text: "Delivery fees come from dispatch riders' area price lists, so most customers see their fee at checkout. For areas not on the list, the owner quotes a fee after the order and follows up on WhatsApp.",
          },
          {
            title: "Stock that stays honest",
            text: "Items stay on sale until the owner confirms payment. Confirming checks and deducts stock, and refuses if an item has sold out. Unpaid orders cancel automatically after a deadline.",
          },
          {
            title: "No account needed",
            text: "Customers can check out as guests and track every order from a dedicated page.",
          },
          {
            title: "Tools for the owner",
            text: "An admin area for confirming payments, setting delivery fees and keeping on top of orders that need attention.",
          },
        ],
      },
    ],
  },
  {
    slug: "brightdoor",
    no: "07",
    title: "Brightdoor Homes",
    short: "Brightdoor",
    discipline: "both",
    medium: "Real estate website, design & development",
    year: "2026",
    statuses: ["Concept"],
    tone: "peach",
    summary:
      "A Lagos property website that shows the full move-in cost of every rental and the title documents behind every sale, before anyone books an inspection.",
    intro:
      "Brightdoor Homes is a concept real estate website for Lagos that I designed and built on my own. I studied how people search for homes in Lagos and what goes wrong, then built the site around the two questions renters and buyers ask first: what will this really cost me, and are the papers real? The listings, prices and agents are samples.",
    role: ["Research", "UX/UI design", "Front-end development"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router", "Vercel"],
    links: [
      { label: "Explore the live concept", href: "/concepts/brightdoor/" },
    ],
    cover: {
      src: "/exhibits/brightdoor-hero.webp",
      alt: "Brightdoor homepage: an aerial photo of Lagos rooftops with the headline 'See the full price before you inspect.' and a rent or buy search box",
      caption: "Homepage. The promise is in the headline, and the search sits right under it.",
      width: 1520,
      height: 730,
      device: "desktop",
    },
    sections: [
      {
        kicker: "The problem",
        title: "The rent is never the price",
        body: [
          "In Lagos, a flat listed at one figure usually costs far more to move into. Agency fees, legal fees, caution deposits and service charges are added later, often at the inspection. Buyers face a different worry: whether the title documents for a property are genuine.",
          "Most property sites show the rent and leave the rest for a phone call. Brightdoor puts all of it on the page.",
        ],
      },
      {
        kicker: "Search",
        title: "Every card shows the move-in total",
        body: [
          "Search results show the yearly rent and, under it, the full amount needed to move in, with a coloured bar that splits it into rent and fees. A map of Lagos sits beside the list, with each home's price pinned to its area.",
        ],
        shots: [
          {
            src: "/exhibits/brightdoor-search.webp",
            alt: "Brightdoor search page: '10 homes to rent', filters for area, budget and beds, listing cards with move-in totals, and a map of Lagos with price pins",
            caption: "Search. Filters across the top, cards with move-in totals, and price pins on a map of Lagos.",
            width: 1520,
            height: 730,
            device: "desktop",
          },
        ],
      },
      {
        kicker: "Design decisions",
        title: "Built around money and trust",
        points: [
          {
            title: "The total package",
            text: "Each rental breaks the move-in cost into rent, service charge, agency fee, legal fee and caution, and says what you'll pay from year two.",
          },
          {
            title: "Plan for it",
            text: "A small savings planner works out how much to put aside each month, and how that changes when you split the cost with flatmates.",
          },
          {
            title: "Title check",
            text: "Sale listings show which documents have been seen and checked, which are still in progress, and an estimate of the costs on top of the price.",
          },
          {
            title: "Free inspections",
            text: "Visitors pick a day and time and leave a WhatsApp number. No inspection fee, and the agent's usual reply time is shown.",
          },
        ],
        shots: [
          {
            src: "/exhibits/brightdoor-package.webp",
            alt: "Brightdoor listing page for a room and parlour in Surulere, with a total package of ₦1,920,000 broken into rent, service charge, agency fee, legal fee and caution deposit, beside a booking card",
            caption: "The total package on a rental, next to the inspection booking card.",
            width: 1520,
            height: 730,
            device: "desktop",
          },
          {
            src: "/exhibits/brightdoor-plan.webp",
            alt: "Brightdoor 'Plan for it' card: save ₦320,000 a month and you're ready in 6 months, with a months slider and options to split with 2 or 3 people",
            caption: "Plan for it: a slider for months and buttons for flatmates.",
            width: 1520,
            height: 730,
            device: "desktop",
          },
          {
            src: "/exhibits/brightdoor-title.webp",
            alt: "Brightdoor title check for a house for sale: 3 of 4 documents seen, with C of O, survey plan and building approval checked and Governor's Consent in progress, beside a budget of fees on top of the price",
            caption: "Title check on a sale, with the costs beyond the price.",
            width: 1520,
            height: 730,
            device: "desktop",
          },
        ],
      },
      {
        kicker: "For the agency",
        title: "A simple desk for the people behind the listings",
        body: [
          "The owner dashboard collects enquiries and inspection requests in one list, each with a status the team can update. Agents can add a listing and see the move-in total build as they type in the fees. In the demo, everything is saved in the visitor's own browser.",
        ],
        shots: [
          {
            src: "/exhibits/brightdoor-dashboard.webp",
            alt: "Brightdoor owner dashboard with counts for new enquiries, inspections booked, live listings and under offer, and a list of enquiries with statuses",
            caption: "The owner dashboard. Names and numbers are sample data.",
            width: 1520,
            height: 730,
            device: "desktop",
          },
        ],
      },
      {
        kicker: "What I learned",
        title: "Honest numbers are a design feature",
        body: [
          "The most useful parts of the site aren't visual tricks. They are numbers people usually have to ask for, shown clearly and early. Designing for trust meant deciding what to show before deciding how it looks.",
        ],
      },
    ],
  },
  {
    slug: "superb-naturals",
    no: "08",
    title: "Superb Naturals",
    discipline: "both",
    medium: "E-commerce website, Open Call",
    year: "2026",
    statuses: ["Completed", "Client project", "Open Call 2026"],
    tone: "mint",
    summary:
      "An online store for a Nigerian natural hair care brand, with a cart, delivery by location and bank-transfer checkout that ends on the owner's WhatsApp.",
    intro:
      "Superb Naturals makes hair growth oils, edge oil, shampoo, conditioner and beard care from raw herbs. It was the first of five businesses chosen for the studio's 2026 Open Call. The site is live on the brand's own domain, superbnaturals.com.ng.",
    role: ["Web design", "Front-end development"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Router", "Vercel"],
    links: [{ label: "Visit the website", href: "https://superbnaturals.com.ng" }],
    cover: {
      src: "/exhibits/oc-superb.webp",
      alt: "Superb Naturals homepage with the headline 'Unlock your hair's full potential.', a photo of a hair growth oil and Shop the range and Find my routine buttons",
      caption: "Homepage. The products lead, with delivery and bank transfer named under the buttons.",
      width: 1520,
      height: 730,
      device: "desktop",
    },
    sections: [
      {
        kicker: "The brief",
        title: "A shop without an admin panel",
        body: [
          "The owner makes products to order and doesn't keep stock to update, so the site needed to take orders, not manage inventory. Customers order on the site and everything after the order happens on WhatsApp, where she already talks to them.",
        ],
      },
      {
        kicker: "How ordering works",
        title: "From bag to WhatsApp in a few taps",
        steps: [
          "The customer adds products to the bag and enters their name, WhatsApp number and address.",
          "They pick their area, which adds the delivery fee, and get an order number and the bank details to pay into.",
          "One button opens the owner's WhatsApp with the whole order typed out, ready for the payment receipt.",
          "She confirms the payment in the chat and tells them when the order goes out.",
        ],
      },
      {
        kicker: "Design decisions",
        title: "Help choosing, not just buying",
        points: [
          { title: "Find my routine", text: "A short guide suggests products for the customer's hair, so first-time buyers know where to start." },
          { title: "Wash day", text: "A section shows how the products fit into a wash day, in the order they're used." },
          { title: "Honest delivery", text: "Delivery fees come up at checkout by area, so the total is clear before anyone pays." },
        ],
      },
      {
        kicker: "Inside the store",
        title: "Built to help people choose",
        shots: [
          { src: "/exhibits/oc-sn-cats.webp", alt: "Superb Naturals 'What does your hair need?' section with five hair concern cards: growth and thickness, thin edges, dandruff and itching, breakage, dry hard hair", caption: "Shop by hair concern, straight from the homepage.", width: 1520, height: 730, device: "desktop" },
          { src: "/exhibits/oc-sn-routine.webp", alt: "Superb Naturals 'Not sure where to start?' panel with a Find my routine button beside a photo of a woman's braids", caption: "A short quiz for first-time buyers.", width: 1520, height: 730, device: "desktop" },
          { src: "/exhibits/oc-sn-washday.webp", alt: "Superb Naturals 'Use them in this order' wash day routine: cleanse and condition, moisturise and seal, oil the scalp, finish the edges", caption: "Wash day, in the order the products are used.", width: 1520, height: 730, device: "desktop" },
          { src: "/exhibits/oc-sn-shop.webp", alt: "Superb Naturals All products page with filters by hair concern and product type, and product cards for oils and shampoo", caption: "The shop, filtered by concern or product type.", width: 1520, height: 730, device: "desktop" },
        ],
      },
    ],
  },
  {
    slug: "wogvintage-hub",
    no: "09",
    title: "WOGVINTAGE HUB",
    short: "WOGVINTAGE",
    discipline: "both",
    medium: "Fashion website, Open Call",
    year: "2026",
    statuses: ["Completed", "Client project", "Open Call 2026"],
    tone: "lavender",
    summary:
      "A website for a Nigerian vintage shirt seller where every piece is one of a kind, with a bag and checkout that sends the order to his WhatsApp.",
    intro:
      "WOGVINTAGE HUB sells unisex vintage shirts, and most pieces are one of a kind: when one sells, it's gone. It was one of five businesses chosen for the studio's 2026 Open Call. The site is finished and goes live once the domain is connected.",
    role: ["Web design", "Front-end development"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    links: [{ label: "Visit the website", href: "https://wogvintage-hub.pages.dev/" }],
    cover: {
      src: "/exhibits/oc-wog.webp",
      alt: "WOGVINTAGE HUB homepage: a model in a printed vintage shirt beside the headline 'Loud prints for everyone.', a N13k every shirt, Unisex fits everyone card and a Shop the rail button",
      caption: "Homepage. The price and the fit are said once, right next to the headline.",
      width: 1520,
      height: 730,
      device: "desktop",
    },
    sections: [
      {
        kicker: "The brief",
        title: "Stock that changes every week",
        body: [
          "New shirts arrive often and sell fast, and every shirt is one price. The site needed to show what's on the rail now and make ordering as quick as sending a message.",
        ],
      },
      {
        kicker: "Design decisions",
        title: "Built like the rail in his shop",
        points: [
          { title: "One price, said once", text: "Every shirt costs the same, so the price sits in one card beside the headline instead of being repeated on every piece." },
          { title: "Bag and WhatsApp checkout", text: "Customers add shirts to a bag, enter their delivery details and send the order to his WhatsApp with their payment receipt." },
          { title: "He adds the stock", text: "A simple content manager lets him upload new shirts with photos and mark pieces sold from his phone, so the rail stays current without me." },
          { title: "Loud, on purpose", text: "Cobalt and sunflower yellow, chosen with the owner, to match the prints he sells." },
        ],
      },
      {
        kicker: "Inside the shop",
        title: "A rail you can scroll through",
        shots: [
          { src: "/exhibits/oc-wog-rail.webp", alt: "WOGVINTAGE HUB 'The rail' section: printed shirts hanging on a drawn rail, each tagged N13,000", caption: "The rail: shirts hang like they do in the shop.", width: 1520, height: 730, device: "desktop" },
          { src: "/exhibits/oc-wog-tv.webp", alt: "WOGVINTAGE HUB 'Rail TV' section with three short videos of shirts on the rail", caption: "Rail TV: short videos from the shop.", width: 1520, height: 730, device: "desktop" },
          { src: "/exhibits/oc-wog-how.webp", alt: "WOGVINTAGE HUB 'How to order' receipt: bag a shirt, add your address, pay by transfer, send receipt on WhatsApp", caption: "How to order, drawn as a receipt.", width: 1520, height: 730, device: "desktop" },
        ],
      },
    ],
  },
  {
    slug: "osy-fashion-home",
    no: "10",
    title: "O.S.Y Fashion Home",
    short: "O.S.Y",
    discipline: "both",
    medium: "Fashion website, Open Call",
    year: "2026",
    statuses: ["In progress", "Client project", "Open Call 2026"],
    tone: "butter",
    summary:
      "A website for a made-to-measure womenswear designer, built around custom orders: customers send the style they want and their measurements online.",
    intro:
      "O.S.Y Fashion Home sews made-to-measure womenswear in Nigeria and runs like a tailor shop. It was one of five businesses chosen for the studio's 2026 Open Call. The first version is with the owner, and I'm adding her feedback and new photos.",
    role: ["Web design", "Front-end development"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    links: [],
    linkNote: "The live site will be linked here at launch.",
    cover: {
      src: "/exhibits/oc-osy.webp",
      alt: "O.S.Y Fashion Home homepage with the headline 'Made to measure, sewn to be seen.' and Start your order and Come in for a fitting buttons",
      caption: "Homepage. Two ways in: order online or book a fitting.",
      width: 1520,
      height: 730,
      device: "desktop",
    },
    sections: [
      {
        kicker: "The brief",
        title: "A tailor shop, online",
        body: [
          "Most of her work is custom, so a plain gallery wasn't enough. The site walks customers through what a tailor needs: the style, the event date and the measurements.",
        ],
      },
      {
        kicker: "Design decisions",
        title: "Every page answers a customer question",
        points: [
          { title: "Order", text: "Customers send the style they love and their event date." },
          { title: "Measurements", text: "A guide to the measurements she needs, sent online instead of over the phone." },
          { title: "Fitting and visit", text: "For customers who'd rather come in, with the details in one place." },
          { title: "Gallery", text: "Past outfits sorted by gowns and dresses, kaftans and lace sets." },
        ],
      },
      {
        kicker: "Inside the site",
        title: "From style to fitting",
        shots: [
          { src: "/exhibits/oc-osy-gallery.webp", alt: "O.S.Y Fashion Home gallery with filters for gowns and dresses, kaftans and lace sets, and photos of customers in their outfits", caption: "The gallery, filtered by style.", width: 1520, height: 730, device: "desktop" },
          { src: "/exhibits/oc-osy-how.webp", alt: "O.S.Y 'How ordering works' in four steps: send your style, we tell you what we need, send your measurements, we sew and you try it on", caption: "How ordering works, in four steps.", width: 1520, height: 730, device: "desktop" },
          { src: "/exhibits/oc-osy-order.webp", alt: "O.S.Y order form: your name, what we are making, your fabric, beside a What happens next card", caption: "The order form, with what happens next beside it.", width: 1520, height: 730, device: "desktop" },
          { src: "/exhibits/oc-osy-measure.webp", alt: "O.S.Y 'How to take your measurements' guide with illustrated cards for shoulder, bust, under bust and waist", caption: "A measuring guide, one card per measurement.", width: 1520, height: 730, device: "desktop" },
        ],
      },
    ],
  },
  {
    slug: "bizqueen-cleaning",
    no: "11",
    title: "BizQueen Cleaning Services",
    short: "BizQueen",
    discipline: "both",
    medium: "Service business website, Open Call",
    year: "2026",
    statuses: ["Completed", "Client project", "Open Call 2026"],
    tone: "coral",
    summary:
      "A website for a deep and industrial cleaning company in Lagos, led by before-and-after photos of real jobs, with quotes on WhatsApp.",
    intro:
      "BizQueen cleans homes, offices, factories and new buildings, in Lagos and outside it. It was one of five businesses chosen for the studio's 2026 Open Call. The site is live, with her services, before-and-after photos and a quote form.",
    role: ["Web design", "Front-end development"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    links: [{ label: "Visit the website", href: "https://ferasstudio.vercel.app/demos/bizqueen-cleaning/" }],
    cover: {
      src: "/exhibits/oc-bizqueen.webp",
      alt: "BizQueen homepage with the headline 'We clean what others skip.' beside a before and after photo of a kitchen, and Get a free quote and See our work buttons",
      caption: "Homepage. Her own before and after photos do the selling.",
      width: 1520,
      height: 730,
      device: "desktop",
    },
    sections: [
      {
        kicker: "The brief",
        title: "Show the work",
        body: [
          "Cleaning is hard to judge before you've seen it, so the site leads with real before and after photos from her jobs: rusted bathtubs, stained toilets, kitchens buried in dust.",
        ],
      },
      {
        kicker: "Design decisions",
        title: "From photo to quote",
        points: [
          { title: "Before and after", text: "Each photo starts as the job was found; tapping it shows the finished result." },
          { title: "Services and areas", text: "What she cleans and where she works, so customers know before they ask." },
          { title: "Quotes on WhatsApp", text: "Every quote button opens a WhatsApp chat with her." },
        ],
      },
      {
        kicker: "Inside the site",
        title: "Proof first, then the quote",
        shots: [
          { src: "/exhibits/oc-biz-work.webp", alt: "BizQueen 'Don't take our word for it' section with after photos of a cleaned bathtub and toilet, each with a See before button", caption: "Tap a photo to see the job before cleaning.", width: 1520, height: 730, device: "desktop" },
          { src: "/exhibits/oc-biz-services.webp", alt: "BizQueen 'Two services, done properly': deep cleaning and industrial cleaning, each with a photo and a checklist", caption: "Two services, each with what's included.", width: 1520, height: 730, device: "desktop" },
          { src: "/exhibits/oc-biz-quote.webp", alt: "BizQueen quote form: what do you need, what are we cleaning, with three steps ending in a quote on WhatsApp", caption: "The quote form, sent to WhatsApp.", width: 1520, height: 730, device: "desktop" },
          { src: "/exhibits/oc-biz-areas.webp", alt: "BizQueen 'All over Lagos, and beyond it' with an area search and a list of Lagos areas served", caption: "Areas served, with a search box.", width: 1520, height: 730, device: "desktop" },
        ],
      },
    ],
  },
  {
    slug: "alert-ng",
    no: "12",
    title: "ALERT NG",
    discipline: "both",
    medium: "Product waitlist website, Open Call",
    year: "2026",
    statuses: ["Completed", "Client project", "Open Call 2026"],
    tone: "blush",
    summary:
      "A waitlist website for ALERT NG, a security alert app in development by DAMS Technologies, explaining the app and collecting early sign-ups.",
    intro:
      "DAMS Technologies was the fifth business chosen for the studio's 2026 Open Call. The business already had its own website, so its Open Call site is for ALERT NG, an app it's building to keep communities informed about security threats and emergencies near them. Two designs were shared, and the owner chose the studio's own take, built around caution-tape yellow.",
    role: ["Web design", "Front-end development"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    links: [{ label: "Visit the website", href: "https://stayalert.ng" }],
    cover: {
      src: "/exhibits/oc-alertng.webp",
      alt: "ALERT NG homepage on a black background with the headline 'Stay Aware. Stay Alert. Stay Safe.' and ALERT in a yellow block, an email field and a pixel map of Nigeria with a sample Lagos alert",
      caption: "Homepage. The promise, the waitlist and a sample alert on one screen.",
      width: 1520,
      height: 730,
      device: "desktop",
    },
    sections: [
      {
        kicker: "The brief",
        title: "Explain an app that isn't out yet",
        body: [
          "The app is still being built, so the site's job is to explain what it will do and get people on the waitlist before launch.",
        ],
      },
      {
        kicker: "Design decisions",
        title: "Calm, not alarming",
        points: [
          { title: "Caution yellow, not red", text: "Yellow says pay attention without causing panic, so it carries the buttons and key words while red is kept for small alert marks." },
          { title: "Show the alert", text: "A pixel map of Nigeria in the hero shows a sample alert, so the idea is clear at a glance." },
          { title: "One action", text: "Every section leads back to joining the waitlist." },
        ],
      },
      {
        kicker: "Inside the site",
        title: "The problem, how it works, early access",
        shots: [
          { src: "/exhibits/oc-al-problem.webp", alt: "ALERT NG 'When every second matters, information matters' on a cream background with four problem cards: delayed information, unaware communities, fragmented communication, limited emergency awareness", caption: "The problem the app answers.", width: 1520, height: 730, device: "desktop" },
          { src: "/exhibits/oc-al-how.webp", alt: "ALERT NG 'Awareness starts with information' with three numbered steps joined by a dotted line: incident awareness, relevant alerts, authority awareness", caption: "How it will work, in three steps.", width: 1520, height: 730, device: "desktop" },
          { src: "/exhibits/oc-al-waitlist.webp", alt: "ALERT NG 'Be among the first to know' early access panel with a three-step sign-up starting with an email field", caption: "The waitlist, in three short steps.", width: 1520, height: 730, device: "desktop" },
        ],
      },
    ],
  },
];

/* Works in the studio: real, ongoing, not yet ready to hang. */
export const inStudio: { title: string; medium: string; status: string; tone: Tone; text: string }[] = [];

export const toneStyles: Record<Tone, { bg: string; soft: string; ink: string; hex: string }> = {
  lavender: { bg: "bg-lavender", soft: "bg-lavender-soft", ink: "text-lavender-ink", hex: "#C5B8F1" },
  coral: { bg: "bg-coral", soft: "bg-coral-soft", ink: "text-coral-ink", hex: "#F28B79" },
  mint: { bg: "bg-mint", soft: "bg-mint-soft", ink: "text-mint-ink", hex: "#B9E2D1" },
  butter: { bg: "bg-butter", soft: "bg-butter-soft", ink: "text-butter-ink", hex: "#F5ECA7" },
  blush: { bg: "bg-blush", soft: "bg-blush-soft", ink: "text-blush-ink", hex: "#F2C3D2" },
  peach: { bg: "bg-peach", soft: "bg-peach-soft", ink: "text-peach-ink", hex: "#F6C4A3" },
};

export const getExhibit = (slug?: string) => exhibits.find((e) => e.slug === slug);
