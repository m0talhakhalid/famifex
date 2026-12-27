# Proposal templates

For Upwork proposals and for replies to direct enquiries. Every template is under 180 words.

## The framework

Upwork shows the client the opening lines of each proposal in the list before they open it, and recommends proposals of 200 to 300 words or fewer. Write for that preview.

1. **Opening (first two sentences):** restate the client's problem in their own terms, with one or two specifics from the job post. No greeting paragraph, no "I read your post carefully", no claims of being the best fit.
2. **Approach (2 to 3 sentences):** how you would solve it, in concrete steps.
3. **Proof (1 sentence):** one relevant project with its real figure from Business_Capabilities.pdf, or the film in public/video for video jobs. Say it was delivered by Famifex, the company.
4. **Questions (2 to 3):** questions that change the scope, price or approach. They show you understood the job and give the client a reason to reply.
5. **Next step (1 to 2 sentences):** a short call on Upwork, or a fixed-price milestone plan once they answer.

Fill the [BRACKETS] from the job post. Delete any line that does not apply.

### Choosing jobs and spending Connects

- Each job post shows how many Connects a proposal costs. Boosting is optional and extra: it is an auction for the first four "Boosted" places in the client's list, so the price depends on other bidders.
- Spend Connects on jobs that match a portfolio item in this kit, have a clear scope, and come from clients with a verified payment method. Skip vague posts with no scope, budgets far below the work described, and posts asking for free test work beyond a short question.
- Boost only on jobs where a template below fits closely and the job is new. Do not boost generic jobs.
- Answer the client's screening questions directly; do not paste the proposal into them.
- You can edit a proposal for up to 6 hours after sending, or until the client views it, whichever comes first. Re-read it once after sending.
- Do not include email, phone, website or messenger details, and do not link pages that show them. Upwork can restrict or close accounts for sharing contact details before a contract.

---

## 1. Custom web app or SaaS MVP

```
You need a first version of [PRODUCT] that [USERS] can use to [MAIN TASK], with [KEY FEATURE] working by [DEADLINE].

We would build it in Next.js, TypeScript and [PostgreSQL / Supabase]: data model and login first, then [KEY FEATURE], with a preview deployment you can review at each milestone. If the scope is still open, the first milestone is a written specification we prepare together.

Relevant work: Famifex built Anoosh International QMS, a client ERP covering quotations, procurement, inventory, accounting and import-export that is running live.

Questions:
1. Which features must be in version one, and which can wait?
2. Do you have designs, or should we work from example sites you like?
3. Where should it be hosted, and do you have accounts set up?

Next step: a 15-minute call on Upwork to agree the version-one list. After that we send a fixed-price plan split into milestones.
```

## 2. AI chatbot or RAG

```
You want a chatbot that answers [customer / staff] questions from your [PDFs / help centre / policies] and shows where each answer came from, so people can trust it.

We would index your documents in a vector database, add reranking so the right passage is found, and make every answer cite its source. Before handover we test it on real questions from your team and fix the misses.

Relevant work: Famifex built a Multimodal RAG System that chats with PDFs using text and image embeddings and a local LLaMA 3.2 model, and a Financial RAG System that supports five LLM providers.

Questions:
1. Roughly how many documents, and in which formats?
2. Where should the chatbot run: your website, Slack, Teams or an internal tool?
3. Can the data go to a hosted model such as OpenAI, or must it stay on your servers?

Next step: send a sample document or answer these here, and we will reply with a fixed-price plan. We sign an NDA before you share any data.
```

## 3. Multi-agent system or LLM integration

```
You need [an agent / LLM feature] that [TASK, for example reads incoming requests, checks them against your data and drafts a reply], reliably enough to run without someone checking every step.

We would build it in LangGraph with a shared state, explicit steps, and retry and fallback paths, then measure it on a test set of your real cases before it goes live.

Relevant work: Famifex built Code-Morph, a five-agent engine that migrates whole codebases from TensorFlow to PyTorch and verifies behaviour, and a multi-agent OSINT platform that processes 1000+ articles an hour through Kafka, with a Neo4j knowledge graph.

Questions:
1. Which systems or APIs must the agent read from or act on?
2. What should happen when it is unsure: stop, ask a person, or skip?
3. Do you have a preferred model provider or a data rule to follow?

Next step: share 3 to 5 example inputs with the output you expect, and we will propose a short paid pilot to prove the approach on them.
```

## 4. Workflow automation

```
Your team spends time every [day / week] on [MANUAL TASK, for example copying orders from Sheets into the CRM and emailing confirmations], and you want it to run on its own.

We would map the current steps with you, build the workflow in [n8n / Apps Script / Python], test it on your real data, including empty and error cases, and add an alert for when something fails.

Relevant work: Famifex built a Google Apps Script that sends overdue-invoice emails from an AR aging report, and an n8n workflow that sorts customer accounts into journey stages.

Questions:
1. Which apps are involved, and do they all have API access on your current plans?
2. How many records go through it in a typical week?
3. Do you already run n8n, or should we set it up?

Next step: a 15-minute call on Upwork where you show us the current process. We then send a fixed price for the build.
```

## 5. DevOps or cloud migration

```
You want [APPLICATION] moved from [CURRENT HOSTING] to [AWS / Kubernetes], with repeatable deployments instead of manual releases.

We would containerise the services with Docker, define the infrastructure in Terraform, deploy to [EKS / your cluster] and set up CI/CD from GitHub Actions or ArgoCD, with Prometheus and Grafana monitoring. Everything stays in your account and repository.

Relevant work: Famifex deployed Online Boutique, 11 microservices on AWS EKS using Terraform, ArgoCD and monitoring.

Questions:
1. How many services and databases are there, and is the database moving too?
2. How much downtime is acceptable during the switch?
3. Do you need separate staging and production environments?

Next step: share the repository or an architecture overview on Upwork after we sign an NDA, and we will send a milestone plan: containers, infrastructure, pipeline, switch-over.
```

## 6. Marketing campaign setup

```
You are launching [OFFER] to [AUDIENCE] in [COUNTRIES] and need the campaign set up properly: targeting, creatives and tracking, so you can see what each channel returns.

We would agree the audience and the one action that counts as a result, prepare creatives for each market, set up the campaigns and tracking, and report weekly on cost per result.

Relevant work: Famifex ran paid B2B campaigns for Moscow-based companies from 2023 to 2025 and has made banners for different countries and for social media.

Questions:
1. Which platforms do you want to use, and do you have ad accounts already?
2. What is the monthly ad budget, separate from our fee?
3. What counts as a result: a lead form, a demo booking or a sale?

Next step: a short call on Upwork to agree the target and budget. We then send a fixed price for the setup and an hourly rate for ongoing management.
```

## 7. Sales operations or CRM pipeline

```
Your deals are spread across [spreadsheets / inboxes / a half-used CRM], so you cannot see which leads need follow-up or which renewals are due.

We would set up one pipeline in [CRM / Google Sheets] with clear stages, move the current records in, add reminders for follow-ups and renewals, and automate the steps your team repeats.

Relevant work: Famifex managed renewals for US and Canadian accounts, designed a Customer Success Journey with Activate, Adopt and Advocate stages for three segments, and built tracking for outreach covering 150+ contacts.

Questions:
1. Which CRM or tools do you use today, and should we keep them?
2. How many open deals and accounts are there?
3. Who will use the pipeline day to day?

Next step: a 20-minute call on Upwork where you walk us through how a deal moves today. We then propose a fixed-price setup.
```

## 8. Data analysis

```
You have [DATA, for example two years of sales and marketing data] and need clear answers on [QUESTION, for example which channels drive repeat customers], backed by the numbers.

We would clean and check the data, run the analysis in Python with statistical tests behind each finding, and deliver a plain-language report with charts plus the notebook, so it can be rerun on new data.

Relevant work: Famifex provides data analysis with statistical testing and time-series forecasting. We compared TimeGAN with diffusion models across 11 financial assets.

Questions:
1. Which decisions will this analysis support?
2. What format is the data in, and roughly how many rows?
3. Do you need a forecast, or an explanation of what has happened?

Next step: share a sample or the column list here, after an NDA if needed, and we will send a fixed price.
```

## 9. AI motion graphics or video

```
You need a [LENGTH] video for [PRODUCT] that will run on [PLATFORM] and get [AUDIENCE] to [ACTION], in the style of your brand.

We would write the script first, show you the key frames in your colours, then animate and send a draft for comments. We use AI image and video models together with vector animation and editing, and check every scene before it goes into the film. You receive the files in each format you need, with subtitles in Russian or English.

Relevant work: Famifex made a 15-second animated film for its own website, attached here. It has no words, so it works in both languages of the site.

Questions:
1. Where will the video be shown, and in which formats?
2. Do you have product photos or footage, or should everything be drawn?
3. Do you need music or a voice, and in which language?

Next step: answer these here and we will reply with an idea in a few lines and a fixed price.
```

---

## Follow-up messages

On Upwork you can usually message a client only after they have started a conversation with you. Use these once a chat exists, or after a direct enquiry.

**No reply, 3 to 4 days after the client opened a chat:**

```
Hi [NAME], a quick follow-up on [PROJECT]. If it helps, we can start with a short paid pilot on [SMALLEST USEFUL PIECE] so you can judge the work before committing to the full project.
```

**No reply, one week later (last message):**

```
Hi [NAME], we will not follow up again after this. If [PROJECT] comes back on the table, we are glad to pick it up from here, and the questions above still apply.
```

**Client asked for a price before giving details:**

```
Thanks, [NAME]. The price depends mostly on [MAIN COST DRIVER]. With the answers to the questions above we can send a fixed price. If the scope is still open, we can write the specification with you as a first paid milestone.
```

---

## After the call

Send within one working day of the call, in the Upwork chat.

```
Hi [NAME], thanks for the call today. Summary of what we agreed:

Goal: [ONE SENTENCE]
Scope for this contract: [3 TO 5 ITEMS]
Not included for now: [ITEMS]
Milestones:
1. [MILESTONE 1]: [DELIVERABLE], [DAYS] days, [PRICE]
2. [MILESTONE 2]: [DELIVERABLE], [DAYS] days, [PRICE]
3. [MILESTONE 3]: [DELIVERABLE], [DAYS] days, [PRICE]

From you: [ACCESS, FILES, DECISIONS NEEDED]

We sign the NDA before you share data. Code, files and reports belong to you after full payment.

If this matches your notes, send the contract with milestone 1 and we will start.
```

**If the client prefers hourly:**

```
Hourly works too. Our rate is [RATE] per hour, with a weekly limit of [HOURS] hours to start. We will send a short written update at the end of each week: what was done, what is next, and any blockers.
```
