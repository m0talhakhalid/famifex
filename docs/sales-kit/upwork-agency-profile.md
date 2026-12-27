# Upwork agency profile: Famifex

Copy each block into the matching field of the Upwork agency profile editor. Limits used here (check the live editor before publishing, Upwork changes them):

| Field | Limit used in this kit | Source |
| --- | --- | --- |
| Agency tagline or title | 70 characters | Upwork profile title limit, reported by Snipework (2026) |
| Agency overview | 5,000 characters, first 200 to 250 visible before "more" | Snipework (2026); not confirmed for agencies, so the overview below is kept near 2,750 |
| Services | up to 10 | Upwork agency profile guide |
| Skills | 15 (reported as 20 since spring 2026) | Upwork agency profile guide; Snipework |
| Portfolio item | title 70, role 100, description 600 characters, up to 5 skills | Upwork Help Center, portfolio article |

Specialised profiles: Upwork retired them on 28 May 2026 and their content did not carry over. The five "specialised profile" variants at the end of this file are therefore written for use as (1) the main profile title and overview of the account that bids for that type of work, (2) an alternative agency overview when one service line becomes the focus, and (3) a source of lines for proposals and Project Catalog offers.

---

## 1. Agency title options

Pick one. Each is under 70 characters.

1. Custom Software, AI Agents and Automation for B2B Companies
2. Web Apps, RAG Chatbots, AI Agents and Workflow Automation
3. Next.js and SaaS Builds, LLM and RAG Systems, n8n Automation
4. Software, AI and Automation, plus Marketing and Motion Video
5. Custom Software and AI Systems for Startups and SaaS Companies

Recommended: option 2. It names four things buyers search for and fits the visible width.

---

## 2. Agency overview

Character count: about 2,750 (within the 5,000 limit). The first two lines are written to stand alone in the preview.

```
Famifex is a company that builds web apps, SaaS products, RAG chatbots, AI agents and workflow automations, and provides marketing, motion video and sales operations for startups, SaaS companies and B2B firms.

WHAT WE BUILD
- Web apps and SaaS: Next.js, React, TypeScript, Node.js, FastAPI, PostgreSQL, Supabase. Our client work includes a live ERP covering quotations, procurement, inventory, accounting and import-export.
- AI and LLM systems: RAG chatbots with source citations, multi-agent workflows in LangGraph and LangChain, GraphRAG, fine-tuned transformer models. Providers we work with: OpenAI, Anthropic, Google Gemini, Groq, Cohere and local LLaMA through Ollama.
- Cloud and DevOps: Docker, Kubernetes, AWS EKS, Terraform, ArgoCD, GitHub Actions, Prometheus, Grafana.
- Workflow automation: n8n, Google Apps Script, Python, Playwright, Selenium, desktop RPA, document OCR.
- Marketing and sales operations: paid social and B2B campaigns, creatives for different countries, lifecycle email sequences, lead research, cold email and LinkedIn outreach, pipeline tracking, customer success journeys.
- AI motion graphics and video: short films, animated ads, product explainers, animated logos and vertical videos for social media, with subtitles in Russian and English.
- Research and data: data analysis in pandas, statistical testing, time-series forecasting, technical reports.

SELECTED WORK
- Agentic OSINT Platform: multi-agent system processing 1000+ articles an hour through Kafka, with a Neo4j knowledge graph and contradiction detection.
- Code-Morph: five-agent engine that migrates codebases from TensorFlow to PyTorch and verifies behaviour.
- Agentic Wikipedia Generator: GraphRAG and multi-agent writing with 83.3% fact verification.
- Online Boutique on AWS EKS: 11 microservices deployed with Terraform, ArgoCD and monitoring.
- Business automations: overdue-invoice emails from an AR aging report (Apps Script), licence-key fulfilment with Excel export (Python), customer segmentation into journey stages (n8n).
- Tea for two film: a 15-second animated loop, drawn and animated by Famifex for its own website.
- Commercial work: paid B2B campaigns for Moscow-based companies and renewals management for US and Canadian accounts.

HOW WE WORK
- We sign an NDA before you share any data.
- We reply within one working day.
- Fixed-price milestones or hourly contracts.
- A short paid pilot stage to check fit before a larger project.
- If the task is not fully defined, we prepare the specification with you as the first milestone.
- Source code, files and reports belong to you after full payment.

Invite us to your job with a short description of the task, the deadline and any existing systems we need to work with.
```

---

## 3. Services (up to 10)

Choose the nearest names in Upwork's service dropdown. Listed in priority order.

1. Web Development (full-stack web apps and SaaS)
2. AI Apps and Integration (LLM, RAG chatbots, AI agents, model training)
3. Motion Graphics / Video Production (AI motion graphics, animated ads, explainers)
4. DevOps and Solution Architecture (Docker, Kubernetes, AWS, CI/CD)
5. Scripts and Utilities / Automation (n8n, Apps Script, Python, RPA)
6. Mobile Development (Flutter)
7. Data Analysis and Testing
8. Lead Generation (B2B prospect research)
9. Email Marketing and Marketing Automation
10. Social Media Marketing / Paid Social Advertising

---

## 4. Skills tags

Use the first 15. If the editor allows 20, add the last 5.

1. Next.js
2. React
3. TypeScript
4. Python
5. FastAPI
6. LangChain
7. LangGraph
8. Retrieval Augmented Generation
9. AI Agent Development
10. n8n
11. Google Apps Script
12. Docker
13. Kubernetes
14. B2B Marketing
15. Motion Graphics
16. Amazon Web Services
17. PostgreSQL
18. PyTorch
19. Lead Generation
20. Email Marketing

---

## 5. Portfolio items (9 strongest projects)

All facts come from Business_Capabilities.pdf and src/content/data.ts, except item 5.9, which describes the film in public/video. Link fields use only the links verified in data.ts. Where data.ts has no verified link, the field says so: add a link only after checking it.

Before linking any GitHub, Hugging Face or website page on Upwork, check that the page shows no email address, phone number or messenger handle. Upwork treats contact details shared before a contract as a Terms of Service violation.

Add a screenshot, architecture diagram or short screen recording as the cover image for each item: [IMAGE].

### 5.1 Anoosh International QMS

- Title: Client ERP: Quotations, Inventory, Accounting
- Role: Full-stack development
- Description:

```
A client ERP that brings quotations, procurement, inventory, accounting and import-export records into one system. Built as a full-stack web app and running live for the client. Relevant if your team manages quotes, stock and accounts across spreadsheets and wants one system built around its own process.
```

- Skills: Web Development, Next.js, React, PostgreSQL, ERP Software
- Links: Live https://anoosh.vercel.app/

### 5.2 Agentic OSINT Platform

- Title: Multi-Agent OSINT Platform: 1000+ Articles an Hour
- Role: AI engineering
- Description:

```
A multi-agent system that collects and analyses open-source articles at a rate of 1000+ articles an hour. Articles stream through Kafka into a Neo4j knowledge graph, and a contradiction-detection step flags claims that conflict across sources. Relevant if you need AI agents that read large volumes of text, connect facts across documents and surface conflicts for a human to review.
```

- Skills: AI Agent Development, LangGraph, Apache Kafka, Neo4j, Python
- Links: no verified link in data.ts. [LINK: add after checking]

### 5.3 Code-Morph

- Title: Code-Morph: 5-Agent TensorFlow to PyTorch Migration
- Role: AI engineering
- Description:

```
A five-agent engine that migrates whole codebases from TensorFlow to PyTorch and then verifies that the migrated code behaves the same as the original. Relevant if you want LLM agents that change code safely: framework migrations, refactoring across many files, or code review with automatic verification.
```

- Skills: AI Agent Development, LangGraph, Python, PyTorch, TensorFlow
- Links: no public link

### 5.4 Agentic Wikipedia Generator

- Title: GraphRAG Article Writer with 83.3% Fact Verification
- Role: AI engineering
- Description:

```
A GraphRAG and multi-agent system that writes Wikipedia-style articles from source material, with 83.3% fact verification. Relevant if you need AI-written reports, summaries or knowledge-base articles where every statement must trace back to a source.
```

- Skills: Retrieval Augmented Generation, LangChain, Knowledge Graph, Python, AI Agent Development
- Links: no public link

### 5.5 Financial RAG System

- Title: Financial Document RAG with Five LLM Providers
- Role: AI engineering
- Description:

```
A retrieval-augmented generation system for analysing several financial documents at once. Built on FastAPI, with support for five LLM providers so the model can be switched for cost, speed or data policy without rewriting the application. Relevant if you want a chatbot or analysis tool over reports, filings or contracts and need freedom to choose or change the model provider.
```

- Skills: Retrieval Augmented Generation, FastAPI, LangChain, Python, OpenAI API
- Links: no verified link in data.ts. [LINK: add after checking]

### 5.6 Multimodal RAG System

- Title: Chat with PDFs: Text and Image RAG on Local LLaMA
- Role: AI engineering
- Description:

```
A chat-with-your-PDFs system that indexes both the text and the images in each document, using text and image embeddings, and answers with a local LLaMA 3.2 model. The model runs locally, so documents are not sent to a hosted AI service. Relevant if you need a document assistant for manuals, reports or scanned material and need to keep the data in-house.
```

- Skills: Retrieval Augmented Generation, LLaMA, Python, Vector Database, Natural Language Processing
- Links: no public link

### 5.7 Online Boutique on AWS EKS

- Title: 11 Microservices on AWS EKS with Terraform and ArgoCD
- Role: Cloud and DevOps
- Description:

```
Eleven microservices deployed to Amazon EKS. The infrastructure is defined in Terraform, deployments run through GitOps with ArgoCD, and monitoring covers the running services. Relevant if you are moving an application to Kubernetes on AWS, want infrastructure as code instead of manual setup, or need repeatable deployments from Git.
```

- Skills: Kubernetes, Amazon Web Services, Terraform, Argo CD, DevOps
- Links: no verified link in data.ts. [LINK: add after checking]

### 5.8 Order-to-cash automations

- Title: Finance Ops Automation: Dunning Emails, Licence Keys
- Role: Automation design and build
- Description:

```
Two automations for an order-to-cash process. A Google Apps Script reads an AR aging report and sends overdue-invoice (dunning) emails. A Python script assigns 1-year or 5-year licence keys to orders, exports them to Excel and emails the logistics team. Relevant if your finance or operations team copies data between sheets, invoices and email by hand.
```

- Skills: Google Apps Script, Python, Automation, Google Sheets, Workflow Automation
- Links: no public link. [IMAGE: screenshot of the sheet or script with client data removed]

### 5.9 Tea for two film

- Title: Animated Brand Film: 15-Second Loop for a Website
- Role: Script, illustration and animation
- Description:

```
A 15-second animated film made by Famifex for its own website. A host pours tea for a guest, the guest brings bread, and they raise their bowls. The shot then splits into three formats that become the company logo. The film has no words or sound, so one file serves both language versions of the site, and it loops. It uses the same drawings and colours as the pictures around it. Relevant if you want a short film that matches your brand and works in several countries.
```

- Skills: Motion Graphics, Animation, Video Editing, Illustration, Storyboarding
- Links: none. Upload the film file public/video/tea-for-two.mp4 and use public/video/tea-for-two.webp as the cover image.

### Reserve items

Use these to replace an item above or for another profile:

- Nexium Resume Tailor: AI resume optimisation for ATS, built with n8n and Gemini. Live https://resume-tailor-nine.vercel.app
- DevForge-AI: DevOps platform with AI code review, log analysis and GitOps on Kubernetes. No public link.
- XSM Market: marketplace for trading social media channels, with real-time chat. No verified link.
- Customer-success segmentation: n8n workflow that sorts accounts into Customer Success Journey stages. No public link.
- Human vs AI Text Classifier: ensemble of 6 models reaching 99.59% F1. No public link.

---

## 6. Specialised profile variants

Each variant has a title (under 70 characters), an overview and skills. See the note at the top: use them as account profiles, an alternative agency overview, or proposal source text.

### 6.1 Custom software and SaaS

Title: Full-Stack Web Development: Next.js, React, FastAPI for SaaS

Overview:

```
We build web applications and SaaS products from the specification to a deployed first version: Next.js, React, TypeScript and Node.js on the front and back end, FastAPI where Python is needed, and PostgreSQL or Supabase for data.

Work delivered by Famifex:
- Anoosh International QMS: a client ERP covering quotations, procurement, inventory, accounting and import-export, running live.
- XSM Market: a marketplace for trading social media channels, with real-time chat.
- Event Booking Platform: MERN microservices on Docker and Kubernetes.
- PawPal: a Flutter and Go pet-care app with breed detection and a vet chatbot.

What you get:
- A written plan with milestones before work starts. If the task is not fully defined, we write the specification together as the first milestone.
- Working versions to review at each milestone.
- Type checks, linting and preview deployments on every pull request.
- Source code that belongs to you after full payment.

Famifex is a software and business services company, so marketing, sales operations and automation support is available when the product launches.

Send us the job details. We reply within one working day.
```

Skills: Next.js, React, TypeScript, Node.js, FastAPI, PostgreSQL, Supabase, SaaS Development, Web Application, API Development, Flutter, Docker

### 6.2 AI and LLM (RAG, agents)

Title: AI Development: RAG Chatbots, LangGraph Agents, LLM Integration

Overview:

```
We build retrieval-augmented generation (RAG) chatbots and multi-agent systems that answer from your own data and show the source of every answer.

How the work is done:
- RAG: chunking, embedding strategy, vector search (pgvector, FAISS, ChromaDB) and reranking, with answers traced to source passages.
- Agents: shared-state graphs in LangGraph and LangChain with retry and fallback paths.
- Evaluation: test sets, failure-mode testing and deployment pipelines, so you can see how well the system works before it goes live.
- Models: OpenAI, Anthropic, Google Gemini, Groq, Cohere, or local LLaMA through Ollama when data must stay on your servers.

Projects delivered by Famifex:
- Agentic OSINT Platform: 1000+ articles an hour through Kafka, Neo4j knowledge graph, contradiction detection.
- Code-Morph: five agents that migrate codebases from TensorFlow to PyTorch and verify behaviour.
- Agentic Wikipedia Generator: GraphRAG and multi-agent writing with 83.3% fact verification.
- Financial RAG System: multi-document analysis on FastAPI with five LLM providers.
- Multimodal RAG System: chat with PDFs using text and image embeddings and local LLaMA 3.2.

We sign an NDA before you share any data. Send us the job details and the kind of documents or systems involved.
```

Skills: Retrieval Augmented Generation, LangChain, LangGraph, AI Agent Development, Large Language Model, OpenAI API, Python, FastAPI, Vector Database, PyTorch, Hugging Face, Natural Language Processing

### 6.3 Automation (n8n, Apps Script, RPA)

Title: Workflow Automation: n8n, Google Apps Script, Python and RPA

Overview:

```
We automate the routine work that operations, finance and customer success teams do by hand: copying data between sheets, sending reminder emails, sorting accounts, extracting data from documents and legacy systems.

Automations Famifex has built:
- Overdue-invoice (dunning) emails sent from an AR aging report with Google Apps Script.
- Licence-key fulfilment: a Python script that assigns 1-year or 5-year keys, exports to Excel and emails logistics.
- Customer-success segmentation: an n8n workflow that sorts accounts into journey stages.
- Training-log pipeline: team training sessions pulled from Google Calendar into one Google Sheet.
- Tracking pipelines for renewals and for outreach covering 150+ contacts.
- AI-backed automation: an ATS resume tailor built with n8n and Gemini.

Tools: n8n, Google Apps Script, Python (pandas, gspread, openpyxl), REST APIs, Playwright and Selenium for web automation, pywinauto and pyautogui for desktop RPA, PowerShell, Tesseract and EasyOCR for document data extraction.

Tell us which steps your team repeats each week and which tools they use. We reply within one working day.
```

Skills: n8n, Google Apps Script, Python, Workflow Automation, Robotic Process Automation, Google Sheets, API Integration, Selenium, Playwright, Data Extraction, Optical Character Recognition, PowerShell

### 6.4 Marketing and sales operations

Title: B2B Marketing and Sales Ops: Campaigns, Outreach, CRM Pipeline

Overview:

```
We set up and run the marketing and sales operations that B2B companies need to find and keep customers: paid campaigns, outreach, email sequences, pipeline tracking and customer success.

Experience:
- Paid B2B and paid social campaigns for Moscow-based companies (2023 to 2025).
- Banners and creatives for different countries, for social media and for blogs.
- Lifecycle email sequences with segmentation and personalised fields.
- Lead lists from public business sources, with account prioritisation.
- Personalised cold email and LinkedIn campaigns run as a measurable funnel, with tracking for outreach covering 150+ contacts.
- Renewals management for US and Canadian accounts: resellers, schools, districts, nonprofits and municipalities.
- A Customer Success Journey for three segments with Activate, Adopt and Advocate stages.
- Brand-aligned sales decks and collateral.

Workflow automation is available from the same company when a process should run on its own.

Send us your target market, your offer and the tools you use today.
```

Skills: B2B Marketing, Lead Generation, Email Marketing, Cold Email, LinkedIn Marketing, Social Media Advertising, Facebook Ads Manager, Sales Operations, CRM Management, Customer Success, Marketing Automation, Sales Presentation

Note: replace "Facebook Ads Manager" with the ad platforms the company actually used. The PDF says "paid social ads platforms" without naming them.

### 6.5 AI motion graphics and video

Title: AI Motion Graphics and Video: Animated Ads and Explainers

Overview:

```
We make short videos that explain or sell in a few seconds: animated ads, product and service explainers, animated logos, motion graphics and vertical videos for Reels, Shorts and Stories.

We use AI image and video models together with vector animation and editing. AI lets us try more ideas and scenes in less time. We agree the script, the style and the storyboard with you, and check every scene before it goes into the film.

How the work runs:
- Idea and script: what the viewer should understand and do, written to fit the length.
- Style and storyboard: key frames in your colours before anything moves.
- Animation: a draft for your comments.
- Final versions: text, subtitles in Russian and English, and files in every format you need.

You do not have to film anything. We can work from drawings, your photos and AI scenes, or use footage you already have.

Sample: a 15-second animated film Famifex made for its own website, attached to this profile.

Famifex also runs paid campaigns and social media, so the same company can prepare the video and place it.

Send us the purpose of the video, where it will be shown and the length you have in mind. We reply within one working day.
```

Skills: Motion Graphics, Animation, Video Editing, Explainer Video, Video Advertising, Storyboarding, Illustration, Logo Animation, Social Media Video, Subtitles

---

Sources for limits and rules are listed in README.md.
