# AI for Sales & Marketing Teams -- Participant Handout

**Code & Coffee Philadelphia | Corporate Workshop**
**Venue:** The Turkish Brew, 1444 N 7th St, Philadelphia, PA 19122

---

## The Content Engine Framework

| Step | Action | Output |
|------|--------|--------|
| **1. STRATEGY INPUT** | Define ICP, pillars, voice, channels | Content Strategy Brief |
| **2. CALENDAR GENERATION** | AI builds 30-day plan | Full month content calendar |
| **3. CONTENT CREATION** | Generate drafts for Week 1+ | Ready-to-edit content pieces |
| **4. PERSONALIZATION** | Customize for segments & prospects | Targeted, high-converting assets |

---

## Content Strategy Brief Template

Complete this before generating any content:

**Company:** ________________________________
**What we sell:** ________________________________
**ICP (Ideal Customer Profile):**
- Industry: ________________________________
- Buyer job title: ________________________________
- Company size: ________________________________
- Top 3 pain points:
  1. ________________________________
  2. ________________________________
  3. ________________________________

**Content Pillars (3-5 topics you want to own):**
1. ________________________________
2. ________________________________
3. ________________________________

**Brand Voice (3 adjectives):** ________________________________

**Channels:** ________________________________

**Competitors:** ________________________________

---

## Master Prompt Library

### 1. Content Calendar Generator

```
You are a B2B content strategist with 15 years of experience. Create a
30-day content calendar for:

Company: [paste from Strategy Brief]
ICP: [paste ICP details]
Content pillars: [list your 3-5 pillars]
Channels: [LinkedIn, email, blog, etc.]
Brand voice: [3 adjectives]
Industry events/dates to incorporate: [list any]

For each day, provide a row with:
- Day number and date
- Content pillar (which of the 3-5)
- Topic
- Format (LinkedIn post, blog, email, video script, infographic)
- Hook/headline (the first line that stops the scroll)
- Key message (1 sentence)
- CTA
- Channel

Output as a markdown table. Ensure variety across pillars, formats,
and channels. Weight toward [primary channel] since that is our
highest-ROI platform.
```

### 2. LinkedIn Post Generator

```
Write a LinkedIn post for a [your role] at a [industry] company.

Topic: [from your calendar]
Audience: [ICP -- their role and pain points]
Tone: [brand voice adjectives]
Goal: [awareness / engagement / lead gen / thought leadership]

Structure:
- Line 1: Hook (pattern interrupt, bold claim, or question)
- Lines 2-8: Body with specific insight, data, or story
- Last line: CTA or thought-provoking question
- 150-200 words total
- No hashtags in body text, add 3-5 relevant ones at end

Make it sound like a real person wrote it, not a corporate press release.
Include one specific number, example, or anecdote.
```

### 3. Prospect Email Sequence (3 emails)

```
Write a 3-email cold outreach sequence:

FROM: [your name, title, company]
TO: [prospect's title] at [type of company]
OUR PRODUCT: [what you sell and key differentiator]
THEIR PAIN: [specific problem you solve]
TRIGGER: [why reaching out now -- they just raised funding, hired for X role, posted about Y]

EMAIL 1 -- "The Value-First Open" (Day 1)
- Lead with an insight relevant to their business
- No pitch yet -- just establish relevance
- End with a low-friction question
- Under 100 words

EMAIL 2 -- "The Proof Point" (Day 3)
- Reference a case study or result
- Connect it to their specific situation
- Soft mention of how you helped
- Under 120 words

EMAIL 3 -- "The Direct Ask" (Day 7)
- Acknowledge they are busy
- Clear, specific ask (15-min call, demo, etc.)
- Include 2-3 specific time slots
- Under 80 words

Make each email feel personally written, not templated.
```

### 4. Sales One-Pager / Battlecard

```
Create a one-page sales document:

Product: [your product/service]
Target audience: [specific segment or prospect type]
Key differentiator: [why you vs. alternatives]
Price point: [if shareable, or "contact for pricing"]

Structure:
- Headline: Clear value proposition (under 10 words)
- Subheadline: Expand with specific result or metric
- Section 1: The Problem (3 bullets -- their pain points)
- Section 2: The Solution (3 bullets -- your benefits, not features)
- Section 3: Proof (1 testimonial quote, 2-3 key metrics)
- Section 4: How It Works (3-step process)
- CTA: Clear next step with contact info

Keep total word count under 300. Every word must earn its place.
```

### 5. Blog Post Outline Generator

```
Create a detailed blog post outline:

Topic: [from your content calendar]
Target keyword: [SEO keyword if applicable]
Audience: [ICP]
Goal: [educate / convert / rank / share]
Word count target: [800 / 1200 / 2000]

Provide:
- 5 title options (optimize for clicks and SEO)
- Introduction hook (first 2 sentences)
- 5-7 section headers (H2s)
- 2-3 bullet points under each header
- Key statistics or data points to include
- Internal/external linking opportunities
- CTA for the end of the post
- Meta description (155 characters)
```

### 6. Competitive Analysis Prompt (for Manus AI)

```
Research [competitor company name] and create a competitive
analysis including:

1. Their product/service offerings and pricing
2. Their target market and positioning
3. Their content strategy (topics, channels, frequency)
4. Their messaging and value propositions
5. Recent news, funding, or product launches
6. Customer reviews and sentiment
7. Their strengths and weaknesses

Then compare to our positioning:
- Company: [your company]
- Our strengths: [list]
- Our target: [ICP]

Identify 3 content opportunities where we can differentiate.
```

---

## Content Quality Checklist

Before publishing any AI-generated content, verify:

- [ ] **Accuracy:** All facts, numbers, and claims are correct
- [ ] **Voice:** Sounds like your brand, not generic AI
- [ ] **Value:** Reader learns something or is compelled to act
- [ ] **Specificity:** Contains real examples, data, or insights (not vague platitudes)
- [ ] **CTA:** Clear next step for the reader
- [ ] **Length:** Appropriate for the format (LinkedIn: 150-300 words, email: under 150, blog: 800-2000)
- [ ] **Human touch:** You have added personal perspective, experience, or opinion
- [ ] **Compliance:** Meets your company's brand and legal guidelines

---

## 30-Day Implementation Roadmap

### Week 1: Publish
- [ ] Review and edit Week 1 content drafts (budget 5 min per piece)
- [ ] Schedule social posts using your scheduling tool
- [ ] Send first prospect email sequences (start with 10 prospects)
- [ ] Track: impressions, engagement rate, email open rate, response rate

### Week 2: Iterate
- [ ] Generate Week 2-3 content using your calendar + prompts
- [ ] Analyze Week 1 data -- which topics and formats performed best?
- [ ] Refine prompts: "More like the post about X, less like the one about Y"
- [ ] A/B test: one AI-drafted vs. one manually-written piece

### Week 3: Scale
- [ ] Train 2+ team members using the prompt library from this handout
- [ ] Build a shared prompt repository (Notion, Google Doc, or internal wiki)
- [ ] Generate Month 2 content calendar
- [ ] Run Manus AI weekly competitive scan (15 min)

### Week 4: Measure & Report
- [ ] Compile: total content published, engagement metrics, leads generated, time saved
- [ ] Calculate ROI: hours saved x hourly rate vs. workshop cost
- [ ] Present results to leadership
- [ ] Plan Q2 content strategy with AI as a core workflow

---

## Quick Reference: When to Use Each Tool

| Scenario | Best Tool | Why |
|----------|-----------|-----|
| Draft a LinkedIn post | Claude Chat | Fast, conversational, easy to iterate |
| Generate 30 prospect emails | Claude Code | Batch processing, data-driven personalization |
| Build a PowerPoint deck | Claude Cowork | Controls desktop apps directly |
| Research a prospect company | Manus AI | Autonomous web research and compilation |
| Write a blog post | Claude Chat | Long-form content with good context handling |
| Update your CRM with notes | Claude Cowork | Desktop automation without coding |
| Analyze competitor content | Manus AI | Can browse websites and compile findings |
| Create an email template system | Claude Code | Builds reusable scripts and pipelines |

---

## Resources

### Tools
| Tool | URL | Cost |
|------|-----|------|
| Claude | claude.ai | Free / Pro $20/mo / Max $100/mo |
| Claude Code | Install via npm | Included with Max or $20/mo standalone |
| Claude Cowork | Desktop app | Included with Pro/Max |
| Manus AI | manus.ai | Free tier available |

### Community
- **Code & Coffee Discord:** discord.gg/5Vev8Ur3HX
- **Saturday Meetups:** 1pm at Turkish Brew (free)
- **Claude Code Saturdays:** Hands-on AI coding

### Contact
- **Tony Siu:** tony@codephiladelphia.com
- **Website:** codephiladelphia.com
- **RSVP:** phillycodes.rsvp

---

*Code & Coffee Philadelphia -- 501(c)(3) nonprofit (EIN 81-2908499)*
*3,500+ members | Backed by Google, Anthropic, and 10 other sponsors*
*"Your Space to Build & Brew"*
