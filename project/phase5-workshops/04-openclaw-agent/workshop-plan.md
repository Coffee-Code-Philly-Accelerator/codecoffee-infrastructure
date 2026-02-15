# Workshop Plan: OpenClaw -- Your Personal AI Agent

## Facilitator Guide -- Minute-by-Minute

**Workshop Title:** OpenClaw: Your Personal AI Agent
**Duration:** 2.5 hours (150 minutes)
**Venue:** The Turkish Brew, 1444 North 7th Street, Philadelphia, PA 19122
**Capacity:** 60 seated
**Target Audience:** Developers and tech-curious individuals interested in self-hosted AI
**Required Equipment:** Projector, facilitator laptop, backup hotspot, phone for Telegram demo
**Facilitator Prep:** Arrive 45 minutes early. Pre-test the full installation flow on a clean machine. Have a working OpenClaw instance + Telegram bot ready as backup demo.

---

## Pre-Workshop Checklist (45 minutes before)

- [ ] Arrive at Turkish Brew, test projector and WiFi
- [ ] Verify OpenClaw repo is accessible (GitHub might be slow on venue WiFi)
- [ ] Pre-download OpenClaw repo as a zip backup (in case git clone is slow for 60 people)
- [ ] Have USB drives with OpenClaw repo + Python installers for offline install
- [ ] Test Telegram bot creation flow (BotFather is occasionally slow)
- [ ] Set up facilitator's working OpenClaw instance for demo
- [ ] Place handouts on seats
- [ ] Write WiFi password on whiteboard
- [ ] Set up "Python Install Help" station near entrance
- [ ] Confirm volunteers understand the installation flow

---

## Minute-by-Minute Breakdown

### BLOCK 1: Introduction + Why Self-Host (0:00 - 0:20)

#### 0:00 - 0:08 | Welcome + Settling In
**Talking Points:**
- "Welcome to Code & Coffee. Today is different. You're not learning a tool -- you're building infrastructure you'll own forever."
- "By the end of tonight, you'll have an AI agent running on your laptop that you can message from your phone. It costs $0/month and your data never touches anyone else's server."
- For newcomers: 3,500+ members, 204+ events, backed by Google and Anthropic

**Installation Check:**
- "Quick check: who has Python 3.10+ installed? Git? Telegram account? If you're missing any of these, head to the help desk by the door."

#### 0:08 - 0:20 | What Is OpenClaw + Why Self-Host (Slides 3-4)
**Talking Points (Slide 3 - Cost Comparison):**
- "ChatGPT Plus is $20/month. That's $240/year. In 3 years, you've spent $720 on a service you don't own and can't customize."
- "OpenClaw is $0 forever. The only cost is the electricity to run your computer -- which you're already paying."
- "But the real value isn't money. It's PRIVACY. Everything you tell ChatGPT goes to OpenAI's servers. Everything you tell OpenClaw stays on YOUR machine."

**Talking Points (Slide 4 - What Is OpenClaw):**
- "OpenClaw is not a chatbot. It's an agent FRAMEWORK. It takes actions, not just answers questions."
- "Think of it like building your own Siri -- except you can see every line of code, customize every behavior, and connect it to anything."
- "Skills are just functions. If you can write a Python function, you can teach your agent a new ability."

---

### BLOCK 2: Installation (0:20 - 0:45)

#### 0:20 - 0:30 | Live Installation Demo (Slide 5)
**Action:** Install OpenClaw from scratch on the projector.

**Demo Script:**
```bash
# Clone the repo
git clone https://github.com/openclaw/openclaw.git
cd openclaw

# Create a virtual environment (good practice)
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy the example config
cp .env.example .env

# Show the .env file -- explain each setting
cat .env
```

**Walk through .env settings:**
- `LLM_PROVIDER` -- which AI model to use for the brain (OpenAI, Anthropic, local)
- `LLM_API_KEY` -- API key for the chosen provider
- `AGENT_NAME` -- what your agent calls itself
- `LOG_LEVEL` -- how verbose the logs are

**Talking Points:**
- "The virtual environment (venv) keeps OpenClaw's dependencies isolated from your system Python. Always use one."
- "The .env file is where ALL your secrets live. Never commit this to Git. It's already in .gitignore."

```bash
# Launch the agent
python main.py
```

**Show it running:** "Your agent is now alive. It's listening for connections. Right now it has no way to receive messages -- we fix that next."

#### 0:30 - 0:45 | Everyone Installs (15 minutes)
**Action:** Everyone follows along. Facilitator and volunteers roam.

**Common Issues:**

| Problem | Solution |
|---------|----------|
| `python3: command not found` | Install from python.org. Mac: `brew install python3` |
| `pip: command not found` | Try `python3 -m pip install -r requirements.txt` |
| `git clone` is slow | Hand out USB drives with repo pre-downloaded |
| Permission errors | Use `python3 -m venv venv` instead of global install |
| Windows path issues | Use PowerShell, not Command Prompt. Run as Administrator if needed. |
| `ModuleNotFoundError` | Make sure venv is activated: `source venv/bin/activate` |

**Time Check at 0:40:**
- "If your agent is running and you see the startup logs, give a thumbs up."
- "If you're stuck, raise your hand. Volunteers will come to you."
- "If you can't get it running in 5 more minutes, pair up with your neighbor. You can still follow along."

---

### BLOCK 3: Connect Messaging Platforms (0:45 - 1:10)

#### 0:45 - 0:55 | Telegram Bot Setup (Slide 6)
**Action:** Live demo of creating a Telegram bot and connecting it.

**Demo Script:**
1. Open Telegram on phone
2. Search for `@BotFather`
3. Send `/newbot`
4. Name: "My OpenClaw Agent"
5. Username: "myclaw_bot" (must be unique)
6. Copy the token BotFather gives you

```bash
# Add to .env
echo "TELEGRAM_BOT_TOKEN=your_token_here" >> .env

# Restart the agent
python main.py
```

7. Open the bot in Telegram
8. Send "Hello" -- show the response on the projector

**Talking Points:**
- "That's it. Your AI agent is now accessible from your phone. Anywhere. Anytime. For free."
- "This is the moment it clicks for most people. You just built something that big tech charges $20/month for."

#### 0:55 - 1:10 | Everyone Connects + Alternative Platforms
**Action:** Everyone connects their agent to Telegram. Volunteers help with Discord/Slack for those who prefer it.

**Discord Setup (quick reference for volunteers):**
1. Go to discord.com/developers
2. Create New Application
3. Bot section -> Add Bot -> Copy token
4. Add `DISCORD_BOT_TOKEN=token` to .env
5. Invite bot to server with message read/send permissions

**Slack Setup (quick reference):**
1. Go to api.slack.com/apps
2. Create New App -> From Scratch
3. OAuth & Permissions -> Add `chat:write` and `channels:history`
4. Install to workspace, copy Bot Token
5. Add `SLACK_BOT_TOKEN=xoxb-token` to .env

**Verification exercise:**
- "Send your agent: 'What can you do?' -- it should respond with its capabilities."
- "Send: 'What time is it?' -- it should give you the current time."
- "Send: 'Remember that my favorite coffee is Turkish coffee.' -- it should acknowledge."

---

### BLOCK 4: Custom Skills (1:10 - 1:35)

#### 1:10 - 1:20 | Building Your First Skill (Slide 8)
**Action:** Live-code a weather skill.

**Demo Script:**
```python
# Create skills/weather.py
```

Show the structure of a skill file:
- Function signature with type hints
- Docstring (the agent uses this to understand when to call the skill)
- Implementation
- Return value

**Code on screen:**
```python
import httpx

async def get_weather(city: str = "Philadelphia") -> str:
    """Get the current weather for a city. Call this when the user
    asks about weather, temperature, or whether they need a jacket."""
    async with httpx.AsyncClient() as client:
        resp = await client.get(
            f"https://wttr.in/{city}?format=%C+%t+%h+%w"
        )
        return f"Weather in {city}: {resp.text}"
```

Register the skill and restart:
```bash
python main.py
```

Test in Telegram:
```
User: "What's the weather in Philadelphia?"
Agent: "Weather in Philadelphia: Partly cloudy +45F 65% ↑12mph"
```

**Talking Points:**
- "The docstring is critical. It tells the agent's brain WHEN to use this skill. Write it like you're explaining to a new assistant."
- "The `wttr.in` API is free, no API key needed. Perfect for a first skill."

#### 1:20 - 1:35 | Build More Skills + Guided Practice
**Action:** Everyone builds at least one more skill.

**Skill options (templates on the handout):**

**Reminder Skill (Easy):**
```python
async def set_reminder(message: str, minutes: int) -> str:
    """Set a reminder. Call when user says 'remind me' or 'in X minutes'."""
    # Schedule a callback
    await schedule_callback(minutes * 60, send_message, message)
    return f"Reminder set: '{message}' in {minutes} minutes"
```

**Daily Briefing Skill (Medium):**
```python
async def daily_briefing() -> str:
    """Generate a morning briefing with weather, calendar, and tasks.
    Call at 8 AM or when user asks for their briefing."""
    weather = await get_weather("Philadelphia")
    # Add calendar and task integrations
    return f"Good morning! Here's your briefing:\n\n{weather}\n\nHave a great day!"
```

**Facilitation:**
- Help people choose a skill that matches their interest (from registration forms)
- Non-coders: pair with volunteers who can help write the Python
- Advanced users: encourage connecting to real APIs (Google Calendar, GitHub)

---

### BLOCK 5: Security + Privacy (1:35 - 1:55)

#### 1:35 - 1:50 | Security Best Practices (Slide 10)
**Talking Points:**

**API Keys:**
- "Your .env file is the crown jewel. If someone gets your .env, they can impersonate your agent, use your API credits, and read your messages."
- "Never commit .env to Git. Never share it in Discord. Never screenshot it."
- "Rotate your bot tokens periodically. If you suspect compromise, regenerate immediately."

**Network Security:**
- "Right now your agent runs locally, which is safe. If you deploy to a VPS or expose it to the internet, you need HTTPS."
- "Cloudflare Tunnel is the easiest way to expose a local service securely -- no port forwarding, free tier available."
- "Never expose port 22 (SSH) to the internet without key-based authentication."

**Permissions:**
- "Principle of least privilege: give your agent the minimum permissions it needs."
- "A Telegram bot that only reads your messages doesn't need admin access to your group."
- "A calendar skill that shows events doesn't need write access to create them -- until you specifically add that feature."

**Data:**
- "OpenClaw stores conversation logs locally. Encrypt your disk (FileVault on Mac, BitLocker on Windows)."
- "If running on a VPS, choose providers with disk encryption: Hetzner, DigitalOcean, Oracle Cloud."

#### 1:50 - 1:55 | Security Checklist (Interactive)
**Action:** Walk through the security checklist from the handout. Everyone checks their setup.

- [ ] .env is in .gitignore
- [ ] No API keys hardcoded in source files
- [ ] Bot token has minimum required permissions
- [ ] Disk encryption enabled on host machine
- [ ] Agent logs don't contain sensitive data
- [ ] If exposed to internet: HTTPS is configured

---

### BLOCK 6: Q&A + Customization Help + Networking (1:55 - 2:30)

#### 1:55 - 2:10 | Q&A
**Common Questions:**
1. "Can I run this on my phone?" -- Not directly, but you can deploy to a cheap VPS ($3/month) and interact via Telegram from your phone.
2. "What LLM does it use?" -- You choose. OpenAI, Anthropic, or run a local model (Ollama/llama.cpp) for full privacy.
3. "Is this legal at work?" -- Check your company's policies on self-hosted tools and data handling. OpenClaw itself is MIT licensed.
4. "How much does the LLM API cost?" -- Depends on usage. For personal use with a smaller model, typically $1-5/month in API calls. Or use a local model for $0.
5. "Can multiple people use one agent?" -- Yes, you can run it as a team bot in a shared Discord/Slack channel.

#### 2:10 - 2:30 | Networking + Individual Help
**Action:** Open networking. Facilitator and volunteers help with individual customization.

- Help people who got stuck during the workshop
- Help advanced users set up Google Calendar or GitHub integrations
- Promote next workshop: Claude Cowork
- Share Discord invite for ongoing #ai-tools support
- Thank Turkish Brew

---

## Post-Workshop Checklist

- [ ] Send post-event email (Sunday morning)
- [ ] Post event photos to Instagram and Discord
- [ ] Create #openclaw channel in Discord (if not exists) for ongoing support
- [ ] Send feedback survey
- [ ] Log attendance and installation success rate
- [ ] Thank Turkish Brew staff
- [ ] Share any custom skills created during the workshop to the community repo

---

## Emergency Fallbacks

| Scenario | Plan B |
|----------|--------|
| GitHub is down | USB drives with pre-downloaded repo |
| WiFi is too slow for 60 clones | USB distribution + mobile hotspot |
| Telegram BotFather is slow | Pre-created bot tokens as backup (disposable) |
| Python install fails on Windows | Provide Docker alternative: `docker compose up` |
| LLM API is down | Use a mock/stub mode for skill testing |
| Projector fails | Screen share via Discord call |

---

## Volunteer Briefing Notes

1. **Priority areas:** Python installation on Windows (most common issue), venv activation, Telegram bot creation
2. **Key commands to know:**
   - `python3 -m venv venv && source venv/bin/activate`
   - `pip install -r requirements.txt`
   - `cp .env.example .env`
   - `python main.py`
3. **If someone is completely stuck:** Help them pair with a neighbor. Two people can work on one laptop and the other can watch and take notes.
4. **Scope:** Focus on getting the agent running + one platform connected. Custom skills are a bonus.
5. **After the workshop:** Direct people to Discord #ai-tools for ongoing help.

---

*Workshop plan prepared by Code & Coffee Philadelphia*
*Facilitator guide version 1.0*
*Contact: codephilly.com | discord.gg/5Vev8Ur3HX*
