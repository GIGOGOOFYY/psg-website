# PSG MASTER SEO — Single Source of Truth
**Domain:** pakistansafetyglass.com.pk | **Stack:** React + Vite + react-router-dom v6
**Updated:** 2026-07-25 | **Baseline Score:** 31/100 (old WP site)

---

## RULE: Every new page must follow this checklist before merging

- [ ] `<Helmet>` title, description, canonical, og:title, og:description
- [ ] JSON-LD Product or Article schema (if applicable)
- [ ] All images have `alt` text, `width`, `height`
- [ ] Internal link to at least one product or solution page
- [ ] `sitemap.xml` updated with the new URL
- [ ] Content minimum: 300 words for solutions, 600 for products

---

## Business Identity (use exactly as written everywhere)

| Field | Value |
|-------|-------|
| Canonical Name | Pakistan Safety Glass |
| Legal Name | Pakistan Safety Glass Works (Pvt.) Ltd. |
| Short Name / Brand | PSG |
| Primary Phone | +92-21-35042275 |
| Email | info@pakistansafetyglass.com.pk |
| Address | Plot 58, Sector 28, Korangi Industrial Area, Karachi 75180, Sindh, Pakistan |
| Founded | 1969 |
| Domain | https://www.pakistansafetyglass.com.pk/ |

---

## Page Target Keywords

| Page | Primary Keyword | Secondary |
|------|----------------|-----------|
| `/` | tempered glass manufacturer Pakistan | safety glass Karachi, glass supplier Pakistan |
| `/automotive/saif-tough` | tempered safety glass Pakistan | saif tough, tempered glass Karachi |
| `/automotive/saif-lam` | laminated glass Pakistan | PVB glass, laminated safety glass Karachi |
| `/automotive/saif-curve` | bend tempered glass Pakistan | curved glass manufacturer |
| `/automotive/saif-cool` | double glazed glass Pakistan | insulating glass unit IGU Karachi |
| `/security` | bulletproof glass Pakistan | bullet resistant glass Karachi |
| `/solutions/facade` | glass facade Pakistan | curtain wall glazing Karachi |
| `/solutions/acm` | ACM cladding Pakistan | Alucobond Pakistan, aluminium composite panel |
| `/solutions/hardware` | glass hardware Pakistan | architectural hardware Karachi |
| `/solutions/skylight` | skylight glass Pakistan | overhead glazing |
| `/quality-care` | ISO certified glass manufacturer Pakistan | quality glass standards |
| `/technology` | glass tempering process Pakistan | how glass is tempered |
| `/careers` | glass manufacturing jobs Karachi | PSG careers |

---

## Title Tag Rules

- Max 60 characters
- Format: `[Keyword] | Pakistan Safety Glass` or `[Keyword] | PSG`
- Always include either "Pakistan" or "Karachi" for local SEO
- Never truncate with "..." — test at https://serpsimulator.com

## Meta Description Rules

- 140–160 characters
- Must include the primary keyword
- Must include a CTA ("Request a quote", "Get in touch", "Browse our range")
- Never duplicate across pages

---

## Schema Requirements Per Page Type

### Homepage + /quality-care
```json
Organization + LocalBusiness + ManufacturingBusiness
```
Already implemented in App.jsx GlobalSchema().

### Product Pages (/automotive/*)
```json
{
  "@type": "Product",
  "name": "...",
  "description": "...",
  "brand": { "@type": "Brand", "name": "Pakistan Safety Glass" },
  "manufacturer": { "@id": "https://www.pakistansafetyglass.com.pk/#business" },
  "material": "...",
  "offers": { "@type": "Offer", "priceCurrency": "PKR", "availability": "InStock" }
}
```
TODO: Add per-product schema in AutomotiveProductPage.jsx using Helmet.

### Solution Pages (/solutions/*)
```json
{
  "@type": "Service",
  "name": "...",
  "provider": { "@id": "https://www.pakistansafetyglass.com.pk/#business" },
  "areaServed": "Pakistan"
}
```

---

## Image Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Products | `[product-name]-[descriptor].jpg` | `saif-tough-tempered-glass.jpg` |
| Solutions | `[solution]-[descriptor].jpg` | `glass-facade-karachi.jpg` |
| Projects | `[project-name]-psg.jpg` | `luckyOne-mall-acm-cladding-psg.jpg` |
| Team | `[firstname-lastname]-psg.jpg` | `ahmed-khan-psg.jpg` |

All images: use descriptive `alt` text with keyword + location where natural.

---

## Internal Linking Rules

1. Every product page links to `/#contact` (Request a Quote CTA) ✅
2. Every solution page links to `/#contact` ✅
3. Homepage hero links to `/#products` ✅
4. Footer links to all major sections ✅
5. TODO: Add cross-links between related products (e.g. Saif Tough → Saif Lam)
6. TODO: Add "Used in these solutions" section on product pages linking to solution pages

---

## Technical SEO Status

| Item | Status |
|------|--------|
| React Router BrowserRouter (no hash URLs) | ✅ Done |
| `robots.txt` | ✅ Done |
| `sitemap.xml` | ✅ Done |
| `llms.txt` | ✅ Done |
| Open Graph tags (index.html) | ✅ Done |
| Twitter card tags | ✅ Done |
| JSON-LD Organization/LocalBusiness schema | ✅ Done |
| Per-page `<Helmet>` titles + descriptions | ✅ Done (all current pages) |
| Canonical URLs per page | ✅ Done |
| 404 page | ✅ Done |
| `serve -s` SPA fallback (Railway) | ✅ Done |
| Image alt text audit | ✅ Done (all `<img>` already had `alt`) |
| Product JSON-LD schema per product page | ✅ Done (AutomotiveProductPage.jsx) |
| Service JSON-LD per solution page | ✅ Done (SolutionPage.jsx) |
| Google Search Console setup | ⏳ TODO — needs manual verification by site owner |
| Google Analytics / GA4 | ⏳ TODO — needs GA4 property + measurement ID from site owner |
| Backlinks / off-page SEO | ⏳ TODO — see Milestone 5 below, manual outreach required |

---

## Milestone 2 — Content SEO (Next Phase)

Priority content to write (adds ~20 points to SEO score):

1. **Saif Tough page** — expand to 800+ words: specifications table, applications, certifications, citable technical paragraph (see audit report Section 6 for template)
2. **Saif Lam page** — PVB interlayer explainer, applications, standards
3. **ACM Cladding** — "first in Pakistan to install Alucobond" story, specifications
4. **Homepage H1** — currently generic; should target "Pakistan's Trusted Safety Glass Manufacturer Since 1969"
5. **8 educational articles** (see audit report Section 2) — target AI Overviews + long-tail keywords

---

## Milestone 3 — Local SEO

- Add `OpeningHoursSpecification` to schema (verify hours first)
- Verify Google Maps coordinates to 5 decimal precision
- Add Google Maps iframe to contact section
- GBP primary category: "Glass supplier" (NOT "Manufacturing company")

---

## Milestone 4 — AI Search (GEO)

Each product page needs one citable 100–150 word technical paragraph that:
- States what the product IS (not just what it does)
- Includes the manufacturing process
- Cites a measurable fact (4–5× stronger, blocks 99% UV, etc.)
- Avoids marketing language

Template from audit (Section 6) for Saif Tough — adapt for each product.

---

*Follow MASTER_SEO.md when Claude builds any new page. Say "Follow MASTER_SEO.md" in your prompt.*

## Milestone 5 — Backlinks & Off-Page SEO (requires manual action)

Backlinks can't be auto-generated — they require the business to be listed or mentioned by other real sites. Concrete next steps:

1. **Free Pakistani business directories** — submit PSG with consistent NAP (name/address/phone matching MASTER_SEO.md exactly): Yellow Pages Pakistan, Brandsynario business listings, Pakistan Yellow Pages, Hamariweb Business.
2. **Google Business Profile** — claim/verify as "Glass supplier" category (see Milestone 3), drives local-pack visibility and a trusted backlink-equivalent signal.
3. **Industry associations** — Pakistan Glass Manufacturers Association, Korangi Association of Trade & Industry (KATI) member directory — PSG is Korangi-based, likely eligible.
4. **Supplier/partner reciprocal links** — ask Saint-Gobain, Guardian Glass, and PVB suppliers (Eastman, Kuraray, DuPont) if PSG qualifies for their "certified processor" partner/dealer locator pages — these are high-authority backlinks.
5. **Press mentions** — any trade press coverage of projects (LuckyOne Mall, Packages Mall, Aga Khan University) can be pitched to construction/architecture trade publications with a link back.
6. **Guest content** — the 8 educational articles planned in Milestone 2 can be adapted as guest posts for Pakistani construction/architecture blogs, each linking back to the relevant product/solution page.

None of this can be done from inside the codebase — it's manual outreach/listings work for whoever manages PSG's marketing.
