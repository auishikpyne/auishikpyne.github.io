---
title: The Medical Bill Crusher
tagline: Catches billing errors by reconciling medical bills against insurance EOBs.
summary: AI auditing pipeline that OCRs a medical bill and its Explanation of Benefits, detects discrepancies line by line, and drafts a regulation-aware appeal script the patient can use.
year: '2026'
status: Prototype
category: Applied AI
stack: [Python, Streamlit, DeepSeek V3, Tesseract OCR, pypdf]
highlights:
  - { value: 'Bill × EOB', label: 'line-level reconciliation' }
  - { value: 'Appeal', label: 'script generated for each discrepancy' }
cover: { hue: 350, pattern: waves, glyph: 'M' }
order: 6
---

## The problem

Medical bills are hard to read and often wrong: duplicate charges, services that were never rendered, or amounts that don't match what the insurer approved. Patients rarely have the time or expertise to check.

## The approach

- **Extraction.** Text is pulled from uploaded PDFs, with Tesseract OCR for scanned documents.
- **Reconciliation.** The LLM compares the provider's bill with the insurer's EOB and returns structured JSON of mismatched line items.
- **Action.** For each discrepancy it drafts a clear appeal script, so the patient knows exactly what to say when they call billing.
