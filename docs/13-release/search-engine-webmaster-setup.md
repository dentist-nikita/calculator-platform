# Search Engine Webmaster Setup Runbook

**Status (6 December 2026):** Google Search Console ownership and sitemap submission succeeded; owner reports the homepage is indexed. Bing Webmaster Tools DNS ownership and sitemap submission succeeded; URL Inspection reported discovered/not crawled, the Live URL test reported indexable, and an indexing request was submitted (owner-reported). Neither search engine guarantees indexing of every URL.


## Category directory indexability audit (6 December 2026)

Google URL Inspection reported `/financial-calculator.html` as excluded by a `noindex` robots meta tag, despite a successful fetch. Source review found page-level `noindex` overrides on the Financial, Fitness & Health, and Other category directories; Math already inherited the root robots setting. Those three overrides have been removed so all four category directories inherit the root's environment-controlled metadata. A production-configured local build emitted `index, follow` for all four routes. On 6 December 2026, image `calculator-platform:category-indexable-20261206` was built on EC2 and Nginx was switched to the loopback canary on port 3002 after `nginx -t` passed. HTTPS requests through the local Nginx origin returned `index, follow` for all four routes. A direct EC2 `curl` to the public hostname received a Cloudflare managed 403 challenge; this does not establish what Googlebot sees. Re-run Google URL Inspection live tests on all four category routes to confirm edge behavior. Nginx rollback backup: `/etc/nginx/sites-available/calculatorverse.pre-category-indexing-20261206`; the prior canary on port 3001 and old container remain running. The first EC2 build attempt hit `ENOSPC`; pruning 1.096 GB of rebuildable Docker builder cache (without deleting images or containers) allowed the build to complete. The root volume is 6.7 GB with 1.7 GB free after rollout, so check `df -h /` before future builds.

The separate `[calculator]` fallback route still explicitly sets `noindex` for catalog entries described as awaiting formula/input/example review. That is outside this category-directory fix; audit it separately before changing its index policy.
**Production property:** `https://www.calculatorverse.net` (canonical host: `www`)

## Before starting

- Use the owner-controlled Google and Microsoft accounts that should retain long-term site access. Record who owns each account in the team's secure account inventory; do not put passwords, recovery codes, or verification secrets in this repository.
- Ensure the person making DNS changes can edit the authoritative DNS zone for `calculatorverse.net`. The production DNS path has used Cloudflare; verify that Cloudflare is still authoritative and that the intended account/zone is correct before adding a record.
- Confirm `https://www.calculatorverse.net/robots.txt` allows crawling and identifies the sitemap, and that `https://www.calculatorverse.net/sitemap.xml` loads. These were checked on 6 December 2026; repeat after major deployment or domain changes.
- Use the Domain property `calculatorverse.net` where possible. It covers apex and subdomains, including `www`; its verification requires DNS. Google also offers URL-prefix properties, but those cover only the exact prefix entered.

## Google Search Console: verify and submit

1. Open [Google Search Console](https://search.google.com/search-console/welcome) and sign in to the intended owner account. The operator enters credentials, MFA codes, and recovery prompts manually; do not automate authentication.
2. In **Select property type**, choose **Domain** and enter `calculatorverse.net` without a protocol or path.
3. Google displays a DNS TXT value. Copy it exactly. Do not place the token in source control, chat, screenshots, or this runbook.
4. In the authoritative DNS provider, add the TXT record at the zone apex as instructed. Preserve existing records. DNS verification values are public DNS data; verify the account, zone, name, type, and value before saving.
5. Return to Search Console and click **Verify**. DNS propagation may take time. If verification fails, check record name/value and DNS visibility, wait for propagation, then retry; do not create repeated duplicate records.
6. After the property is verified, open **Sitemaps**, enter `sitemap.xml` (or the full URL `https://www.calculatorverse.net/sitemap.xml` if requested), and submit it.
7. Open **URL inspection** for the canonical homepage and a small representative set of calculator URLs. Check Google's reported fetch, indexing eligibility, and selected canonical. If a page is eligible and needs faster discovery, use **Request indexing**. This is a crawl request, not a promise of indexing.
8. Revisit **Sitemaps**, **Page indexing**, and URL inspection after Google processes the property. Record submission date, status, discovered URL count, and material errors in the progress log without recording DNS verification secrets.

Official guidance: [Add a property](https://support.google.com/webmasters/answer/34592?hl=en), [submit a sitemap and request recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl), [URL Inspection](https://support.google.com/webmasters/answer/12482179?hl=en).

## Bing Webmaster Tools: verify and submit

1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters/about) and sign in to the intended owner Microsoft account. Enter credentials and MFA manually.
2. If the verified Google Search Console property is available under the correct Google account, use **Import from Google Search Console** and authorize only the intended property. Otherwise choose **Add a site** and enter `https://www.calculatorverse.net/`.
3. Complete the offered ownership verification. DNS CNAME/TXT is preferred for durable verification; XML file or meta-tag methods are alternatives if appropriate. Treat verification values as account/site access material and do not commit them.
4. Open **Sitemaps** and submit `https://www.calculatorverse.net/sitemap.xml`. If importing from Google did not import the sitemap, submit it explicitly.
5. Use Bing URL Inspection on the homepage and representative calculator URLs. Review crawl, indexing, and canonical diagnostics. Address genuine errors, then request indexing where the UI offers it.
6. Record verification method (not its secret token), submission date, status, discovered URL count, and material issues in the progress log.

Official guidance: [Add and verify a site](https://www2.bing.com/webmasters/help/add-and-verify-site-12184f8b), [Bing Webmaster getting-started checklist](https://www4.bing.com/webmasters/help/getting-started-checklist-66a806de).

## Follow-up and interpretation

- Search for `site:calculatorverse.net` as a quick spot check, but use each webmaster dashboard as the diagnostic source. Results may lag and the query is incomplete.
- Check both consoles weekly during initial discovery, then monthly or after substantial releases. Review crawl errors, sitemap processing, canonical mismatches, security/manual-action notices, and performance data.
- Fix technical errors in the site and redeploy through the normal production process. Do not make all pages indexable if a route is private, duplicate, incomplete, or intentionally excluded.
- Keep the apex-to-`www` canonical behavior and sitemap host consistent. Re-submit after material URL changes; update redirects/canonicals and sitemap together.
- Do not interpret a submitted sitemap, successful verification, or URL inspection request as guaranteed indexing, ranking, or traffic.

## Future UI automation notes

Automate only repeatable, low-risk navigation after an authenticated owner session is already available:

- Navigate by visible labels/roles such as **Add property**, **Domain**, **Sitemaps**, and **URL inspection**, rather than brittle coordinates or generated CSS classes.
- Before submitting any property or sitemap, assert the selected account/property and exact domain/URL in the visible page state. Capture a non-secret result (status text and timestamp) after submission.
- Keep Google sign-in, password entry, MFA, recovery steps, CAPTCHA, consent to new permissions, and final account authorization as owner-controlled manual steps.
- Pause for manual review before adding or editing DNS records. DNS verification creates ownership proof and can grant access to search performance data; never infer the TXT/CNAME value or select a zone automatically without a visible match and owner approval.
- Never store credentials, session cookies, MFA codes, DNS verification tokens, or browser profile data in scripts, screenshots, logs, or this repository.
- Treat UI automation as assisted operations, not a background bot: run it on request, stop on unexpected accounts/domains/warnings, and verify the resulting console status before reporting completion.

## Run record template

| Date | Console | Property | Ownership status/method | Sitemap status | Issues / follow-up |
|---|---|---|---|---|---|
| 6 December 2026 | Google Search Console | `calculatorverse.net` | DNS TXT; verified (owner-reported) | Sitemap successful; homepage indexed (owner-reported) | Category directory fix deployed; Google live reinspection pending |
| 6 December 2026 | Bing Webmaster Tools | `https://www.calculatorverse.net/` | DNS CNAME; verified (owner-reported) | Sitemap successful (owner-reported) | Live URL indexable; indexing requested; crawl/index pending (owner-reported) |
