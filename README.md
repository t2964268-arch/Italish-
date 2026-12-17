# ITALISH storefront starter

A responsive static storefront with category filters, search, price sorting, and WhatsApp order handoff to +91 9461588804.

## Important before publishing
- Product names are based on product listings visible in the reference store's category pages when prepared. Every item on this storefront is set to a flat ₹800 as requested. Verify availability and exact product variants before taking orders.
- Exactly 10 products are displayed, using only the 10 original bag photos supplied by you in `repository root`. No other products are included. All 10 products are priced at ₹800.
- This is a WhatsApp click-to-chat checkout. It opens a prefilled order message; it does not automatically send messages, collect customer addresses on the site, process payments, or confirm orders.
- This is an independent storefront starter and is not affiliated with italish.in.

## Publish free with GitHub Pages
1. Create/sign in to GitHub and create a public repository named `italish-store`.
2. Upload `index.html`, `style.css`, `script.js`, `products.json`, and all 10 product image files to the repository root.
3. Open repository Settings → Pages.
4. Under Build and deployment, choose `Deploy from a branch`, select `main` and `/ (root)`, then Save.
5. GitHub will show the public website URL after deployment.

To change the WhatsApp number, edit `WHATSAPP_NUMBER` in `script.js` (country code + number, digits only).
To change products, edit the `products` array in `script.js`. `products.json` is a reference copy of the initial catalog.


Product photos: selected original product images are loaded from the Italish catalogue CDN. All listed products remain priced at ₹800.
