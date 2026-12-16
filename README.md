# SIKHARULIDZE
Women's fashion e-commerce storefront for sikharulidze-style.com.

Initial prototype: black & white editorial design, GE/EN/RU language switcher, product grid and shopping bag. Payment gateway and production product management will be connected in the next phase.

## Product photo management
- Seven product slots, each with up to ten gallery photos; the first image is the cover.
- Open /admin.html and use a repository-scoped GitHub fine-grained personal access token with Contents read/write. The token is held only in page memory and sent to api.github.com; never commit or share the token.
- The admin commits compressed photos and catalog metadata atomically to main. Vercel deploys the new version. Removed photos disappear from the catalog; old images can remain in Git history.
- Product 7 has a placeholder title and no price until configured. Checkout remains a prototype.
