
# Plan: Add Curriculum Resource Bank Product to Educators Page

## Product Concept & Positioning

### What This Product Is
A **Teacher's Curriculum Resource Bank** - a comprehensive, purchasable digital resource library aligned with Nigeria's newly updated curriculum. This helps teachers adapt quickly to curriculum changes with ready-to-use, vetted materials.

### Suggested Product Names (Pick Your Favorite)
1. **Curriculum Bridge** - "Bridge the gap between old and new curriculum"
2. **TeachReady Vault** - "Ready-made resources for ready teachers"
3. **The Educator's Toolkit** - Classic, clear positioning
4. **CurriculaSync** - Modern, tech-forward naming

### Suggested Tagline Options
- "Stop scrambling. Start teaching."
- "New curriculum. Same confidence."
- "Your shortcut to curriculum mastery."

---

## Proposed Copy & Messaging

### Product Card Content

**Title:** Curriculum Resource Bank  
**Subtitle:** Ready-Made Teaching Resources for Nigeria's Updated Curriculum

**Description:**
"Curriculum updates shouldn't mean starting from scratch. Access a curated bank of lesson plans, assessment templates, activity guides, and digital resources—all aligned with the latest national curriculum standards. Built by educators, for educators."

**Key Features:**
- Lesson plans mapped to new curriculum objectives
- Ready-to-use assessment templates and rubrics
- Digital-first teaching resources and multimedia guides
- Quarterly updates as curriculum evolves
- Subject-specific resource packs (STEM, Arts, Languages)

**Pricing Display Options:**
- One-time purchase with lifetime access
- Annual subscription for continuous updates
- Tiered pricing (Individual Teacher / School License / District License)

**CTA:** "Get Instant Access" or "Preview Resources"

---

## Integration Approach

### Option A: Add as Featured Product (Recommended)
Add a new dedicated section between the current "Education Programs" and "CTA" sections:

```
[Education Programs Section]
        ↓
[NEW: Featured Product - Curriculum Resource Bank]
        ↓
[CTA Section]
```

This section would include:
- Eye-catching product card with gold accent border
- Feature list with checkmarks
- Pricing tiers (if ready)
- Purchase/Learn More CTA button
- "Coming Soon" badge if not yet ready

### Option B: Add to Services Grid
Add as a 5th card in the existing "Education Programs" grid with a "Product" or "Resource" badge to differentiate it from consulting services.

### Option C: Create Dedicated Sub-Page
- Add brief product teaser on Educators page
- Link to full `/educators/resources` or `/curriculum-bank` page
- Full page includes product details, pricing, sample resources, testimonials

---

## Technical Implementation

### Phase 1: Add Product Section to Educators Page
1. Create a new "Featured Product" section component
2. Design product card with:
   - Product icon (BookMarked, FolderOpen, or Library icon)
   - Title and description
   - Feature bullet points
   - Pricing display (or "Coming Soon")
   - CTA button

### Phase 2: Purchase/Access Flow Options
Depending on your readiness:

**If product is ready:**
- Integrate Stripe for payment (Lovable has built-in Stripe support)
- Create user authentication for resource access
- Build resource library/download page

**If product is "Coming Soon":**
- Add waitlist signup form (collect email)
- Display "Notify Me" CTA instead of purchase button

### Phase 3: Optional Enhancements
- Sample/preview resources for non-purchasers
- Testimonials from pilot teachers
- Subject-specific filtering
- Progress tracking for users

---

## Recommended Approach

I recommend **Option A** (Featured Product Section) with these elements:

1. **Prominent placement** - Give it its own section with visual hierarchy
2. **Gold accent styling** - Match your brand's premium feel
3. **Clear value proposition** - Lead with the pain point (curriculum scramble)
4. **Social proof ready** - Space for testimonials when available
5. **Flexible CTA** - Can be "Purchase" or "Join Waitlist" based on readiness

---

## Questions to Clarify

Before implementation, it would help to know:

1. **Product Readiness**: Is this live and ready to sell, or should we show "Coming Soon"?
2. **Pricing Model**: One-time purchase, subscription, or tiered (Individual/School/District)?
3. **Resource Delivery**: Digital downloads, password-protected area, or both?
4. **Subject Focus**: All subjects, or starting with specific ones (e.g., STEM)?

---

## Summary

This plan adds a compelling, purchasable product to your Educators page that:
- Addresses a real pain point (curriculum updates)
- Leverages your expertise (Education Program Lead background)
- Creates a new revenue stream
- Positions you as the go-to resource for educators adapting to change

