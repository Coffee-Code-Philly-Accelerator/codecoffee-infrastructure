# AI for Research & Academic Writing -- Participant Handout

**Code & Coffee Philadelphia | Workshop WS-019**
**The Turkish Brew | 1444 N 7th St, Philadelphia, PA 19122**

---

## The 5-Stage AI Research Pipeline

| Stage | What It Does | Time | Tool | Output |
|-------|-------------|------|------|--------|
| 1. Discovery | Find 50+ relevant papers across databases | 25 min | Manus AI | Paper collection |
| 2. Extraction | Pull structured metadata from each paper | 20 min | Claude Code | Paper database (JSON) |
| 3. Analysis | Identify themes, gaps, contradictions | 25 min | Claude Code | Thematic report |
| 4. Synthesis | Generate annotated bibliography | 20 min | Claude Code | Formatted bibliography |
| 5. Outline | Build literature review structure | 20 min | Claude Code | Publication-ready outline |

---

## AI Prompt Templates

### Prompt 1: Multi-Database Paper Discovery

```
Search for academic papers on the following research topic:

TOPIC: [Your research topic in 1-2 sentences]

SEED PAPERS (papers I already know are relevant):
1. [Title by Author, Year]
2. [Title by Author, Year]
3. [Add 3-8 more]

SEARCH TERMS: [term1], [term2], [term3], [term4], [term5]

CONSTRAINTS:
- Published between [start year] and 2026
- Peer-reviewed journals and top-tier conferences preferred
- Minimum citation count: [5 for recent, 20 for older papers]
- Include: Semantic Scholar, Google Scholar, arXiv, [domain-specific DB]

For each paper found, provide:
1. Title
2. Authors (first author + et al.)
3. Year
4. Venue (journal/conference name)
5. DOI or URL
6. Citation count
7. One-sentence summary of relevance

Target: 50+ papers. Prioritize by relevance to my specific topic.
```

### Prompt 2: Structured Paper Extraction

```
Extract structured information from the following paper:

PAPER: [paste abstract and key sections, or provide DOI/URL]

Extract into this JSON format:
{
  "title": "",
  "authors": [],
  "year": "",
  "venue": "",
  "doi": "",
  "research_question": "",
  "methodology": {
    "approach": "",
    "sample_size": "",
    "data_sources": [],
    "analysis_method": ""
  },
  "key_findings": [],
  "limitations": [],
  "future_work_suggested": [],
  "relevance_to_my_topic": "",
  "relevance_score": "1-10",
  "themes": [],
  "key_quotes": []
}

Be precise. If information is not available, write "not stated".
Do NOT infer or fabricate details.
```

### Prompt 3: Thematic Analysis

```
Analyze the following collection of paper extractions and identify:

[Paste all paper extraction JSONs]

Generate:

1. THEME CLUSTERS: Group papers by research theme. For each theme:
   - Theme name and description
   - Papers belonging to this theme (by title)
   - Key findings within this theme
   - Level of consensus (high/medium/low)

2. METHODOLOGICAL TRENDS:
   - Most common research methods
   - Emerging methods gaining traction
   - Underused methods that could be valuable

3. CONTRADICTIONS:
   - Papers with conflicting findings
   - The specific points of disagreement
   - Possible explanations for the contradiction

4. TEMPORAL TRENDS:
   - How the research focus has shifted over time
   - Emerging topics in the last 2 years
   - Declining topics

5. CITATION NETWORK:
   - Most-cited papers (foundational works)
   - Papers that cite each other (research clusters)
   - Isolated papers (potential novel contributions)
```

### Prompt 4: Research Gap Analysis

```
Based on the thematic analysis above, identify research gaps:

1. UNDER-RESEARCHED AREAS:
   - Topics mentioned but not deeply investigated
   - Questions raised in "future work" sections but not yet addressed
   - Populations, contexts, or conditions not studied

2. METHODOLOGICAL GAPS:
   - Research methods not yet applied to this topic
   - Scale limitations (studies too small, too short, too narrow)
   - Replication needs (important findings not replicated)

3. THEORETICAL GAPS:
   - Theoretical frameworks not yet applied
   - Connections between themes not yet explored
   - Interdisciplinary perspectives missing

4. PRACTICAL GAPS:
   - Translation from research to practice not addressed
   - Real-world validation missing
   - Policy implications not explored

For each gap, rate:
- Significance (high/medium/low)
- Feasibility of addressing (high/medium/low)
- Your recommended research approach
```

### Prompt 5: Annotated Bibliography Generation

```
Generate a formatted annotated bibliography from these paper extractions:

[Paste paper extractions]

FORMAT: [APA 7th / MLA 9th / Chicago 17th / Other]

For each entry:
1. Full citation in the specified format
2. Summary (2-3 sentences describing the paper's contribution)
3. Methodology note (1 sentence)
4. Relevance to my topic (1 sentence)
5. Relevance score (1-10)
6. Theme assignment from thematic analysis

Sort by: [relevance score / chronological / thematic cluster]
```

### Prompt 6: Literature Review Outline

```
Generate a publication-ready literature review outline based on:

THEMATIC ANALYSIS: [paste thematic analysis output]
GAP ANALYSIS: [paste gap analysis output]
ANNOTATED BIBLIOGRAPHY: [paste bibliography]
MY RESEARCH QUESTION: [state your specific question]

Create an outline with:
1. Introduction (research context, scope, objectives)
2. Background/Theoretical Framework
3-5. Major theme sections (from thematic analysis)
6. Contradictions and Debates
7. Research Gaps and Future Directions
8. Conclusion

For each section:
- Section title
- 3-5 subsection headings
- Key arguments to make in each subsection
- Specific papers to cite (by author, year)
- Transitions between sections
- Estimated word count per section

Total target: [5,000 / 8,000 / 12,000] words
```

### Prompt 7: Academic Writing Enhancement

```
Review the following academic text for:

[Paste your draft paragraph or section]

1. STRUCTURAL CLARITY:
   - Is the argument logically structured?
   - Are there gaps in reasoning?
   - Does each paragraph have a clear topic sentence?

2. PRECISION:
   - Are claims properly hedged where appropriate?
   - Are technical terms used consistently?
   - Are there vague statements that need specificity?

3. CITATION INTEGRATION:
   - Are citations integrated naturally into the text?
   - Is there over-reliance on any single source?
   - Are there claims that need citation support?

4. SUGGESTED REVISIONS:
   - Provide specific rewording suggestions
   - Note: preserve my voice and style
   - Flag any potential academic integrity concerns

Do NOT rewrite the text. Provide feedback and suggestions only.
```

---

## Academic Integrity Guidelines

### Appropriate AI Use in Research

| Activity | Appropriate? | Notes |
|----------|-------------|-------|
| Literature search and discovery | Yes | AI as search tool |
| Extracting metadata from papers | Yes | Verify against source |
| Identifying themes and patterns | Yes | Apply your domain judgment |
| Generating summaries for comprehension | Yes | Do not submit as your writing |
| Creating outlines and structure | Yes | Customize with your analysis |
| Grammar and clarity editing | Yes | Your ideas, improved expression |
| Citation formatting | Yes | Verify accuracy |
| Writing final manuscript text | No | This must be YOUR work |
| Fabricating citations | No | Never |
| Submitting AI output as original work | No | Academic misconduct |

### Disclosure Templates

**For journal submissions:**
> "AI tools (Claude, Anthropic) were used to assist with literature search, paper extraction, and thematic analysis during the literature review process. All AI-generated outputs were verified against source materials by the author(s). The analysis, synthesis, and writing are the original work of the author(s)."

**For dissertation committees:**
> "The literature review process was accelerated using AI-assisted tools for paper discovery, metadata extraction, and thematic clustering. All findings were verified against original papers, and the intellectual analysis, argumentation, and writing represent my original scholarly contribution."

---

## Quick Reference: Research Databases by Discipline

| Discipline | Primary Databases |
|-----------|-------------------|
| Computer Science / AI | Semantic Scholar, arXiv, ACM DL, IEEE Xplore, DBLP |
| Biomedical / Health | PubMed, PMC, Cochrane Library, EMBASE |
| Social Sciences | SSRN, JSTOR, ProQuest, Sociological Abstracts |
| Education | ERIC, Education Source |
| Psychology | PsycINFO, PsycArticles |
| Business / Economics | SSRN, EconLit, ABI/INFORM |
| Engineering | IEEE Xplore, Compendex, Inspec |
| General / Cross-disciplinary | Google Scholar, Semantic Scholar, Web of Science |

---

## Ongoing Research Events at Code & Coffee

| Event | Schedule | Format |
|-------|----------|--------|
| Diffusion Paper Reading Group | Wednesdays 8-9pm EST | Discord |
| AI Paper Discussion Sessions | Biweekly | Discord + In-Person |
| Statistical/Data Science Talks | Various | Online |
| The OG Code & Coffee Meetup | Saturdays 1pm | Turkish Brew (in-person) |

**Join:** phillycodes.rsvp | Discord: discord.gg/5Vev8Ur3HX

---

*Prepared by Code & Coffee Philadelphia | codephilly.com | phillycodes.rsvp*
*3,500+ members | 204+ events | Research-forward community*
