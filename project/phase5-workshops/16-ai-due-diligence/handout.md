# AI Due Diligence for Investors -- Participant Handout

**Code & Coffee Philadelphia | Workshop WS-016**
**The Turkish Brew | 1444 N 7th St, Philadelphia, PA 19122**

---

## The 7 AI Business Model Archetypes

| # | Archetype | Defensibility | Example | Key Moat | Typical Valuation Multiple |
|---|-----------|---------------|---------|----------|--------------------------|
| 1 | Foundation Model | Very High | OpenAI, Anthropic | Compute + data + talent barriers | 50-100x ARR |
| 2 | Vertical AI Platform | High | Harvey (legal), Abridge (health) | Domain data + workflow lock-in | 20-40x ARR |
| 3 | AI Infrastructure | Moderate-High | Pinecone, Weights & Biases | Developer ecosystem + switching cost | 15-30x ARR |
| 4 | Data Flywheel | Moderate | Scale AI, Snorkel | Proprietary labeled data compounds | 15-25x ARR |
| 5 | AI-Enhanced SaaS | Moderate-Low | Notion AI, Canva Magic | Existing user base, not AI itself | 10-20x ARR |
| 6 | API Wrapper | Low | Many YC S23 companies | Minimal -- race to bottom pricing | 5-10x ARR |
| 7 | AI Services | Very Low | Palantir clones, AI consultancies | People-dependent, linear scaling | 3-8x ARR |

**How to use:** Classify first, then benchmark against comparable exits in the same archetype.

---

## The 23-Point Technical Red Flag Checklist

### CRITICAL (Any single flag = deep investigation required)

- [ ] 1. No model card or architecture disclosure
- [ ] 2. Demo-only AI with no API access for evaluation
- [ ] 3. Cannot provide model performance benchmarks on standard datasets
- [ ] 4. "Proprietary LLM" claims with under $10M raised (likely fine-tuning, not training)

### HIGH (2+ flags = serious concern)

- [ ] 5. Single-source training data dependency
- [ ] 6. No ML engineers on founding team
- [ ] 7. Accuracy metrics without error analysis or confusion matrices
- [ ] 8. No data pipeline or feedback loop from production to training
- [ ] 9. GPU costs absent from financial model or projections
- [ ] 10. No model versioning or experiment tracking
- [ ] 11. Cannot explain how model handles novel/adversarial inputs
- [ ] 12. Outsourced entire ML development to contractors

### MEDIUM (Pattern of 3+ = yellow flag)

- [ ] 13. No A/B testing infrastructure for model improvements
- [ ] 14. Single model architecture with no experimentation history
- [ ] 15. No bias audit or fairness evaluation documented
- [ ] 16. Training data sourced entirely from public internet
- [ ] 17. No model monitoring or drift detection in production
- [ ] 18. Latency / throughput benchmarks unavailable
- [ ] 19. No clear data labeling quality control process
- [ ] 20. Cannot articulate the difference between their approach and a GPT-4 prompt

### LOW (Contextual -- may be acceptable at early stage)

- [ ] 21. No published research or technical blog posts
- [ ] 22. Reliance on a single cloud provider with no migration plan
- [ ] 23. No open-source contributions or community engagement from the technical team

**Scoring:** Count the flagged items. Weigh CRITICAL flags at 3x, HIGH at 2x, MEDIUM at 1x.
- 0-5 weighted points: Green light
- 6-12 weighted points: Proceed with additional technical diligence
- 13+ weighted points: Pass or demand significant risk mitigation

---

## Data Moat Scoring Matrix

Score each dimension from 1 (weak) to 5 (strong). Total out of 25.

| Dimension | 1 (Weak) | 2 | 3 (Moderate) | 4 | 5 (Strong) |
|-----------|----------|---|--------------|---|------------|
| **Data Exclusivity** | Public datasets only | Public + licensed | Licensed + some proprietary | Mostly proprietary | Fully proprietary, hard to replicate |
| **Feedback Loop** | No user data captured | Basic analytics | Manual annotation pipeline | Semi-automated improvement | Auto-improving from usage data |
| **Network Effect** | Data does not improve with users | Slight improvement | Moderate data compounding | Strong compounding | Each user makes product better for all |
| **Regulatory Barrier** | No compliance moat | Basic security | Industry-specific handling | Certified (SOC2, etc.) | HIPAA/ITAR/FedRAMP creates switching cost |
| **Data Volume** | <1K samples | 1K-10K samples | 10K-100K labeled samples | 100K-1M samples | 1M+ with continuous growth |

**Interpretation:**
- **20-25:** Strong moat. Move quickly -- this is defensible.
- **13-19:** Moderate moat. Investable with clear path to strengthen.
- **5-12:** Weak moat. Pass or demand significant pivot toward data defensibility.

---

## AI Team Assessment Quick Reference

### Green Flags (look for 3+ to feel confident)
- PhD or published papers in the RELEVANT ML subfield
- Prior experience shipping ML products to production (not just research)
- GitHub repos showing model training, evaluation, MLOps (not just API calls)
- Technical co-founder who can whiteboard architecture cold
- Experience with MLOps tooling (Kubeflow, MLflow, Weights & Biases)
- Clear, honest articulation of model limitations and failure modes

### Red Flags (any single red flag = dig deeper)
- "AI team" is a single prompt engineer with no ML background
- Cannot explain model architecture beyond "we use GPT-4 / Claude"
- No one on team has deployed a model at production scale
- Outsourced all ML work to contractors or agencies
- Confuses fine-tuning with training from scratch
- No plan for model evaluation, monitoring, or drift detection

### The One Question That Reveals Everything
> "Walk me through how your model handles an input it has never seen before."

**What good looks like:** Specific discussion of edge cases, confidence thresholds, fallback strategies, and continuous learning.

**What bad looks like:** Vague generalities, deflection to "we are always improving," or confusion about what the question means.

---

## AI Unit Economics Reference

### Cost Structure Comparison

| Cost Component | Traditional SaaS | AI Startup |
|----------------|-----------------|------------|
| Gross Margin | 80-90% | 55-70% |
| Infrastructure (% of COGS) | 5-15% | 40-60% |
| R&D (% of revenue) | 15-25% | 30-50% |
| Customer Acquisition Cost | Moderate | 3-5x higher (integration complexity) |
| Marginal Cost per User | Near zero | Scales with compute (inference) |

### Key Formulas for AI Due Diligence

**True AI COGS per User:**
```
Inference cost per call x Calls per session x Sessions per month
+ Data storage per user per month
+ Model retraining allocation (annual cost / 12 / user count)
+ Data labeling allocation
+ MLOps infrastructure allocation
= True monthly COGS per user
```

**AI Gross Margin:**
```
(Monthly revenue per user - True AI COGS per user) / Monthly revenue per user
```

**Compute Scaling Factor:**
```
If doubling users doubles compute cost = Linear scaling (bad)
If doubling users increases compute 1.3x = Sub-linear scaling (acceptable)
If doubling users increases compute <1.1x = Batch efficiency (good)
```

---

## AI Technical Diligence One-Pager Template

**Company:** _________________________________ **Date:** _______________
**Evaluator:** ________________________________ **Stage:** ______________

### 1. AI Classification
- **Archetype (1-7):** _____
- **Defensibility Tier:** High / Moderate / Low
- **Comparable Exits:** _____________________________________

### 2. Technical Validity
- **Red Flag Score:** _____ / 23 (weighted: _____ )
- **Architecture Assessment:** ________________________________
- **Demo vs. Production Gap:** ________________________________

### 3. Data Moat Score
- **Total Score:** _____ / 25
- **Weakest Dimension:** ________________________________
- **Feedback Loop Status:** ________________________________

### 4. Team Capability
- **ML Talent Depth:** ________________________________
- **Production Experience:** Yes / No / Partial
- **Key Person Risk:** High / Medium / Low

### 5. Unit Economics
- **True COGS per User:** $ _____
- **True Gross Margin:** _____ %
- **Compute Scaling:** Linear / Sub-linear / Batch efficient

### 6. Investment Thesis
- **Verdict:** INVEST / PASS / CONDITIONAL
- **Key Terms / Conditions:** ________________________________
- **Milestones to Next Round:** ________________________________

---

## AI-Assisted Diligence: Quick-Start Prompts

### Claude Code -- Technical Repo Analysis
```
Analyze this GitHub repository for AI/ML maturity:
1. What ML frameworks and libraries are used?
2. Is there evidence of model training code (not just API calls)?
3. What is the test coverage, particularly for ML components?
4. Are there MLOps configurations (CI/CD for models, experiment tracking)?
5. What is the ratio of ML code to application code?
```

### Manus AI -- Competitive Landscape
```
Research the competitive landscape for [COMPANY DESCRIPTION]:
1. Identify direct and indirect competitors
2. Compare technical approaches (model architectures, data strategies)
3. Analyze patent filings for relevant prior art
4. Map the founding teams' backgrounds and publications
5. Estimate market size from multiple data sources
```

### Claude Cowork -- Financial Stress Test
```
Open this financial model and:
1. Identify the GPU/compute cost assumptions
2. Stress test: what happens if inference costs remain flat (no Moore's Law improvement)?
3. Compare their gross margin projections to industry benchmarks (60-70% for AI)
4. Flag any revenue growth assumptions that exceed comparable AI companies
5. Generate a sensitivity analysis on compute cost vs. user growth
```

---

## Philadelphia AI Investment Landscape -- Quick Reference

| Metric | Value |
|--------|-------|
| AI Startup Equity Funding (2024) | $576 million |
| Global Startup Ecosystem Ranking | #13 (up 12 spots) |
| Total Tech Ecosystem Value | $92 billion |
| VC Market Ranking | Top 10 (PitchBook 2025) |
| Average Tech Salary | $121,187 |
| Tech Positions | 235,000+ |

**Key Institutions:** Ben Franklin Tech Partners ($5B+ economic impact) | UPenn ($10M StartUP Fund) | Pennovation Center (70+ companies) | One Six One Ventures (local VC)

**Notable AI Exits/Growth:** dbt Labs (910% growth) | HealthVerity | Ghost Robotics

---

*Prepared by Code & Coffee Philadelphia | codephilly.com | phillycodes.rsvp*
*3,500+ members | 204+ events | Backed by Google, Anthropic, Pinecone, Ben Franklin Tech Partners*
