# UCS customer portal: plan

Status: draft, 2026-12-24. Nothing is built yet.
Source: hand-drawn sketch (photo of 2026-12-11), "Portál zákazníka".

## What it is

A login area for UCS customers and dealers at **`portal.unifiedcloudsensors.com`** (decided 2026-12-24, instead of buying `ucs-users.com`). The public site gets a **Login** link that leads there.

## Sections

| Section | Phase | What it does |
|---|---|---|
| Presentations | 1 | The product decks we already have: SensWEIGHT Bridge, SensSILO, SensBELT |
| Requests | 1 | Form with subject and text (e.g. software for industrial weighing, Pavone DAT1400, certificates). Sent to Nikola by email |
| Documents | 1 | NDA, contract and other files. Each company sees only its own |
| RMA | 1 | Link to the existing `rma.utilcell.com` |
| Price list | 1b | Load cells, accessories, indicators: END price, the customer's discount, their price, product documents |
| Staff admin | 1 | For UCS only: pick a company, upload or remove its documents, create accounts |
| Demo | 2 | Crossed out in the sketch, marked "Phase 2" |

## Price levels: Raynet decides

Decided 2026-12-24: Nikola, Marek and sales choose each customer's level (D1-D4) themselves and can change it at any time. The level must be in Raynet, and the portal only reads it. No general rule has to be agreed first, so INFRA-817 no longer blocks the portal.

The field exists in Raynet since 2026-12-24: "Cenová úroveň" on the client card, panel "Zákaznický portál", choice of D1 / D2 / D3 / D4. API name: `Cenova_uro_16e7c` (in `customFields` of a company). It is empty for all clients until someone fills it in. Raynet price lists: id 3 = END, 4 = D1, 5 = D2, 6 = D3, 7 = D4 (EUR).

- A changed level shows in the portal within minutes, with no work on our side.
- Empty level: no prices, only "Ask for a price list" (as in the mock).
- Raynet not reachable: "Prices are temporarily unavailable", never another level's prices.

## How it works

- **Frontend:** static pages on S3 + CloudFront, same look as unifiedcloudsensors.com. The files hold no customer data, prices or contracts.
- **Login:** a new Cognito user pool only for the portal. Accounts are created by us, no public sign-up. Kept separate from the `/admin/` pool and the RMA pool, so a customer account can never open either of them.
- **Backend:** API Gateway with the built-in JWT check + Lambda, the same pattern as `/admin/`.
- **Which company the user belongs to:** the Raynet company id, stored on the Cognito account, not editable by the user. The backend takes it only from the verified token, never from the request. If it is missing, access is refused.
- **Documents:** private S3 bucket, one folder per company id. Downloads use links that expire after a few minutes.
- **Staff admin:** Nikola, possibly Marek and sales (e.g. Vladimir). A separate staff group, checked by the backend on every call. MFA required. Each upload and delete is logged with who and when. The page shows the company name before upload, so a contract does not end up with the wrong customer.
- **Requests:** emailed through SES like the contact form, with the customer's address as reply-to.
- **Prices (1b):** the backend reads the customer's level from Raynet when the price list is opened (kept for a few minutes at most). The price lists themselves change rarely, so a scheduled job copies them to a private bucket. The browser never contacts Raynet, and the API returns END plus that customer's own level only, never the other levels.

Unlike `/admin/`, the portal has no IP allowlist because customers log in from anywhere. Add MFA support and rate limiting.

## Price rules to respect (1b)

- "Price on request" items show no number, only "Request a quote".
- ATEX surcharge is a flat 36 EUR with no dealer discount. EX products already include it, so it is never added twice.
- Prices are EUR only at first: CZK has END prices but no dealer levels.
- Many large orders are sold below D4. Show a "Request a quote for larger quantities" button instead of implying the list price is final.

## Steps

1. Page design: login, menu, four phase 1 sections. Clickable mock without real data, for Nikola to review.
2. Terraform: Cognito pool, API, Lambda, private bucket, certificate, CloudFront. Then DNS at Zoner.
3. Build login + Presentations + RMA link.
4. Build Requests, Documents and the staff admin page.
5. Security test: a user of company A must not be able to list or download anything of company B, and requests without a valid login must fail.
6. Pilot with 1-2 friendly customers.
7. Add the Login link to the public site, in EN, CS and PL. Update the privacy policy.
8. **1b:** price list, once the level field exists in Raynet and is filled in for the pilot customers.

## Open questions

- Final list of staff who may upload documents: Nikola yes, Marek and Vladimir to be confirmed. Do the same people create customer accounts?
- Should sales see all companies, or only their own customers?
- Who are the 1-2 pilot customers?
- RMA has its own login, so customers would sign in twice. Is that acceptable for phase 1?
- What does the circled word next to "Portál zákazníka" in the sketch say ("Gocentrum" / "Concentrum")?
- Legal check for storing contracts and customer accounts (GDPR, retention period).
