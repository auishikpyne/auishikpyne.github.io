---
title: SecondBrain
tagline: A local-first personal agent that remembers everything and swaps LLMs with one config value.
summary: Self-hosted ReAct agent with 10 tools, semantic memory in ChromaDB, structured data in SQLite, n8n workflow automation, and a provider-agnostic LLM adapter (DeepSeek, Ollama, OpenAI, Anthropic).
year: '2026'
status: Prototype
category: Agents
stack: [Python, FastAPI, ChromaDB, SQLite, SQLAlchemy, n8n, Ollama, DeepSeek]
highlights:
  - { value: '10', label: 'tools in the agent registry' }
  - { value: '4', label: 'LLM providers, zero code changes to switch' }
  - { value: '100%', label: 'of data stays on your machine' }
cover: { hue: 280, pattern: nodes, glyph: 'S' }
featured: false
order: 3
---

## The problem

Notes, tasks and context are scattered across apps, and cloud assistants forget everything between sessions or send your life to someone else's server.

## The approach

SecondBrain runs as a local FastAPI server with a browser chat UI.

- **ReAct loop** (reason → act → observe, up to 5 tool steps per turn) over a registry of 10 tools for tasks, memory and automation.
- **Two kinds of memory.** ChromaDB holds *semantic* memory, so the agent can recall past conversations and facts by meaning rather than keywords. SQLite holds *structured* data such as tasks that needs CRUD.
- **Modular LLM adapter.** `LLM_PROVIDER` switches between DeepSeek, a local model through Ollama, OpenAI or Anthropic. Nothing downstream changes.
- **n8n integration.** The agent triggers workflows, and n8n can call back into it through webhooks, connecting it to calendars, email and anything else n8n can reach.
