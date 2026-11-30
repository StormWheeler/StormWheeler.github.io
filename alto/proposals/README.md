# Proposals: not live

**Update 30 Nov 2026:** the owner said go. All items below are now built and staged (About wording, privacy v1.1, cookie v1.2, v12 language files, frame protection, Code.gs spam purge plus the SETUP note), pending Security's fresh review. Once they're published, this folder is history.

Work prepared for the "Review #2" round (About wording, privacy notice, frame protection, enquiry-form hardening). The owner has not yet said go for this round, so none of it is on the live or staging site.

- frame-protection.html: block to add at the top of the site head code (`alto/head-code.html`). Tested; pending owner go, then Security review.
- privacy-v1.1-draft.md: proposed privacy notice wording. Pending owner go, then Security review.
- The enquiry script hardening is already in `alto/enquiries/Code.gs` (commit 5583f59). That script is not deployed anywhere yet.

## Security verdicts (29 Nov 2026), to apply once the owner says go
- Frame protection: OK to publish. After publishing, check that the Webflow Designer/Editor still edits normally. The sandboxed-iframe gap is accepted as Low risk; revisit if the site ever gets logins or a header-capable proxy.
- Code.gs hardening: OK. Two Low notes for the setup (task 14):
  - also delete "Spam" rows after 30 days in purgeOldEnquiries;
  - add to SETUP.md that the owner checks the Spam status weekly, because a real enquiry with 3+ links is filed as Spam.
- Privacy v1.1: approved with fixes. It counts as a clarification, so no 30-day banner.
  - Section 3: replace "We do not receive or keep this information." with "We do not receive this information ourselves; Webflow and these networks may keep short-lived technical logs for security and to keep the site running."
  - EU/UK paragraph: add "…and on our legitimate interest in delivering and securing this website (Article 6(1)(f)) for the technical data described in section 3."
  - EU/UK paragraph: replace the transfers sentence with "Where your data is handled outside the EU or UK, we rely on the safeguards each provider offers, such as an adequacy decision or standard contractual clauses, and otherwise on your consent when you contact us."
  - Fill in the real effective date at publish.
- Cookie notice v1.2 (new): Cloudflare sets `_cfuvid` on every page load, so the draft's "no cookies" note is wrong. Add under Essential: "Our website host's network (Cloudflare) sets a small security cookie, _cfuvid, to tell visitors apart for rate limiting and protection against abuse. It holds no personal profile, is not used for tracking or advertising, and lasts only for your browsing session."
- Optional: self-host the three fonts in Webflow and drop the Google line from the privacy notice.
- Each item goes back to Security as a fresh request, and Security re-checks staging before anything publishes.
