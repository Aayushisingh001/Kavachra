# Kavachra — Privacy desk

Local-first plain-text redaction prototype. Detects email, PAN and possible Indian phone/Aadhaar patterns. No backend or external API. Not a guarantee of anonymisation; names, addresses, other identifiers and nonstandard formats can be missed. No PDF, DOCX or OCR support yet. Never share output without manual review.

Run `python -m http.server 8000 --bind 127.0.0.1` and open http://localhost:8000. Engine tests: `npm test` (Node 22). Browser tests: install Playwright, install Chromium, start server and run `python tests/browser.py`. CI includes dependency auditing. Static hosting via GitHub Pages is possible.
