# Claude Code Project Instructions

## Rate Limit Management Protocol

When orchestrating parallel sub-agents (Task tool), follow these rules to avoid hitting API rate limits:

### Parallelism Limits
- **Max 5 concurrent agents** for heavy workloads (writing 30KB+ files, multi-file builds)
- **Max 8 concurrent agents** for medium workloads (document writing, research)
- **Max 12 concurrent agents** for light workloads (file reads, searches, small edits)

### Staggered Launch Pattern
When launching more than 5 agents:
1. Launch the first batch (up to 5 agents)
2. Wait for at least 2 agents to complete before launching the next batch
3. Monitor for rate limit signals ("out of extra usage", 429 errors, slow responses)
4. If any agent hits a rate limit, pause all new launches for 5 minutes

### Agent Model Selection
- Use `model: "sonnet"` for standard build tasks (writing files, documents, code)
- Use `model: "opus"` only for tasks requiring deep strategic reasoning or complex architecture
- Use `model: "haiku"` for simple tasks (file creation from templates, basic edits, searches)

### Token Budget Awareness
- Each heavy agent (React component builder) uses ~150K tokens
- Each medium agent (document writer) uses ~120K tokens
- Each light agent (workshop package) uses ~80K tokens
- Budget total parallel token consumption before launching

### Recovery Protocol
If agents hit rate limits mid-execution:
1. Let all running agents finish or timeout
2. Inventory what was completed vs what's missing
3. Launch gap-filling agents in batches of 2-3
4. Use `model: "sonnet"` for recovery agents to reduce token pressure

## Project Structure
- `project/` contains all deliverables organized by phase
- `project/shared/brand.js` and `project/shared/data.js` are shared resources
- `project/STRATEGY.md` provides strategic context for all artifacts
- `project/research/` contains ecosystem research data
