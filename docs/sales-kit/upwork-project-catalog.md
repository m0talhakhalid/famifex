# Upwork Project Catalog offers

Seven fixed-scope offers to publish from the agency account (Find Work, then Your services, then Create Project. Only an Agency Manager can create agency projects). Each offer has three tiers, which Upwork names Starter, Standard and Advanced.

Fill in before publishing:

- [PRICE]: price of the tier.
- [DAYS]: delivery time in days. The clock starts when the client submits the mandatory requirements, not at purchase.
- [REVISIONS]: number of revision rounds in the tier.
- [NUMBER]: quantities the owners decide (pages, leads, workflows and so on).
- [IMAGE]: gallery images. Use your own screenshots or diagrams with no contact details and no client data.

Rules and limits used here:

- Title: Upwork adds "You will get" to the start of every title, and the whole title, prefix included, must fit in 75 characters. The titles below include the prefix and are all under 75.
- Description: kept under 1,200 characters (third-party figure; check the editor).
- The description section has three parts: summary, project steps and FAQ.
- Clients have 48 hours after ordering to submit mandatory requirements, or the order is cancelled and refunded. Mark only what you truly need as mandatory.
- No email, phone, website or messenger details anywhere in the project, its images or its files.

---

## 1. RAG chatbot on your documents

**Title:** You will get a RAG chatbot that answers from your documents with sources

**Category:** Development and IT: AI Apps and Integration (or nearest)

**Search tags:** RAG chatbot, AI chatbot, LangChain, document chatbot, OpenAI

**Description:**

```
A chatbot that answers questions from your own documents (PDFs, help articles, policies, manuals) and shows the source passage for every answer, so users can check it.

How we build it: documents are split into sections, embedded and stored in a vector database (pgvector, FAISS or ChromaDB), retrieved with reranking, and answered by the model you choose: OpenAI, Anthropic, Google Gemini, Groq, Cohere, or a local LLaMA model when data must stay in-house. Before handover we test the chatbot on real questions from your team.

Related projects: a Multimodal RAG System that chats with PDFs using text and image embeddings and local LLaMA 3.2, and a Financial RAG System on FastAPI that supports five LLM providers.

We sign an NDA before you share documents. Source code belongs to you after full payment.
```

**Project steps:**

1. Review your documents and agree the test questions.
2. Build the index and the retrieval pipeline.
3. Build the chat interface or API and connect the model.
4. Test against the agreed questions and fix the misses.
5. Deploy and hand over code and setup notes.

### Tiers

**Starter: [PRICE], [DAYS] days, [REVISIONS] revisions**

- Up to [NUMBER] documents in one format (for example PDF).
- One model provider.
- Answers with source citations.
- Simple web chat page or API endpoint.
- Deliverables: source code in your repository, setup notes, list of test questions with results.

**Standard: [PRICE], [DAYS] days, [REVISIONS] revisions**

- Up to [NUMBER] documents in several formats (PDF, Word, web pages).
- Reranking for better retrieval.
- Chat widget for your website or a Slack or Teams bot (one channel).
- Conversation history.
- Deliverables: everything in Starter, plus deployment to your server or cloud account and a short video walkthrough.

**Advanced: [PRICE], [DAYS] days, [REVISIONS] revisions**

- Up to [NUMBER] documents, including scanned files (OCR) and images.
- Choice of hosted or local model, or switchable providers.
- Document upload or sync so your team can update the knowledge base.
- Access control by user group.
- Evaluation report on the agreed test set.
- Deliverables: everything in Standard, plus admin guide and a handover call on Upwork.

### Requirements from the buyer

- Mandatory: a sample of the documents (or a description if an NDA is needed first).
- Mandatory: where the chatbot should run (website, internal tool, Slack, Teams, API).
- Mandatory: any data rule, for example "data must not leave our servers".
- Optional: 10 to 20 typical questions users ask.
- Optional: preferred model provider and an API key for it.
- Optional: branding (logo, colours) for the chat interface.

### FAQ

- **Can the data stay on our servers?** Yes. We can use a local LLaMA model through Ollama so documents are not sent to a hosted AI service.
- **Will it make things up?** The chatbot is built to answer only from retrieved passages and to cite them. We test it on your questions before handover and report the results.
- **Who owns the code?** You do, after full payment.

---

## 2. n8n workflow automation

**Title:** You will get an n8n workflow that automates a routine task in your team

**Category:** Development and IT: Scripts and Utilities / Automation (or nearest)

**Search tags:** n8n, workflow automation, API integration, Google Sheets, AI automation

**Description:**

```
An n8n workflow that takes a task your team repeats by hand and runs it automatically: moving data between apps and sheets, sending reminders, sorting records, or adding an AI step such as classification or summarising.

Famifex has built an n8n workflow that sorts customer accounts into Customer Success Journey stages, an AI resume tailor built with n8n and Gemini, overdue-invoice emails sent from an AR aging report, and a pipeline that pulls training sessions from Google Calendar into Google Sheets.

We map the current steps with you first, then build, test with real data and hand over a workflow your team can run. Fixed price per tier; larger automation projects can be split into milestones.

Workflows and credentials stay in your n8n account. Everything we build belongs to you after full payment.
```

**Project steps:**

1. Map the current manual steps and the apps involved.
2. Build the workflow in your n8n instance (cloud or self-hosted).
3. Test with real data and handle errors and empty cases.
4. Hand over with notes on how to run and change it.

### Tiers

**Starter: [PRICE], [DAYS] days, [REVISIONS] revisions**

- One workflow, up to [NUMBER] nodes.
- Up to 2 connected apps (for example Google Sheets and Gmail).
- One trigger (schedule, webhook or new row).
- Deliverables: workflow in your n8n account, exported JSON file, setup notes.

**Standard: [PRICE], [DAYS] days, [REVISIONS] revisions**

- One workflow, up to [NUMBER] nodes.
- Up to 4 connected apps, including one custom API call.
- Error handling and a failure alert.
- One AI step (classification, extraction or summarising) if needed.
- Deliverables: everything in Starter, plus a short video walkthrough.

**Advanced: [PRICE], [DAYS] days, [REVISIONS] revisions**

- Up to [NUMBER] connected workflows.
- Custom API integrations and data transformation.
- Logging to a sheet or database for review.
- Self-hosted n8n setup on your server with Docker, if needed.
- Deliverables: everything in Standard, plus a process diagram and a handover call on Upwork.

### Requirements from the buyer

- Mandatory: a description of the current manual steps, in order.
- Mandatory: the list of apps involved.
- Mandatory: access to your n8n instance, or confirmation that you want us to set one up.
- Optional: sample data with personal details removed.
- Optional: API keys or test accounts for each app.

### FAQ

- **Do we need an n8n account?** Either n8n Cloud or a self-hosted instance works. The Advanced tier can include a self-hosted setup.
- **Can it use AI?** Yes, one AI step is included from the Standard tier.
- **What if one of our apps has no n8n node?** We connect it through its API with an HTTP request node.

---

## 3. Next.js MVP

**Title:** You will get a Next.js MVP web app with database, login and deployment

**Category:** Development and IT: Web Development (or nearest)

**Search tags:** Next.js, MVP development, SaaS, React, full stack

**Description:**

```
A first working version of your web app or SaaS product, built in Next.js, React and TypeScript with a PostgreSQL or Supabase database, user login and deployment.

We start from your idea or specification. If the specification is not ready, the first step is writing it together: pages, user roles, data and the features that must be in version one.

Related work: Anoosh International QMS, a client ERP covering quotations, procurement, inventory, accounting and import-export that is running live, and XSM Market, a marketplace with real-time chat.

You review a working version at each step. Every pull request runs type checks, linting and a preview deployment. Source code belongs to you after full payment.
```

**Project steps:**

1. Agree the feature list, pages and user roles.
2. Build the data model, login and core pages.
3. Review a preview deployment and adjust.
4. Deploy to production and hand over the repository.

### Tiers

**Starter: [PRICE], [DAYS] days, [REVISIONS] revisions**

- Up to [NUMBER] pages.
- Email and password login.
- One main data feature (for example create, list and edit records).
- Deployment on Vercel.
- Deliverables: GitHub repository, deployed app, setup notes.

**Standard: [PRICE], [DAYS] days, [REVISIONS] revisions**

- Up to [NUMBER] pages.
- Login with email and one social provider; two user roles.
- Up to [NUMBER] data features with an admin view.
- One third-party integration (for example payments or email).
- CI with type checks, linting and preview deployments.
- Deliverables: everything in Starter, plus a short video walkthrough.

**Advanced: [PRICE], [DAYS] days, [REVISIONS] revisions**

- Up to [NUMBER] pages.
- Role-based access, admin dashboard, file uploads.
- Up to [NUMBER] integrations, one of which can be an AI feature (chat, search or text generation).
- Responsive design for mobile.
- Deployment to Vercel or your cloud account.
- Deliverables: everything in Standard, plus technical documentation and a handover call on Upwork.

### Requirements from the buyer

- Mandatory: a description of the product, its users and the main tasks they do.
- Mandatory: the feature list for version one, or a request that we write it with you.
- Optional: designs, wireframes or example sites you like.
- Optional: brand assets (logo, colours, fonts).
- Optional: accounts for hosting and third-party services.

### FAQ

- **We only have an idea. Can we start?** Yes. The first step is a written specification prepared with you.
- **Can we continue development later?** Yes, as a new fixed-price milestone or hourly contract.
- **Who owns the code?** You do, after full payment.

---

## 4. Kubernetes and AWS deployment

**Title:** You will get your app on Kubernetes or AWS EKS with Terraform and CI/CD

**Category:** Development and IT: DevOps and Solution Architecture (or nearest)

**Search tags:** Kubernetes, AWS EKS, Terraform, Docker, CI/CD

**Description:**

```
Your application containerised with Docker and deployed to Kubernetes on AWS EKS, with the infrastructure written as Terraform code and deployments run from Git through GitHub Actions or ArgoCD.

Related projects: Online Boutique on AWS EKS, 11 microservices deployed with Terraform, ArgoCD and monitoring; DevForge-AI, a DevOps platform with AI code review, log analysis and GitOps on Kubernetes; and an Event Booking Platform running as MERN microservices on Docker and Kubernetes.

You keep full control: everything runs in your own AWS account, and all code (Dockerfiles, Kubernetes manifests, Terraform, pipelines) is delivered in your repository and belongs to you after full payment.

We sign an NDA before you share code or credentials.
```

**Project steps:**

1. Review the application, its services and current hosting.
2. Write Dockerfiles and Kubernetes manifests or Helm charts.
3. Write the Terraform for the cluster and networking.
4. Set up the CI/CD pipeline and deploy.
5. Hand over with a runbook.

### Tiers

**Starter: [PRICE], [DAYS] days, [REVISIONS] revisions**

- Up to [NUMBER] services containerised with Docker.
- Docker Compose for local development.
- CI pipeline in GitHub Actions that builds and pushes images.
- Deliverables: Dockerfiles, Compose file, pipeline, notes.

**Standard: [PRICE], [DAYS] days, [REVISIONS] revisions**

- Up to [NUMBER] services deployed to AWS EKS.
- Cluster and networking in Terraform.
- CI/CD from GitHub Actions to the cluster.
- HTTPS and a domain for the application.
- Deliverables: everything in Starter, plus Terraform code, Kubernetes manifests and a runbook.

**Advanced: [PRICE], [DAYS] days, [REVISIONS] revisions**

- Up to [NUMBER] services.
- GitOps with ArgoCD.
- Monitoring with Prometheus and Grafana, with basic alerts.
- Separate staging and production environments.
- Deliverables: everything in Standard, plus monitoring dashboards and a handover call on Upwork.

### Requirements from the buyer

- Mandatory: access to the code repository.
- Mandatory: a list of services, databases and external dependencies.
- Mandatory: an AWS account with an IAM user or role for the work (or confirmation that you want only the Starter tier).
- Optional: current hosting details and traffic expectations.
- Optional: domain name and DNS access.

### FAQ

- **Will this lock us in to you?** No. Everything is code in your repository and runs in your AWS account.
- **Can you work with another cloud?** The offer is written for AWS. For other providers, send a message before ordering.
- **What about running costs?** AWS bills you directly. We explain the main cost items before deployment.

---

## 5. B2B lead list and outreach setup

**Title:** You will get a B2B lead list and a cold email and LinkedIn outreach setup

**Category:** Sales and Marketing: Lead Generation (or nearest)

**Search tags:** B2B lead generation, cold email, LinkedIn outreach, lead list, sales pipeline

**Description:**

```
A researched list of companies and decision-makers that match your ideal customer, plus the outreach to contact them: a written cold email sequence, LinkedIn messages and a pipeline tracker to measure replies.

Each list is built for your order from public business sources, with the source recorded for every contact. We do not sell pre-made lists.

Famifex has run personalised cold email and LinkedIn campaigns as a measurable funnel, with tracking for outreach covering 150+ contacts, built lifecycle email sequences with segmentation, managed renewals for US and Canadian accounts and run paid B2B campaigns for Moscow-based companies.

You send the emails from your own domain and accounts, so replies and relationships stay with you. All files belong to you after full payment.
```

**Project steps:**

1. Agree the ideal customer profile: industry, size, region, roles.
2. Research companies and contacts and record sources.
3. Write the email sequence and LinkedIn messages.
4. Set up the tracker and hand over.

### Tiers

**Starter: [PRICE], [DAYS] days, [REVISIONS] revisions**

- [NUMBER] companies matched to your profile, with one decision-maker each.
- Fields: company, website, industry, size, country, name, role, business email where publicly listed, LinkedIn page, source.
- Deliverables: Google Sheet or Excel file.

**Standard: [PRICE], [DAYS] days, [REVISIONS] revisions**

- [NUMBER] companies, prioritised into tiers by fit.
- 3-step cold email sequence and 2 LinkedIn messages written for your offer.
- Pipeline tracker sheet with stages and reply tracking.
- Deliverables: everything in Starter, plus the sequence document and tracker.

**Advanced: [PRICE], [DAYS] days, [REVISIONS] revisions**

- [NUMBER] companies, prioritised, with one personalised opening line per company.
- Sequence set up in your sending tool or CRM.
- Sender checklist: domain authentication (SPF, DKIM, DMARC) and unsubscribe line.
- Two-week reporting on replies and next steps.
- Deliverables: everything in Standard, plus setup in your tool and a results summary.

### Requirements from the buyer

- Mandatory: what you sell and the problem it solves.
- Mandatory: ideal customer profile: industries, company size, countries, job titles.
- Mandatory: companies or domains to exclude (current customers, competitors).
- Optional: your sending tool or CRM and access to it.
- Optional: case studies or results you are allowed to mention.

### FAQ

- **Are the contacts verified?** Each contact comes from a recorded public business source. Business emails are included only where publicly listed or verified with your chosen tool.
- **Is this compliant with email law?** We add an unsubscribe line and sender details to every email. You are responsible for sending in line with the law of your and your recipients' countries (for example CAN-SPAM in the US and GDPR in the EU).
- **Can you run the campaign for us?** Yes, as a separate hourly contract.

---

## 6. Data analysis report

**Title:** You will get a Python data analysis report with charts and clear findings

**Category:** Data Science and Analytics: Data Analysis (or nearest)

**Search tags:** data analysis, Python, pandas, statistics, forecasting

**Description:**

```
An analysis of your data in Python (pandas) with a written report that answers your business question: what changed, what drives it and what to do next, with charts and the statistical tests behind each finding.

We clean the data, check its quality, run the analysis and write the findings in plain language. Where you need it, we add time-series forecasting.

Famifex's work includes data analysis with statistical testing and time-series forecasting, a comparison of TimeGAN with diffusion models across 11 financial assets, and a six-model text classifier ensemble reaching 99.59% F1.

You receive the report and the code (Jupyter notebook), so the analysis can be run again on new data. We sign an NDA before you share data.
```

**Project steps:**

1. Agree the business questions and the data sources.
2. Clean and check the data.
3. Analyse, test and chart.
4. Write the report and hand over the notebook.

### Tiers

**Starter: [PRICE], [DAYS] days, [REVISIONS] revisions**

- One dataset, up to [NUMBER] rows.
- Up to 3 questions answered.
- Descriptive statistics and up to [NUMBER] charts.
- Deliverables: PDF report and Jupyter notebook.

**Standard: [PRICE], [DAYS] days, [REVISIONS] revisions**

- Up to 3 datasets joined.
- Up to 6 questions answered.
- Statistical tests for each finding.
- Deliverables: everything in Starter, plus cleaned dataset and a one-page summary for management.

**Advanced: [PRICE], [DAYS] days, [REVISIONS] revisions**

- Multiple datasets.
- Up to 10 questions answered.
- Time-series forecast or predictive model with an accuracy check.
- Deliverables: everything in Standard, plus a slide deck of findings and a review call on Upwork.

### Requirements from the buyer

- Mandatory: the data files or a sample (CSV, Excel, database export).
- Mandatory: the business questions you want answered.
- Optional: a description of each column.
- Optional: earlier reports or dashboards for reference.

### FAQ

- **Our data is messy. Is that a problem?** Cleaning is part of every tier. We list any quality issues in the report.
- **Can you build a dashboard instead of a report?** Send a message before ordering and we will scope it.
- **Is our data kept private?** We sign an NDA before you share any data.

---

## 7. AI motion graphics video

**Title:** You will get a short AI motion graphics video in the style of your brand

**Category:** Video and Audio: Motion Graphics or Animated Explainers (or nearest)

**Search tags:** motion graphics, AI video, animated ad, explainer video, logo animation

**Description:**

```
A short animated video for your ad, website or social media, made in your colours and style: a product story, an animated ad, an explainer or a moving logo.

How we make it: we agree what the viewer should understand and do, write the script, show you the key frames, then animate and send a draft for comments. We use AI image and video models together with vector animation and editing, and check every scene before it goes into the film.

You do not have to film anything. We can work from drawings, your photos and AI scenes, or use footage you already have.

Sample: the 15-second animated film in the gallery, which Famifex made for its own website.

The finished files belong to you after full payment. We sign an NDA before you share anything confidential.
```

**Project steps:**

1. Agree the purpose, the audience and the length.
2. Write the script and draw the storyboard.
3. Animate and send a draft.
4. Make the changes from your comments.
5. Export the final versions and hand over the files.

### Tiers

**Starter: [PRICE], [DAYS] days, [REVISIONS] revisions**

- One video up to [NUMBER] seconds.
- Script and key frames for approval.
- One format: vertical, square or wide.
- Deliverables: MP4 file and a cover picture.

**Standard: [PRICE], [DAYS] days, [REVISIONS] revisions**

- One video up to [NUMBER] seconds.
- Full storyboard for approval.
- Three formats: vertical, square and wide.
- Subtitles in one language, Russian or English.
- Deliverables: MP4 files for each format and a cover picture.

**Advanced: [PRICE], [DAYS] days, [REVISIONS] revisions**

- [NUMBER] videos in one style, up to [NUMBER] seconds each.
- Animated logo for the ending.
- Subtitles in Russian and English.
- Deliverables: everything in Standard for each video, plus the animated logo as a separate file.

### Requirements from the buyer

- Mandatory: what the video is for and where it will be shown.
- Mandatory: your logo, colours and fonts.
- Mandatory: what the viewer should do after watching.
- Optional: photos or pictures of the product, or footage you already have.
- Optional: links to videos you like.

### FAQ

- **Do we need to film anything?** No. The video can be made entirely from drawings, your photos and AI scenes.
- **Will it look like every other AI video?** We start from your colours, your product and an agreed storyboard, and check every scene.
- **Is music or a voice included?** Send a message before ordering and we will agree it with you, including who holds the licence.
- **Who owns the video?** You do, after full payment.
