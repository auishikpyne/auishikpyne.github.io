---
title: Tidy Matter
tagline: AI prepares the case. Code makes the exact decisions. The lawyer approves every step.
summary: A case platform for small immigration law firms, starting with family-based petitions. AI runs the client interview and checks documents; eligibility, cross-checks and form filling are done in code; every fact keeps its source and every legal quote is verified against the official text.
year: '2026'
status: In progress
category: Agents
stack: [Next.js 16, React 19, TypeScript, FastAPI, Python, Supabase Postgres, pgvector, sentence-transformers, PyMuPDF, Tesseract OCR]
highlights:
  - { value: 'I-130 + I-130A', label: 'USCIS forms filled from checked facts, each answer showing its source' }
  - { value: 'Rules in code', label: 'eligibility and cross-checks give the same answer for the same facts' }
  - { value: 'Lawyer-approved', label: 'facts, strategy, documents, every form answer and the final package' }
cover: { hue: 220, pattern: grid, glyph: 'T' }
links: { repo: 'https://github.com/auishikpyne/tidy_matter' }
featured: true
order: 1
video: /videos/verdikt.mp4
videoPoster: /videos/verdikt-poster.jpg
videoNote: Recorded in early December 2026, when Tidy Matter was still called Verdikt.
workflow:
  - { actor: Client, title: 'AI interview', text: 'The client answers plain-language questions. Each answer becomes a structured fact that keeps its source.' }
  - { actor: Human, title: 'Lawyer checks the facts', text: 'Nothing the AI produces is trusted until the lawyer marks it correct or wrong.' }
  - { actor: System, title: 'Strategy from rules in code', text: 'Eligibility rules run in code and quote the exact law, copied from official publishers and fingerprinted.' }
  - { actor: AI, title: 'Documents checked on upload', text: 'Each file is checked within seconds, so a cut-off or wrong document is replaced right away.' }
  - { actor: System, title: 'Cross-match and forms', text: 'Code compares the same detail across every document, then fills the I-130 and I-130A from checked facts.' }
  - { actor: Human, title: 'Final review and approval', text: 'A checklist in code, then the lawyer approves the exact package. Any later change cancels the approval.' }
---

## The problem

Family-based immigration cases cost small law firms hours of retyping: client answers copied into government forms, documents chased by email, and mistakes found late, when they cause delays. General-purpose AI makes the risk worse, because it can state facts or quote law that isn't there.

## The approach

Tidy Matter splits the work by what each part is good at:

1. **AI does the preparation.** A plain-language interview turns client answers into structured facts, and uploaded documents are checked within seconds.
2. **Code makes every decision that must be exact.** Eligibility, the document list, cross-checks between documents and form filling are rules in code: the same facts always give the same answer.
3. **The lawyer approves each step.** Facts, strategy, documents, every form answer and the final package. Tidy Matter never files anything itself.

## What makes it different

- **Every fact has a source:** the interview, a document or the client's form, with who checked it and when.
- **Every legal quote is verified.** Law is copied from official publishers and fingerprinted. A quote that doesn't match is not shown, and a question with no source gets "no source found" rather than a guess.
- **Measured, not assumed.** Each AI agent has its own evaluation set, run before every change.

## Architecture

- **Web app:** Next.js 16 and React 19 (TypeScript): a firm console for lawyers and a simple portal for clients.
- **Backend:** FastAPI (Python) with one agent per job (interview, document check, research) and a workflow controller that works out each case's step from its state.
- **Data:** Supabase Postgres with row-level security per firm, file storage and an audit trail of who did what.
- **Legal library:** U.S. Code Title 8 and 8 CFR, searched by citation, by words and by meaning (pgvector with local MiniLM embeddings).
- **Forms:** official USCIS PDFs filled with PyMuPDF.

> **Early preview.** The demo runs on sample data, and Tidy Matter is not legal advice. It currently covers spouses of green card holders processing abroad (F2A).

## What's next

More family case types, the USCIS Policy Manual and the State Department's manual in the research library, test sets reviewed by practising attorneys, a feedback loop that learns from lawyer corrections, and pilots with real firms.
