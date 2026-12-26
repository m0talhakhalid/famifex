// English site text. Russian (data.ru.ts) is the main language; keep the two saying the same thing.
// Rules: Famifex is always described as a company that provides services, never as a team, an agency or people. Only true facts, no names, no education or other personal background, no location, no invented figures, no long dashes or ellipsis characters.
import type { Content } from "./types";

export const en: Content = {
  tagline: "Marketing, social media, automation and AI for business",
  languages: ["Russian", "English"],

  hero: {
    headline: "We help you win customers and take routine work off your hands",
    sub: "Famifex is a company that provides marketing, social media, automation and AI services to businesses in Central Asia, in Russian and English.",
    primaryCta: "Discuss your task",
    secondaryCta: "See our work",
  },

  servicesIntro: "Take one service or combine them: the ad brings a person in, the bot answers, and the request reaches your manager by itself.",

  services: [
    {
      slug: "social-media-marketing",
      title: "Social media marketing",
      short: "Social media",
      summary: "A posting plan, posts, stories and banners in one style, plus paid promotion.",
      intro:
        "We take over your company's social media: decide what to write about and for whom, plan the posts, prepare the text and pictures, and promote what people respond to. You approve posts in advance and always know what goes out next week.",
      deliverables: ["A posting plan for the agreed period", "Text for posts and stories", "Banners and carousels in your style", "Paid promotion of posts", "A report on what worked"],
      capabilities: ["Topics and formats for your audience", "Posts, carousels and stories", "Banners for social media", "Blog articles", "Versions for different countries", "Paid promotion on social media"],
      steps: [
        { name: "Getting to know you", body: "We talk, look at your pages and your competitors' pages, and choose the platforms and the goal." },
        { name: "Plan and style", body: "We suggest topics, a posting plan and sample designs. You edit and approve them." },
        { name: "Posting", body: "We prepare and publish to the plan. You see every post before it goes out." },
        { name: "Results", body: "We show which topics and formats worked and build the next plan on that." },
      ],
      inputs: ["Links to your pages", "Photos of your products, staff or premises", "Your logo and brand colours, if you have them", "Someone on your side who approves posts"],
      tools: ["Social media ad accounts", "Google blogs", "Google Sheets"],
      faq: [
        { q: "Which social networks do you work with?", a: "We choose them on the first call: we look at where your customers already are and what you can keep up. Two pages run well are better than five updated now and then." },
        { q: "Which languages do you write in?", a: "Russian and English. Text in Kazakh, Uzbek and Kyrgyz is prepared together with you or with a native speaker, so that it sounds natural." },
        { q: "Do you need photos from us?", a: "Pictures of your products, staff and premises help a lot. If you have few, we start with graphics and text and suggest what is worth photographing." },
      ],
    },
    {
      slug: "digital-marketing",
      title: "Advertising and creatives",
      short: "Ads and creatives",
      summary: "Paid campaigns on social media, banners in every format you need and versions for different countries.",
      intro:
        "We launch and run paid advertising: define the audience, write the text, design the banners and change them as results come in. We ran B2B campaigns for Moscow-based companies from 2023 to 2025 and have made banners for different countries.",
      deliverables: ["A campaign plan: audience, goal, platforms", "Banners and text in the formats you need", "Launch and day-to-day management", "The page the ad leads to", "A report for each channel"],
      capabilities: ["Paid social media advertising", "B2B advertising", "Banners for social media and websites", "Text and scripts for banners", "Ad versions for different countries", "Landing page design"],
      steps: [
        { name: "Goal and audience", body: "We agree who we are looking for, in which countries, and what a good result looks like." },
        { name: "Creatives", body: "We prepare several versions of the banners and text so there is something to compare." },
        { name: "Launch", body: "We start the campaign, watch it and replace the ads that do not work." },
        { name: "Report", body: "We show the path from view to request: what each channel brought and what to do next." },
      ],
      inputs: ["A description of your product and its price", "The countries and cities you sell in", "Earlier ads and their results, if you have any", "Access to your ad accounts"],
      tools: ["Social media ad accounts", "Banner and creative design", "Google blogs", "LinkedIn"],
      faq: [
        { q: "Is the ad budget included in the price?", a: "The proposal lists the price of our work and the ad budget separately, so you can see what you are paying for." },
        { q: "Can you make ads for several countries?", a: "Yes. We have made banners for different countries and know that translation alone is not enough: the tone, the picture and the format change too." },
        { q: "Do you guarantee a number of leads?", a: "No, nobody can honestly promise that in advance. You can start with a small trial campaign, look at the result and decide whether to continue." },
      ],
    },
    {
      slug: "sales-operations",
      title: "Email, leads and sales",
      short: "Email and leads",
      summary: "Lists of potential customers, personal emails, email sequences and material for your sales team.",
      intro:
        "We help your sales team start conversations and keep them going. We build company lists, write emails and LinkedIn messages, set up email sequences for new and existing customers, and run it all as a funnel where every step is visible.",
      deliverables: ["A list of companies and contacts from public sources", "Email and message text", "An email sequence for new customers", "A funnel tracker with every contact", "A sales presentation"],
      capabilities: ["Sourcing contacts from public sources", "Personal emails and LinkedIn messages", "Email sequences with segments and personal fields", "Presentations and material in your style", "Sales strategy", "The customer's path from first purchase to referral"],
      steps: [
        { name: "Who to look for", body: "We describe the right customer: industry, size, country, job title." },
        { name: "List and text", body: "We build the list and write the emails. You approve both before anything is sent." },
        { name: "Sending", body: "We write in small batches, record the replies and pass warm contacts to your manager." },
        { name: "Review", body: "We look at where people drop out and change the text, the list or the offer." },
      ],
      inputs: ["A description of your best customer", "A presentation or product description", "An email address to send from", "A manager who will answer the requests"],
      tools: ["Google Sheets", "LinkedIn", "Google Apps Script", "n8n"],
      faq: [
        { q: "Where do the contacts come from?", a: "From public sources: company websites, directories and public profiles. You see the lists before anything is sent." },
        { q: "How do we know the outreach is working?", a: "Every contact is recorded in a tracker: who was contacted, who replied, who has a call booked. We have run a funnel of more than 150 contacts this way." },
        { q: "Do you also work with existing customers?", a: "Yes. We have set up a customer journey for three segments and managed contract renewals for US and Canadian clients." },
      ],
    },
    {
      slug: "marketing-automation",
      title: "Marketing and sales automation",
      short: "Automation",
      summary: "Requests, emails, reminders and reports that run themselves, on n8n, Google Sheets and scripts.",
      intro:
        "We find the work your staff repeat every day and hand it to software. A website request lands in the table by itself, the customer gets an email, the manager sees a message, and a late payer gets a reminder. We mostly use n8n and the tools you already have.",
      deliverables: ["A map of the process before and after", "A working n8n workflow or script", "Emails and notifications", "A table or report that updates itself", "Instructions for your team"],
      capabilities: ["Passing on requests from ads and your website", "Sorting customers into segments", "Emails and reminders by event or date", "Reports in Google Sheets", "Reminders about unpaid invoices", "Reading data from documents and invoices", "Working with software that has no API"],
      steps: [
        { name: "Process review", body: "We follow a request with the people who handle it and find the manual steps that are not needed." },
        { name: "Build", body: "We build the workflow with the right tool: n8n, Google Apps Script or Python." },
        { name: "Check", body: "We run it next to the manual work on your data until the results match." },
        { name: "Handover", body: "We show your team how it works and leave instructions." },
      ],
      inputs: ["A description of the process as it runs today", "Sample tables, emails or documents", "Access to the services involved", "An employee who knows the process"],
      tools: ["n8n", "Google Apps Script", "Google Sheets", "Python", "Playwright", "Selenium"],
      faq: [
        { q: "Do we have to change our software?", a: "Usually not. We connect what you already use. If a program has no API, the data can be read straight from the screen." },
        { q: "What have you automated so far?", a: "Sorting customers into segments in n8n, emails about overdue invoices, issuing licence keys with a file sent to logistics, and a training log collected from a calendar." },
        { q: "What if a workflow breaks?", a: "You get the workflow itself and the instructions, so you do not depend on us. Support billed by the hour can also be agreed." },
      ],
    },
    {
      slug: "ai-machine-learning",
      title: "AI solutions",
      short: "AI solutions",
      summary: "Assistants that answer customers and staff from your documents, and AI inside your processes.",
      intro:
        "We build AI that does one clear job: answers questions from your documents and shows the source, sorts incoming messages, prepares draft text, keeps an eye on publications. We start with a small trial stage, so you see the benefit before spending more.",
      deliverables: ["An assistant that answers from your documents", "A link to the source in every answer", "A connection to your website or messenger", "Testing on your examples", "Instructions and source code"],
      capabilities: ["Chatbots on your documents that cite the source", "Agents that carry out a task step by step", "Text and drafts for your task", "Analysis of documents and messages", "Image recognition", "Models from OpenAI, Anthropic and Google Gemini, or models on your own server"],
      steps: [
        { name: "Task and examples", body: "We choose one task and collect sample questions with the right answers." },
        { name: "Trial version", body: "We build a first working version on part of your documents." },
        { name: "Testing", body: "We compare the answers with the examples and check separately that the assistant does not make things up." },
        { name: "Launch", body: "We connect it to your website, messenger or internal system and hand over the code." },
      ],
      inputs: ["The documents it should answer from", "Common questions from customers or staff", "Where the assistant should work", "Your data storage requirements, if any"],
      tools: ["OpenAI", "Anthropic", "Google Gemini", "n8n", "LangChain", "LangGraph", "PyTorch", "FastAPI"],
      faq: [
        { q: "Can the assistant make up an answer?", a: "We build it to answer from your documents and to show where the answer came from. If the documents do not contain the answer, it should say so and call a member of staff." },
        { q: "Will our data leave the company?", a: "That is your decision. We can connect a model from an outside provider or run an open model on your own server." },
        { q: "How much data do you need?", a: "For a document assistant, the documents themselves and a few dozen typical questions are enough." },
      ],
    },
    {
      slug: "web-app-software",
      title: "Websites and web apps",
      short: "Websites and apps",
      summary: "Landing pages, company websites, online stores and internal systems such as CRM and ERP.",
      intro:
        "We build websites that explain clearly what you sell and systems that are comfortable to work in. We take care of structure, design, text, development and launch. Our work includes a business system for a client that is in use today.",
      deliverables: ["Page structure and design", "Website text", "A website or app on your domain", "A version for phones", "Source code and access"],
      capabilities: ["Landing pages and company websites", "Online stores and marketplaces with chat", "Accounting, stock, purchasing and quotations", "Mobile apps", "Connections to other services through an API", "Cloud hosting and support"],
      steps: [
        { name: "Structure", body: "We decide which pages or sections are needed and what a person should do on them." },
        { name: "Design and text", body: "We show layouts with real text, so you can see how it will look." },
        { name: "Development", body: "We build in parts and send a link to a working version after each one." },
        { name: "Launch", body: "We publish on your domain and hand over the code and access." },
      ],
      inputs: ["The purpose of the website or system", "Examples you like", "Your logo, text and photos, if you have them", "Access to your domain and hosting"],
      tools: ["Next.js", "React", "TypeScript", "Node.js", "FastAPI", "Flutter", "PostgreSQL", "Docker", "AWS"],
      faq: [
        { q: "Can we change the website without you?", a: "Yes. We agree in advance which parts you will edit yourselves and show you how." },
        { q: "Can you build a system around our process?", a: "Yes. For one client we built a system that holds quotations, purchasing, stock, accounting and import and export in one place." },
        { q: "Who owns the website?", a: "You do. After full payment you receive the source code, the designs and the access." },
      ],
    },
  ],

  starters: [
    { service: "digital-marketing", title: "Trial ad campaign", body: "To test demand before spending more.", includes: ["Audience and goal", "Several versions of banners and text", "Launch and management", "Review of the results"] },
    { service: "social-media-marketing", title: "First month on social media", body: "To bring your pages to life in one style.", includes: ["Posting plan", "Text and banners", "Posting to the plan", "Report and plan for the next month"] },
    { service: "marketing-automation", title: "Requests without manual work", body: "So that no message gets lost.", includes: ["All requests in one table", "Email to the customer", "Message to the manager", "Instructions for your team"] },
    { service: "ai-machine-learning", title: "Trial AI assistant", body: "To see the benefit on part of your documents.", includes: ["Your documents and common questions", "Answers that cite the source", "Testing on examples", "A decision on whether to continue"] },
  ],

  areas: { marketing: "Marketing", automation: "Automation", ai: "AI", web: "Websites and systems" },
  workIntro: "Advertising, automation, AI and websites. Each piece of work says what it was: a client project, company experience or our own development.",

  cases: [
    {
      slug: "b2b-campaigns",
      title: "Paid B2B advertising for Moscow-based companies",
      summary: "Social media campaigns for a business audience, from 2023 to 2025.",
      task: "Find business customers through paid social media advertising. These buyers take longer to choose and look more closely, so an ad has to show the benefit to their work straight away.",
      done: ["Ran paid B2B campaigns for a marketing centre in Moscow.", "Prepared the banners and ad text.", "Changed the ads as results came in."],
      result: ["The campaigns ran from March 2023 to September 2025.", "This experience shapes how we launch ads now: a small trial first, then scale."],
      tools: ["Social media ad accounts", "Banners and text"],
    },
    {
      slug: "customer-segmentation",
      title: "Customers sorted into segments with n8n",
      summary: "The workflow works out which stage a customer has reached and what they need next.",
      task: "There are many customers, and each stage calls for different attention. Sorting them by hand is slow, and someone is always forgotten.",
      done: ["Described the customer journey for three segments.", "Divided it into three stages: activate, adopt, advocate.", "Built an n8n workflow that places customers in the right stage."],
      result: ["The workflow places customers in stages without manual sorting.", "Your staff can see who to write to and about what."],
      tools: ["n8n", "Google Sheets"],
    },
    {
      slug: "nexium-resume-tailor",
      title: "Nexium: AI for resumes",
      summary: "An app that rewrites a resume for a specific job. Runs on n8n and Google Gemini.",
      task: "Screening software compares a resume with the wording of the job post, so one general resume is often filtered out before a person sees it.",
      done: ["Built a web app that takes a resume and a job post.", "Put the processing steps together in n8n.", "Connected Google Gemini, which rewrites the text for the job."],
      result: ["The app is live and can be opened from the link.", "The same setup can prepare emails, product descriptions and quotations."],
      tools: ["n8n", "Google Gemini", "Next.js", "Supabase", "MongoDB"],
    },
    {
      slug: "creatives-by-country",
      title: "Banners for different countries",
      summary: "One idea with a separate version for each country: for social media, blogs and ads.",
      task: "People in different countries read the same ad differently. The language, the tone and the format all change.",
      done: ["Wrote scripts and text for the banners.", "Made versions of the banners for different countries.", "Prepared formats for social media and Google blogs."],
      result: ["Sets of banners for social media, blogs and advertising in different countries.", "A clear order of work: first the idea, then the country version, then the formats."],
      tools: ["Banner design", "Google blogs", "Social media"],
    },
    {
      slug: "outreach-funnel",
      title: "Email and LinkedIn as a funnel",
      summary: "Personal emails and messages with every step visible: contacted, replied, call booked.",
      task: "Outreach is often done blind: the emails went out, but nobody remembers who replied and what happened next.",
      done: ["Collected contacts from public sources and set priorities.", "Wrote personal emails and LinkedIn messages.", "Set up a tracker that records every step."],
      result: ["More than 150 contacts in one funnel.", "It is clear at which step people reply and at which they drop out."],
      tools: ["Google Sheets", "LinkedIn", "Email"],
    },
    {
      slug: "anoosh-qms",
      title: "Anoosh: a business system for a client",
      summary: "Quotations, purchasing, stock, accounting and import and export in one web application.",
      task: "Anoosh International needed to run all of these areas in one place rather than in separate programs and files.",
      done: ["Built a separate module for each area.", "Put them in one web application with a shared database.", "Launched the system in the cloud."],
      result: ["The system is live and can be opened from the link.", "All five areas are handled in one application."],
      tools: ["Next.js", "React", "Node.js", "PostgreSQL", "Supabase"],
    },
    {
      slug: "document-assistant",
      title: "Document assistant",
      summary: "Ask in plain words and get an answer from your own PDFs, text and pictures included.",
      task: "The answer is in the documents, but finding it means opening files, paging through them and comparing by hand.",
      done: ["Taught the system to search both text and pictures in PDFs.", "Added a language model that runs on its own server.", "In a separate project for financial documents, connected a choice of five model providers."],
      result: ["You can talk to your documents in a chat.", "The system can run so that files never leave your server."],
      tools: ["LLaMA 3.2", "LangChain", "FastAPI"],
    },
    {
      slug: "payment-reminders",
      title: "Reminders about unpaid invoices",
      summary: "A script reads the overdue report and emails customers by itself.",
      task: "Each customer with an overdue invoice had to be reminded separately, and writing the emails took time.",
      done: ["Started from the ordinary report of overdue invoices.", "Wrote a script that prepares an email for each invoice.", "Set up sending by email."],
      result: ["Emails are written from the report and sent automatically.", "Staff only need to talk to the people who reply."],
      tools: ["Google Apps Script", "Google Sheets", "Email"],
    },
    {
      slug: "website-design",
      title: "A website from idea to text",
      summary: "The full design of a web project: how it looks, how easy it is to use and what it says.",
      task: "Make a website that looks good and where people find what they need straight away.",
      done: ["Planned the structure and the visitor's path.", "Designed the pages.", "Wrote the text for the website and banners."],
      result: ["A web project with finished design and text.", "The website and the ads speak the same language."],
      tools: ["Web design", "Copywriting"],
    },
  ],

  projects: [
    { id: "lifecycle-emails", area: "marketing", title: "Email sequences for customers", description: "Emails by segment, with the recipient's details filled in." },
    { id: "sales-decks", area: "marketing", title: "Sales presentations", description: "Presentations and material in the company's style." },
    { id: "renewals", area: "automation", title: "Contract renewal tracking", description: "A table of US and Canadian clients whose data is cleaned on a schedule." },
    { id: "licence-keys", area: "automation", title: "Issuing licence keys", description: "A script assigns the key, prepares the file and sends it to logistics." },
    { id: "training-log", area: "automation", title: "Training log", description: "Sessions from the calendar are collected in one table." },
    { id: "source-monitoring", area: "ai", title: "Monitoring of open sources", description: "Several AI agents read more than 1,000 articles an hour and flag contradictions." },
    { id: "ai-text-check", area: "ai", title: "AI text check", description: "Tells human text from AI text with an F1 score of 99.59%." },
    { id: "image-captions", area: "ai", title: "Image captions", description: "The model looks at a picture and writes a caption for it." },
    { id: "virtual-try-on", area: "ai", title: "Virtual try-on", description: "Clothes from a photo are placed on a picture of a person." },
    { id: "sign-language", area: "ai", title: "Sign language translator", description: "Recognises American Sign Language in real time with 99.60% accuracy." },
    { id: "xsm-market", area: "web", title: "XSM Market", description: "A marketplace for buying and selling social media channels, with chat." },
    { id: "pawpal", area: "web", title: "PawPal", description: "A mobile app for pet owners with a chatbot." },
    { id: "lost-and-found", area: "web", title: "Lost and found portal", description: "A university website with real-time messages." },
    { id: "online-boutique", area: "web", title: "Online store in the cloud", description: "A demo store of 11 services running on AWS with monitoring." },
  ],

  about: {
    heading: "A marketing, automation and AI company",
    body: [
      "Famifex is a company that provides marketing, social media, automation and AI services. We help businesses find customers and serve them faster.",
      "All the services come from one company, so they work together: an ad brings in a request, and the request goes straight to your sales department. We work in Russian and English.",
    ],
  },
  facts: [
    "Paid B2B advertising for Moscow-based companies, 2023 to 2025",
    "Banners and text for different countries",
    "Contract renewals for US and Canadian clients",
    "A business system that a client uses today",
  ],
  expertiseIntro: "Famifex provides services in three areas.",
  expertise: [
    {
      slug: "marketing",
      name: "Marketing and social media",
      intro: "Advertising, content and everything your customer sees: from the first banner to the page where they leave a request.",
      strengths: ["Social media", "Paid advertising", "Banners", "Text", "Websites"],
      groups: [
        { title: "Advertising", items: ["Paid B2B campaigns for Moscow-based companies, 2023 to 2025", "Paid social media advertising", "Improving the results of campaigns already running"] },
        { title: "Content and design", items: ["Banners for different countries, social media and Google blogs", "Scripts and text for websites and banners", "Full design of a web project: look and ease of use"] },
      ],
    },
    {
      slug: "automation",
      name: "Automation and sales",
      intro: "Emails, requests, tables and reminders that run without manual work and keep customers from getting lost.",
      strengths: ["n8n", "Email and leads", "Google Sheets", "Reports", "Customer care"],
      groups: [
        { title: "Automation", items: ["Sorting customers into segments in n8n", "Emails about overdue invoices", "Issuing licence keys with a file sent to logistics", "A training log collected from the calendar"] },
        { title: "Sales and customers", items: ["Personal emails and LinkedIn, more than 150 contacts in the funnel", "Email sequences by segment", "A customer journey for three segments", "Contract renewals for US and Canadian clients"] },
      ],
    },
    {
      slug: "software",
      name: "AI and development",
      intro: "AI assistants, websites and the systems the rest of the work relies on.",
      strengths: ["AI assistants", "Agents", "Websites", "Apps", "Cloud"],
      groups: [
        { title: "AI", items: ["Document assistants that cite the source", "Agents that carry out a task step by step", "Checking the quality of answers before launch"] },
        { title: "Websites and systems", items: ["A business system for a client", "A marketplace with real-time chat", "Mobile apps", "Cloud hosting and monitoring"] },
      ],
    },
  ],
  tools: [
    { area: "Marketing", tools: ["Social media ad accounts", "Banner design", "Google blogs", "LinkedIn", "Email campaigns"] },
    { area: "Automation", tools: ["n8n", "Google Apps Script", "Google Sheets", "Python", "Playwright", "Selenium"] },
    { area: "AI", tools: ["OpenAI", "Anthropic", "Google Gemini", "Groq", "Cohere", "LangChain", "LangGraph", "PyTorch"] },
    { area: "Websites and apps", tools: ["Next.js", "React", "TypeScript", "Node.js", "FastAPI", "Flutter", "PostgreSQL", "Supabase"] },
    { area: "Cloud", tools: ["Docker", "Kubernetes", "AWS", "Terraform", "GitHub Actions"] },
  ],

  industries: [
    { name: "Shops and online retail", body: "Ads with a clear offer, active social media and requests that do not get lost in chats. We have experience with a marketplace with chat and with banners for different countries.", services: ["social-media-marketing", "digital-marketing", "marketing-automation"] },
    { name: "Companies that sell to businesses", body: "Paid B2B advertising, personal emails to decision makers and a funnel where every contact is visible. We have run such campaigns for Moscow-based companies.", services: ["digital-marketing", "sales-operations", "marketing-automation"] },
    { name: "Small and mid-sized businesses", body: "We start with what takes the most time: requests, invoices or reports. Ads and social media can follow.", services: ["marketing-automation", "social-media-marketing", "web-app-software"] },
    { name: "Schools, courses and universities", body: "Enrolment, answers to common questions, reminders and attendance records. We have worked with schools.", services: ["social-media-marketing", "ai-machine-learning", "marketing-automation"] },
    { name: "Companies entering a new country", body: "Ad versions for the new market, a website in several languages and first contacts with local partners.", services: ["digital-marketing", "sales-operations", "web-app-software"] },
    { name: "Startups and IT companies", body: "A first version of the product, an AI feature and a page to test demand.", services: ["web-app-software", "ai-machine-learning", "digital-marketing"] },
  ],

  engagement: {
    heading: "How we work",
    body: "First a conversation, then a written proposal with tasks, timing and price. Work starts once you agree with it.",
    models: [
      { name: "Trial stage", body: "A small paid task to see whether we suit each other. It is a good place to start." },
      { name: "Fixed-price project", body: "A clear result in stages: an ad campaign, a website, an automated workflow or an AI assistant." },
      { name: "Ongoing work", body: "Social media, ads, email and support from month to month, billed by the hour or for an agreed amount of work." },
    ],
  },
  process: [
    { name: "Call", body: "You tell us what you want to achieve and what you have tried. If needed, we sign a non-disclosure agreement first." },
    { name: "Proposal", body: "We send it in writing: what we will do, by when and what it costs." },
    { name: "Work in stages", body: "We show the result of each stage: designs, text, working automations. You comment along the way, not at the end." },
    { name: "Handover and support", body: "We hand over files, access and instructions. After full payment everything belongs to you. We can keep running the work with you afterwards." },
  ],

  contact: {
    heading: "Let's discuss your task",
    body: "Send a few words about your business and what you would like to improve, by WhatsApp, Telegram or email. We will suggest where to start.",
  },
  footerBlurb: "Marketing, social media, automation and AI for companies in Central Asia.",
};
