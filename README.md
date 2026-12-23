# BIS Cafeteria Lights

A website where BIS students report cafeteria light problems. An AI scores each report from 1 to 5 and the most urgent goes to the top.

## The files
- `public/index.html`: the page for sending a report
- `public/reports.html`: the list, most urgent first
- `public/shared.js` and `public/style.css`: shared code, and the colours and layout
- `netlify/functions/reports.mjs`: runs on the server, saves reports and asks the AI (Google Gemini)
- `netlify.toml` and `package.json`: settings for Netlify

## The AI key
The key is NOT in these files. It is stored in Netlify as an environment variable called `GEMINI_KEY`.

## Clear all the reports
In `netlify/functions/reports.mjs`, change `cafeteria-reports-1` to `cafeteria-reports-2`.
