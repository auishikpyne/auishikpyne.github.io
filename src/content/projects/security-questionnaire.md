---
title: Security Questionnaire Auto-Filler
tagline: Fills enterprise security questionnaires from your own compliance documents and keeps the spreadsheet's formatting intact.
summary: B2B RAG app that ingests SOC 2 reports, whitepapers and policies, then answers every row of an Excel security questionnaire with grounded responses, preserving the original workbook's formatting.
year: '2026'
status: Prototype
category: RAG
stack: [Python, Streamlit, ChromaDB, DeepSeek V3, text-embedding-3-small, openpyxl, pypdf]
highlights:
  - { value: 'Excel in', label: 'formatted Excel out — structure preserved' }
  - { value: 'Grounded', label: 'answers retrieved from your own docs' }
  - { value: 'Review', label: 'editable preview before export' }
cover: { hue: 160, pattern: rings, glyph: 'Q' }
order: 5
---

## The problem

Every enterprise sale comes with a security questionnaire, often hundreds of rows in Excel. Security teams answer the same questions over and over from the same SOC 2 reports and policies.

## The approach

- **Ingestion.** PDFs are parsed with pypdf, chunked with overlap, embedded and stored in a persistent ChromaDB collection.
- **Per-question retrieval.** Each questionnaire row runs a semantic search over the company's own documents, and the model answers only from that context.
- **Formatting-safe Excel.** openpyxl reads the questions and writes answers back into the original workbook without breaking its formatting.
- **Human review.** Answers appear in an editable data grid before the final XLSX is downloaded.
- **Embedding fallback.** OpenAI `text-embedding-3-small` when available, local sentence-transformers otherwise.
