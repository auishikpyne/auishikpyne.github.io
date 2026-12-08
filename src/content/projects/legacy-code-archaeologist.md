---
title: Legacy Code Archaeologist
tagline: Turns undocumented legacy code into plain-English business rules and a safety net of tests.
summary: Streamlit tool that pulls code straight from GitHub, extracts the business logic behind it (not the syntax), audits it for OWASP and compliance risks, and generates pytest-ready tests for safe migration.
year: '2026'
status: Prototype
category: Applied AI
stack: [Python, Streamlit, DeepSeek V3, AsyncOpenAI, PyGithub, asyncio]
highlights:
  - { value: 'Why > how', label: 'extracts business rules, not syntax' }
  - { value: 'Parallel', label: 'logic extraction and test generation' }
  - { value: 'pytest', label: 'ready migration tests generated' }
cover: { hue: 32, pattern: bars, glyph: 'L' }
order: 4
---

## The problem

Teams modernizing COBOL, old Java or Python systems usually don't know *why* the code does what it does. Hard-coded rules, financial formulas and regulatory constraints are buried in syntax, and rewriting without understanding them breaks things.

## The approach

- **GitHub ingestion.** Smart default-branch detection and recursive tree traversal, so you can browse a repo and pick files.
- **Business-logic extraction.** Tuned prompts force the model to explain the rules and intent behind the code, not just paraphrase the syntax.
- **Security and compliance audit.** Flags OWASP vulnerabilities, PII leaks and GDPR / PCI-DSS risks.
- **Migration test generation.** Produces pytest unit tests that act as ground truth while refactoring.
- **Parallel dispatcher.** Logic extraction and test generation run concurrently with async LLM calls to keep the UI responsive.
