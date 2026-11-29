# Privacy notice: proposed v1.1 changes (draft, for Security review)

Live page: /privacy-policy (v1.0, effective 15 November 2026). Only the lines below change; everything else stays word for word.

## Why
The notice names Webflow, Google Workspace and Telegram. It does not yet name the networks a visitor's browser connects to just by opening the site (checked on 29 Nov 2026 with a headless browser on /, /contact, /altiora-labs, /about, /privacy-policy):
- Cloudflare: serves altioraai.com (`server: cloudflare`).
- Amazon CloudFront: Webflow's copy of jQuery (d3e54v103j8qbb.cloudfront.net).
- Fastly: Webflow file delivery (webflow-files-prod.global.ssl.fastly.net).
- Google: fonts (fonts.googleapis.com, fonts.gstatic.com) and the font loader (ajax.googleapis.com).

There is also no line for visitors covered by the EU or UK GDPR.

## Change 1: version line (replaces the current line)
> Version 1.1 · Effective [publish date] 2026

## Change 2: new paragraph at the end of section 3, after the Telegram line
> Website delivery and fonts: when you open this website, your browser connects to the networks that deliver it: Cloudflare, Amazon CloudFront and Fastly (used by Webflow), and Google, which supplies the website's fonts. They receive your IP address and basic browser details because they need them to send you the page. We do not receive or keep this information. These providers may process it outside the UAE, including in the United States.

## Change 3: new paragraph at the end of section 10, after the DIFC/ADGM line
> Visitors from the EU or UK: if the EU or UK General Data Protection Regulation applies to you, we rely on your consent (Article 6(1)(a)) to reply to your enquiry, and on steps you ask us to take before a contract (Article 6(1)(b)). Transfers to providers outside the EU or UK rely on an adequacy decision or on standard contractual clauses. You have the rights in section 6, and you can also complain to the data protection authority where you live or work.

## Not changed
- No new data is collected and no new use is made of it. The additions only name delivery networks the site already used, and add a line for EU/UK visitors. So this is treated as a clarification, not a "material change" needing a 30-day banner. Security to confirm.
- Cookie notice: unchanged. None of these networks sets cookies on the site (Cloudflare may set a strictly necessary security cookie only when it challenges a visitor; Security to confirm whether to mention it).

## Build plan (after wording is approved)
1. Update the English text on the Webflow page: version line plus two new paragraphs, styled like their neighbours.
2. Add the three strings to ar/ru/zh/hi/fr.json (faithful legal translation per translation-brief.md), upload as v12, and point the FILES map in head-code.html at v12.
3. Stage, check layout in all six languages, send to Security, publish on "OK to publish".
