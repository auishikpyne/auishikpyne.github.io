---
title: Profit Protection Agent
tagline: A voice-first AI analyst that finds where an online store is leaking money.
summary: Conversational data agent for Shopify store owners. A rules-plus-LLM watchdog flags dead stock, ad waste and over-discounting, and a context-aware analyst answers questions by voice or text with auto-generated charts.
year: '2026'
status: Prototype
category: Agents
stack: [Python, Streamlit, LangChain, DeepSeek V3, Pandas, Plotly, SpeechRecognition]
highlights:
  - { value: '3', label: 'profit-leak detectors (dead stock, ad waste, discounting)' }
  - { value: 'Voice', label: 'ask questions out loud' }
  - { value: 'Sandboxed', label: 'generated code cannot touch the OS' }
cover: { hue: 120, pattern: bars, glyph: 'P' }
order: 7
---

## The problem

Small store owners have data but no analyst. They need to know *what's wrong and what to do*, not how to write a pivot table.

## The approach

- **Schema mapper.** Normalizes messy Shopify exports into a canonical schema: date, product, units, revenue, inventory, ad spend.
- **Watchdog ("the CFO").** Detects dead stock (high inventory, zero sales), ad waste (high spend, low ROAS) and profit leaks (negative margin or discounts over 30%). Each alert has an *Explain & Fix* action.
- **Analyst ("the assistant").** Answers questions by text or voice, with the active watchdog alerts injected into its context, and generates Plotly charts automatically.
- **Safety.** Generated analysis code is explicitly blocked from importing `os`, `sys` or `subprocess`.
