#!/bin/sh
# Builds the one-page resume PDF from resume/resume.html with headless Chrome.
# Usage: npm run resume
set -e
cd "$(dirname "$0")/.."
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf-no-header \
  --print-to-pdf="public/assets/doc/Auishik_Pyne_resume.pdf" "file://$PWD/resume/resume.html" 2>/dev/null
echo "Wrote public/assets/doc/Auishik_Pyne_resume.pdf"
