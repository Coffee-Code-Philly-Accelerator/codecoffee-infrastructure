# OpenClaw: Your Personal AI Agent -- Participant Handout

**Code & Coffee Philadelphia** | codephilly.com | @philly_codes
**Workshop:** OpenClaw AI Agent Setup
**Venue:** The Turkish Brew, 1444 N 7th St, Philadelphia

---

## Quick Start

```bash
# 1. Clone
git clone https://github.com/openclaw/openclaw.git
cd openclaw

# 2. Virtual environment
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 3. Install
pip install -r requirements.txt

# 4. Configure
cp .env.example .env
# Edit .env with your API keys

# 5. Run
python main.py
```

---

## .env Configuration Reference

```bash
# LLM Settings
LLM_PROVIDER=anthropic          # Options: openai, anthropic, ollama
LLM_API_KEY=sk-ant-xxxxx        # Your API key
LLM_MODEL=claude-sonnet-4-20250514   # Model to use

# Agent Identity
AGENT_NAME=MyAgent              # Your agent's name
AGENT_PERSONA="You are a helpful personal assistant"

# Telegram
TELEGRAM_BOT_TOKEN=             # From @BotFather

# Discord
DISCORD_BOT_TOKEN=              # From discord.com/developers

# Slack
SLACK_BOT_TOKEN=                # From api.slack.com/apps

# Google Calendar (optional)
GOOGLE_CALENDAR_CREDENTIALS=    # Path to credentials.json

# Logging
LOG_LEVEL=INFO                  # DEBUG for troubleshooting
```

---

## Platform Setup Guides

### Telegram (Recommended First Platform)
1. Open Telegram, search for `@BotFather`
2. Send `/newbot`
3. Choose a name (e.g., "My OpenClaw Agent")
4. Choose a username (must end in `bot`, e.g., `myopenclawbot`)
5. Copy the token BotFather gives you
6. Add to .env: `TELEGRAM_BOT_TOKEN=your_token`
7. Restart: `python main.py`
8. Open your bot in Telegram and send "Hello"

### Discord
1. Go to discord.com/developers/applications
2. Click "New Application" -> name it
3. Go to "Bot" section -> "Add Bot"
4. Copy the token
5. Go to "OAuth2" -> "URL Generator"
6. Select scopes: `bot`
7. Select permissions: `Send Messages`, `Read Message History`
8. Copy the invite URL, open it, select your server
9. Add to .env: `DISCORD_BOT_TOKEN=your_token`
10. Restart: `python main.py`

### Slack
1. Go to api.slack.com/apps -> "Create New App" -> "From Scratch"
2. Name it, select your workspace
3. Go to "OAuth & Permissions" -> Add scopes: `chat:write`, `channels:history`, `channels:read`
4. Click "Install to Workspace" -> Authorize
5. Copy the "Bot User OAuth Token" (starts with `xoxb-`)
6. Add to .env: `SLACK_BOT_TOKEN=xoxb-your-token`
7. Invite bot to a channel: `/invite @YourBotName`
8. Restart: `python main.py`

---

## Skill Templates

### Weather Skill (Easy)
```python
# skills/weather.py
import httpx

async def get_weather(city: str = "Philadelphia") -> str:
    """Get current weather for a city. Use when the user asks
    about weather, temperature, or outdoor conditions."""
    async with httpx.AsyncClient() as client:
        resp = await client.get(
            f"https://wttr.in/{city}?format=%C+%t+%h+%w"
        )
        return f"Weather in {city}: {resp.text}"
```

### Reminder Skill (Easy)
```python
# skills/reminders.py
from datetime import datetime, timedelta
import asyncio

reminders = []

async def set_reminder(message: str, minutes: int = 30) -> str:
    """Set a reminder. Use when user says 'remind me' followed
    by what to remember and when."""
    trigger_time = datetime.now() + timedelta(minutes=minutes)
    reminders.append({
        "message": message,
        "trigger": trigger_time
    })
    return f"Reminder set: '{message}' in {minutes} minutes ({trigger_time.strftime('%I:%M %p')})"

async def list_reminders() -> str:
    """List all pending reminders. Use when user asks what
    reminders are set or what's coming up."""
    if not reminders:
        return "No reminders set."
    lines = [f"- {r['message']} at {r['trigger'].strftime('%I:%M %p')}"
             for r in reminders]
    return "Your reminders:\n" + "\n".join(lines)
```

### Daily Briefing Skill (Medium)
```python
# skills/briefing.py
from datetime import datetime

async def daily_briefing() -> str:
    """Generate a morning briefing. Use at 8 AM or when user
    asks for their daily briefing or morning update."""
    weather = await get_weather("Philadelphia")
    now = datetime.now()

    briefing = f"""Good morning! It's {now.strftime('%A, %B %d')}.

{weather}

Today's priorities:
- Check this section after connecting your calendar API
- Replace with real task integration

Have a productive day!"""
    return briefing
```

### GitHub Watcher Skill (Medium)
```python
# skills/github.py
import httpx

GITHUB_TOKEN = "your_github_token"  # Move to .env in production

async def check_github_notifications() -> str:
    """Check GitHub notifications. Use when user asks about
    GitHub, new issues, pull requests, or mentions."""
    async with httpx.AsyncClient() as client:
        resp = await client.get(
            "https://api.github.com/notifications",
            headers={
                "Authorization": f"Bearer {GITHUB_TOKEN}",
                "Accept": "application/vnd.github.v3+json"
            }
        )
        notifications = resp.json()
        if not notifications:
            return "No new GitHub notifications."
        lines = [f"- [{n['subject']['type']}] {n['subject']['title']}"
                 for n in notifications[:10]]
        return f"GitHub notifications ({len(notifications)}):\n" + "\n".join(lines)
```

### Expense Logger Skill (Medium)
```python
# skills/expenses.py
import json
from datetime import datetime
from pathlib import Path

EXPENSES_FILE = Path("data/expenses.json")

async def log_expense(amount: float, category: str,
                       description: str = "") -> str:
    """Log an expense. Use when user mentions spending money,
    buying something, or wants to track a cost."""
    expenses = []
    if EXPENSES_FILE.exists():
        expenses = json.loads(EXPENSES_FILE.read_text())

    expense = {
        "amount": amount,
        "category": category,
        "description": description,
        "date": datetime.now().isoformat()
    }
    expenses.append(expense)
    EXPENSES_FILE.parent.mkdir(exist_ok=True)
    EXPENSES_FILE.write_text(json.dumps(expenses, indent=2))

    total = sum(e["amount"] for e in expenses)
    return f"Logged: ${amount:.2f} ({category}). Total this month: ${total:.2f}"
```

---

## Security Checklist

- [ ] .env is listed in .gitignore
- [ ] No API keys hardcoded in Python files
- [ ] Bot tokens have minimum required permissions
- [ ] Disk encryption enabled (FileVault / BitLocker)
- [ ] Virtual environment used (not system Python)
- [ ] If exposed to internet: HTTPS configured
- [ ] If on VPS: SSH key auth only (no password login)
- [ ] Conversation logs don't contain sensitive data
- [ ] Regular backups of skills and configuration
- [ ] API keys rotated at least quarterly

---

## Running 24/7

### macOS Launch Agent
Create `~/Library/LaunchAgents/com.openclaw.agent.plist`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN"
  "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.openclaw.agent</string>
    <key>ProgramArguments</key>
    <array>
        <string>/path/to/openclaw/venv/bin/python</string>
        <string>/path/to/openclaw/main.py</string>
    </array>
    <key>RunAtLoad</key>
    <true/>
    <key>KeepAlive</key>
    <true/>
    <key>WorkingDirectory</key>
    <string>/path/to/openclaw</string>
</dict>
</plist>
```

### Docker (Any Platform)
```bash
cd openclaw
docker compose up -d
# Runs in background, auto-restarts
```

### Linux systemd Service
```ini
[Unit]
Description=OpenClaw AI Agent
After=network.target

[Service]
Type=simple
User=yourusername
WorkingDirectory=/path/to/openclaw
ExecStart=/path/to/openclaw/venv/bin/python main.py
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `ModuleNotFoundError` | Activate venv: `source venv/bin/activate` |
| Bot doesn't respond | Check .env token is correct. Restart `python main.py`. |
| "Permission denied" | Check file permissions. Don't run as root. |
| Telegram timeout | Check internet connection. BotFather tokens don't expire. |
| High memory usage | Reduce conversation history length in config. |
| Agent gives wrong answers | Improve skill docstrings. More specific = better routing. |
| API rate limits | Reduce polling frequency. Add caching to skills. |

---

## Resources

### Official
- OpenClaw GitHub: github.com/openclaw/openclaw
- OpenClaw docs: [docs link]
- Python docs: docs.python.org

### Community
- Discord: discord.gg/5Vev8Ur3HX (#ai-tools channel)
- Meetup: meetup.com/code-coffee-philly
- Instagram: @philly_codes
- Website: codephilly.com

### Hosting (for 24/7 agents)
- Oracle Cloud Free Tier: cloud.oracle.com (free forever, 1GB RAM)
- Hetzner: hetzner.com (3.29 EUR/month)
- DigitalOcean: digitalocean.com ($4/month)
- Raspberry Pi: raspberrypi.com ($35-75 one-time)

### Next Workshop
**Claude Cowork: Automate Non-Coding Work** -- Spreadsheets, presentations, and file management automated with AI. Check Meetup for date.

---

*"Philadelphia does more with less." -- Tony Siu, Founder*

*Code & Coffee Philadelphia | 3,500+ members | 204+ events | Your Space to Build & Brew*
