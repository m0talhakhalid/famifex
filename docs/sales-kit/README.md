# Famifex sales kit

> These texts were written for the earlier version of the site and list the older services. The current services are in `src/content/data.en.ts` and `data.ru.ts`; check a text against them before sending it. The AI motion graphics and video texts were added in December 2026 and match the current site.

Copy-ready text for winning work on Upwork, on Fiverr and through direct outreach. Every fact about the company and its work comes from Business_Capabilities.pdf and src/content/data.ts, except the short film, which is in this repository (public/video/tea-for-two.mp4). Nothing here claims clients, reviews, ratings, earnings, job counts or years in business.

## Files

| File | Use it for |
| --- | --- |
| upwork-agency-profile.md | Agency title, overview, services, skills, 9 portfolio items, and five service-line profile variants |
| upwork-project-catalog.md | Seven Project Catalog offers, each with Starter, Standard and Advanced tiers |
| fiverr-gigs.md | Seven Fiverr gigs with packages, FAQ, buyer requirements and tags |
| proposal-templates.md | Proposal framework, Connects guidance, 9 proposal templates, follow-ups and the after-call summary |
| outreach-templates.md | LinkedIn messages and a three-step cold email sequence |

## How to use the kit

1. **Set up the Upwork agency profile first.** Paste the title, overview, services and skills, then add the 9 portfolio items with a cover image each.
2. **Publish two or three Project Catalog offers**, starting with the RAG chatbot, n8n automation and Next.js MVP, once prices are set.
3. **Start bidding with the proposal templates.** Pick the closest template, replace every [BRACKET] with details from the job post, and cut anything that does not apply. Read the opening two sentences on their own: they are all the client sees in the list.
4. **Publish one Fiverr gig, then add more.** Fiverr advises adding gigs after the first one earns sales. Suggested order: RAG chatbot, workflow automation, Next.js web app, AI motion graphics and video.
5. **Run direct outreach in small batches.** Research each prospect, write the personal line by hand, and use only the proof points listed in outreach-templates.md.

## What to fill in

| Placeholder | Where | What to put |
| --- | --- | --- |
| [PRICE] | Catalog tiers, Fiverr packages, after-call summary | Price per tier or milestone, set by the company |
| [DAYS] | Catalog tiers, Fiverr packages, after-call summary | Delivery time in days |
| [REVISIONS] | Catalog tiers, Fiverr packages | Number of revision rounds |
| [NUMBER] | Catalog tiers, Fiverr packages | Quantities: pages, documents, video seconds, services, leads, workflows |
| [RATE], [HOURS] | Proposal templates (hourly option) | Hourly rate and weekly hour limit |
| [IMAGE] | Portfolio items, catalog and gig galleries | Your own screenshots or diagrams, with no contact details or client data |
| [LINK: add after checking] | Portfolio items 5.2, 5.5, 5.7 | Agentic OSINT Platform, Financial RAG System and Online Boutique on AWS EKS have no verified link in data.ts. Add one only after checking it works and shows no contact details |
| [WEBSITE] | Outreach | The live Famifex site. data.ts currently lists https://business-capabilities.vercel.app |
| [POSTAL ADDRESS] | Outreach signature | A valid postal address (required for US cold email) |
| [SIGNATURE] | Outreach | The company signature at the end of outreach-templates.md |
| [NAME], [FIRST NAME] | Outreach, follow-ups | The client's name |
| Profile links | Upwork and Fiverr | Once the agency profile and gigs are live, add their URLs to the website contact page and to your email signature for direct outreach only, never inside Upwork or Fiverr |

Also check before publishing:

- In upwork-agency-profile.md section 6.4, replace the "Facebook Ads Manager" skill with the ad platforms the company actually used (the PDF says only "paid social ads platforms").
- Video samples: upload the file public/video/tea-for-two.mp4 itself as the sample. It shows only the drawing and the Famifex logo, no contact details. Do not link the website page it plays on, because that page shows contact details. It is the only sample so far, made for our own website, so never present it as client work. Add client videos when you have permission to show them.
- The five profile variants in section 6 of upwork-agency-profile.md: Upwork retired specialised profiles on 28 May 2026. Use the variants as the main profile of the account that bids for that kind of work, as an alternative agency overview, or as source text for proposals.

## Owner-approved commitments

Use these and no others when you promise something:

- We sign an NDA before any data is shared.
- We reply within one working day.
- Results (code, files, reports) belong to the client after full payment.
- A short paid pilot stage is available before a larger project.
- The specification can be prepared together with the client.
- Work is billed as fixed-price milestones or hourly.

## Platform rules to remember

### Upwork

- **No contact details before a contract.** Sharing or asking for email, phone, messenger or other contact information before a contract starts breaks the Terms of Service and can lead to restrictions, loss of badges or permanent account closure. This covers proposals, messages, interviews and profiles. Exceptions are narrow (Enterprise clients, legal needs such as an NDA).
- **Links:** before linking GitHub, Hugging Face, a live demo or the website, check that the page shows no email, phone or messenger handle. The Famifex website has a contact page, so do not link it from Upwork.
- **Keep the work on Upwork.** Payments for clients met on Upwork go through Upwork. Do not offer discounts for paying outside. Check Upwork's current Terms of Service for the period during which this applies.
- **Calls:** use Upwork's own messages and video calls before a contract.
- **Connects:** each job shows its Connects cost. Boosting is an optional auction for the top four places. Spend Connects only on jobs that match the portfolio (see proposal-templates.md).
- **Proposals:** clients see the opening lines first. Keep proposals short; Upwork recommends 200 to 300 words or fewer. These templates are under 180.
- **Editing:** a proposal can be edited for 6 hours after sending, or until the client views it.
- **Specialised profiles** no longer exist (retired 28 May 2026). Upwork now highlights the most relevant work and skills on the main profile automatically.
- **Project Catalog:** titles start with "You will get" and are limited to 75 characters including that prefix. Clients have 48 hours to submit mandatory requirements, or the order is cancelled and refunded.
- **Portfolio items:** title 70 characters, role 100, description 600, up to 5 skills.

### Fiverr

- **All business stays on Fiverr.** Do not share email, phone numbers or messaging apps, and do not suggest other payment methods. Breaking this rule removes Fiverr's payment and dispute protection and can lead to account suspension.
- **Nothing off-platform in the gig.** No contact details or external links in titles, descriptions, FAQs, images, videos or requirements.
- **No personal data products.** Fiverr bans pre-made lists of personal data and scraping social media for information about people. Research delivered in an order must be unique to that order and limited to business data. Gig 6 is written to fit this.
- **One account per person.** Publish from the account of the person who manages delivery, and keep the credit lines in each gig.
- **Start small.** Fiverr advises starting with one gig and adding more after it earns sales and feedback.
- **Never claim ratings or reviews** you do not have, on either platform.

### Direct outreach

- Include sender details, a postal address and an opt-out line; honour opt-outs at once (US CAN-SPAM requires within 10 business days).
- For EU and UK prospects, GDPR and PECR apply: business contacts only, relevant to their role, with a record of where you found them.
- Never contact an Upwork or Fiverr client outside the platform.

## Writing rules used in this kit

- Plain professional English, no buzzwords or filler lines.
- No em or en dashes, arrows, middle dots, bullet characters or ellipsis characters. Markdown "-" list markers are used for lists.
- Only facts from the source documents; describe work as delivered by Famifex, a company that provides services, never by a team or partners, and do not name anyone or give their education.

These were checked by code point with Node before the kit was handed over. If you edit the text, keep to the same rules.

## Sources

Platform rules and best practice were checked in November 2026. Some limits come from third-party guides and are marked as such in the files; confirm them in the live editors.

Upwork:

- [Agency Profile (Upwork Help Center)](https://support.upwork.com/hc/en-us/articles/360009646433-Agency-Profile)
- [How To Create an Impressive Agency Profile on Upwork (2026 Guide)](https://www.upwork.com/resources/how-to-craft-an-impressive-agency-profile-on-upwork): services and skills limits
- [Create a Specialized Profile (Upwork Help Center)](https://support.upwork.com/hc/en-us/articles/115013750068-Create-a-Specialized-Profile): retirement on 28 May 2026
- [Upwork portfolio help article](https://support.upwork.com/hc/en-us/articles/360016144974) and [How to add a portfolio on Upwork (GigRadar)](https://gigradar.io/blog/how-to-add-a-portfolio-on-upwork): portfolio field limits
- [Quick Reference: All Upwork Character Limits (Snipework, 2026)](https://snipework.com/blog/upwork-character-limits-2026) and [Upwork profile overview guide (Snipework)](https://snipework.com/blog/upwork-profile-overview-guide): title and overview limits (third party)
- [How To Create a Proposal On Upwork That Wins Jobs](https://www.upwork.com/resources/how-to-create-a-proposal-that-wins-jobs) and [Upwork Cover Letter Tips: 2026 Guide](https://www.upwork.com/resources/cover-letter-tips): proposal length and opening lines
- [How To Boost Your Proposal on Upwork](https://www.upwork.com/resources/how-to-boost-proposal): boost auction and the 6-hour edit window
- [How To Get More Connects on Upwork in 2026](https://www.upwork.com/resources/how-to-get-more-connects) and [Is Upwork Free To Join? (2026)](https://www.upwork.com/resources/is-upwork-free): Connects allocations
- [How To Create a Project in Project Catalog](https://www.upwork.com/resources/how-to-create-project-catalog-service): tiers, steps and the 75-character title
- [Get Started with Project Catalog](https://support.upwork.com/hc/en-us/articles/360058234233-Get-Started-with-Project-Catalog), [Setting Requirements](https://support.upwork.com/hc/en-us/articles/4407894806547-Setting-Requirements) and [How We Review Your Project Catalog Project](https://support.upwork.com/hc/en-us/articles/4408644453395-How-We-Review-Your-Project-Catalog-Project)
- [Upwork contact information policy (Help Center)](https://support.upwork.com/hc/en-us/articles/360051749534), [Unsolicited Contact](https://support.upwork.com/hc/en-us/articles/360051800034-Unsolicited-Contact-) and [Get to know each other before a contract](https://support.upwork.com/hc/en-us/articles/17995658941843--Get-to-know-each-other-before-a-contract)

Fiverr:

- [Creating a Gig](https://help.fiverr.com/hc/en-us/articles/360010451397-Creating-a-Gig) and [Gigs best practices](https://help.fiverr.com/hc/en-us/articles/360010452317-Gigs-best-practices)
- [Requirements and guidelines for your Gig](https://help.fiverr.com/hc/en-us/articles/360011421218-Requirements-and-guidelines-for-your-Gig)
- [Fiverr character limits in 2026 (EduEarnHub)](https://eduearnhub.com/fiverr-character-limits/): title, description, tag and package limits (third party)
- [Community Standards: Off-platform policy](https://help.fiverr.com/hc/en-us/articles/38728907371665-Community-Standards-Off-platform-policy) and [Stay protected: Fiverr's off-platform policy](https://help.fiverr.com/hc/en-us/articles/12792122691601)
- [Prohibited services on Fiverr](https://help.fiverr.com/hc/en-us/articles/49174121395729-Prohibited-services-on-Fiverr) and [Community Standards: Integrity and Authenticity](https://help.fiverr.com/hc/en-us/articles/32243087473553-Integrity-and-Authenticity)

Buyers and outreach:

- [How to Choose an AI Development Agency: A Buyer's Checklist for 2026 (Sand Labs)](https://sandlabs.com.au/blog/how-to-choose-ai-development-agency), [What B2B buyers expect from an AI-era agency partner (Clear Digital)](https://www.cleardigital.com/insights/what-b2b-buyers-expect-from-ai-era-agency-partner) and [Clutch: AI integration for businesses](https://clutch.co/resources/ai-integration-for-businesses): buyers ask for proof of shipped work, realistic timelines, clear scope and ownership of the data and code. The kit answers these with real project figures, milestone plans, a paid pilot and code ownership after payment. Most of these sources are vendor-written.
- [CAN-SPAM Act: A Compliance Guide for Business (US FTC)](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)
