---
title: Interactive PDF Chat
tagline: Source-aware document Q&A on an open-weight model.
summary: RAG pipeline on Mistral-7B with tuned chunking and FAISS semantic search, designed to cut hallucinations by keeping answers anchored to retrieved passages. Deployed as a Gradio app on Hugging Face Spaces.
year: '2025'
status: Shipped
category: RAG
stack: [Python, Mistral-7B, FAISS, LangChain, Gradio, Docker, Hugging Face Spaces]
highlights:
  - { value: '7B', label: 'open-weight model, self-hostable' }
  - { value: 'Source-aware', label: 'answers tied to retrieved chunks' }
cover: { hue: 200, pattern: waves, glyph: 'D' }
order: 8
---

## The problem

Asking an LLM about a long PDF either overflows the context window or produces confident answers that aren't in the document.

## The approach

- **Chunking strategy** tuned for document structure, with overlap so answers don't fall between chunks.
- **FAISS semantic search** retrieves the most relevant passages for each question.
- **Source-aware prompting** keeps the model anchored to retrieved text and surfaces where each answer came from.
- **Deployment.** Containerized and served as a Gradio app on Hugging Face Spaces.
