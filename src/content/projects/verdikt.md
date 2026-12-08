---
title: Verdikt
tagline: An AI copilot for immigration law firms that may only cite the law it actually retrieved.
summary: End-to-end platform that automates USCIS petition paperwork — guided client intake, OCR extraction with human-in-the-loop verification, statute-grounded RAG, and direct injection into official government PDF forms.
year: '2026'
status: In progress
category: Agents
stack: [Next.js 16, React 19, TypeScript, Supabase, Vercel AI SDK, FastAPI, LangGraph, ChromaDB, sentence-transformers, Tesseract OCR, PyMuPDF]
highlights:
  - { value: '3', label: 'USCIS forms automated (I-130, I-485, I-864)' }
  - { value: '[REF-n]', label: 'every legal claim maps to a retrieved citation' }
  - { value: 'HITL', label: 'attorney verifies every extracted field' }
cover: { hue: 220, pattern: grid, glyph: 'V' }
featured: true
order: 1
# TODO(Auishik): add heroImage, video and gallery once previews are ready
workflow:
  - { actor: Client, title: 'AI intake interview', text: 'A guided portal gathers biometrics, entry history and family details.' }
  - { actor: AI, title: 'Document scrutiny & OCR', text: 'Passports, I-94s and certificates are parsed; key fields extracted and validity-checked.' }
  - { actor: Human, title: 'Split-pane verification', text: 'The attorney compares each AI-extracted field against the raw scan and approves or edits it.' }
  - { actor: AI, title: 'Statutory RAG analysis', text: 'ChromaDB retrieves INA and 8 CFR provisions; every claim must cite a retrieved authority.' }
  - { actor: Human, title: 'Attorney strategy review', text: 'Risks and recommended strategy are reviewed and signed off by the attorney.' }
  - { actor: System, title: 'AcroForm generation', text: 'Validated facts are injected into official USCIS PDF form fields (I-130, I-485, I-864).' }
---

## The problem

Family-based immigration petitions (I-130 spousal petitions, I-485 adjustment of status, I-864 affidavits of support) take hours of paralegal data entry from passports, I-94s and marriage certificates. Errors cause delays or denials. Generic LLMs make it worse: they confidently cite statutes that don't exist.

## The approach

Verdikt is built around **strict attorney oversight**, with AI doing the tedious work in between:

1. **AI intake interview.** A guided client portal gathers biometrics, entry history and family details.
2. **Document scrutiny and OCR.** Uploaded documents are parsed and key fields extracted, with validity checks.
3. **Split-pane verification console.** The attorney sees the raw scanned document on the left and the AI-extracted fields on the right, and approves or edits each one.
4. **Statutory RAG engine.** ChromaDB retrieves matching provisions of the Immigration and Nationality Act and 8 CFR (e.g. INA §§ 245, 204, 212, 213A). The model may only cite retrieved authorities: every assertion maps to a numbered anchor, and anything outside the corpus is flagged explicitly.
5. **AcroForm generation.** Validated case facts are injected straight into the official government PDF form fields with PyMuPDF.

> **Work in progress.** Verdikt is under active development — a full workflow walkthrough and product previews are coming soon.

## Architecture

- **Frontend:** Next.js 16 + React 19 (TypeScript), Supabase for data and auth. Client intake portal, attorney command center, verification console.
- **Agents and backend:** LangGraph agent workflows on async FastAPI (Python 3.12). Tesseract OCR and parsing, and the PyMuPDF form-injection engine. Every agent action is audit-logged.
- **Legal brain:** ChromaDB over the INA and CFR corpus with MiniLM-L6 embeddings; retrieval is kept strictly separate from generation.
- **Infra:** Oracle Cloud ARM instance (Ubuntu 24.04), systemd-managed services, Nginx reverse proxy, Cloudflare Zero-Trust tunnel for HTTPS.
