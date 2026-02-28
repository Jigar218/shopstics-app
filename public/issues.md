1. **Incorrect API response check** – `src/feature/order/fetchOrder.js`  
   - Uses `if (!response)`; `fetch()` does not return `null` on HTTP errors.  
   - **Fix:** Use `if (!response.ok)` and optionally handle status codes.

2. **Exported but undefined reducer** – `src/feature/order/fetchOrder.js`  
   - Exports `setSearchText` from `ProductSlice.actions`, but the slice has no `setSearchText` reducer.  
   - **Fix:** Either add a `setSearchText` reducer or remove the export.

3. **Wrong selector name and signature** – `src/pages/order/FetchProduct.jsx`  
   - Imports `selectProductByCategory` (does not exist).  
   - GlobalSelector exports `selectProductsByCategory(categoryName)` (different name and signature).  
   - **Fix:** Use `selectFilteredProducts` (or the correct selector) with the right arguments, or add/use a selector that matches the intended filter (category + price + rating + search).

4. **Possible crash when reviews missing** – `src/component/categories/SingleProduct.jsx`  
   - Uses `Data.reviews.length` (line ~159) without optional chaining; if API omits `reviews`, it will throw.  
   - **Fix:** Use `Data?.reviews?.length ?? 0` (or similar) everywhere reviews are used.

5. **Possible crash when images missing** – `src/component/categories/SimilarProducts.jsx`  
   - Uses `product.images[0]` without checking; if `images` is empty or undefined, it will throw.  
   - **Fix:** Use `product.images?.[0] ?? product.thumbnail` (or similar).

6. **Duplicate CSS import** – `src/App.jsx`  
   - `react-toastify/dist/ReactToastify.css` is imported twice.  
   - **Fix:** Remove one import.

7. **HTML / React attribute misuse** – `src/component/cart/PayDetails.jsx`  
   - Uses `for="card"` instead of `htmlFor="card"`.  
   - Uses `maxlength` instead of `maxLength`.  
   - **Fix:** Use `htmlFor` and `maxLength` for valid JSX.

8. **Form not wrapped / non-functional submit** – Footer & Services  
   - Footer “Subscribe” and Services “Subscribe” inputs are not in a `<form>`; button has `type="submit"` but no `onSubmit`.  
   - **Fix:** Wrap in `<form>`, add `onSubmit` handler (e.g. preventDefault + state/API), or use `type="button"` with `onClick`.

9. **Invalid Tailwind class names**  
   - Footer: `bg-linear-to-r` (invalid).  
   - Services: `bg-linear-to-br` (invalid).  
   - **Fix:** Use `bg-gradient-to-r` and `bg-gradient-to-br` (Tailwind v3). In Tailwind v4, confirm correct gradient syntax and replace accordingly.

10. **Broken preline script in production** – `index.html`  
    - Script: `./node_modules/preline/dist/preline.js`; in production build, `node_modules` is typically not deployed.  
    - **Fix:** Import Preline in JS (e.g. in `main.jsx`) or use a build step that copies/bundles it; avoid referencing `node_modules` from HTML.

11. **Page title mismatch** – `index.html`  
    - Title is “Dashboard” while the app is an e-commerce store.  
    - **Fix:** Set a proper title (e.g. “HappyCart” or store name).

12. **Currency inconsistency**  
    - Cart/checkout/order confirmation use **$** (e.g. `$subtotal`).  
    - Product listings (AllProducts, CategoryProducts, FeaturesProduct, FetchProduct) use **₹**.  
    - **Fix:** Decide one currency (or locale) and use it consistently; consider a small i18n/format helper.

13. **Typo** – `src/component/categories/CategoryProducts.jsx`  
    - “Free Deilvery” → “Free Delivery”.

14. **Unused / dead code**  
    - `FetchProduct.jsx` and `ProductDataById.jsx` are not used in `App.jsx` routes; they are effectively dead.  
    - `redux-persist` is in `package.json` but never configured (no persistStore/persistReducer).  
    - **Fix:** Either wire these pages into the router and use them, or remove them; remove or implement redux-persist.

15. **Placeholder / non-functional UI**  
    - Footer: “Important Links” and “Social Links” all use `href="#"`.  
    - Navbar search input is not controlled or connected to Redux/state (search does nothing).  
    - Login buttons do nothing.  
    - **Fix:** Either implement navigation, search, and auth flows or clearly mark as “Coming soon” and disable.

16. **Footer content**  
    - Lorem ipsum text and generic “HappyCart ©2026” with no real branding or links.  
    - **Fix:** Replace with real copy and links (or remove if purely demo).

17. **ViewOrders page is a stub** – `src/component/orders/ViewOrders.jsx`  
    - Only renders “All orders” with no data or layout.  
    - **Fix:** Implement order history (e.g. from Redux or API) or redirect to a “Coming soon” view.

18. **Order confirmation hardcoded values** – `src/component/orders/OrderConfirm.jsx`  
    - Order number “#ORD-78945” and date “June 15, 2025” are hardcoded.  
    - **Fix:** Use real order ID and `new Date()` (or server timestamp).

19. **FilterPage vs FilterProduct data shape**  
    - `FilterPage.jsx` uses `categories.map((item) => ... key={item})` and `selectedCategory.includes(item)`; categories from `selectUniqueCategory` are objects `{ name, thumbnail }`, so `item` is an object and key/includes are wrong.  
    - **Fix:** Use `item.name` for key and for `selectedCategory` (array of category names).

20. **Categories loading skeleton key** – `src/component/homePage/Categories.jsx`  
    - `Array.from({ length: 8 }).map((i, index) => ... key={i})` uses first argument `i` (undefined) as key.  
    - **Fix:** Use `key={index}` or a stable id.

21. **Services component**  
    - `alt={item.name}` but offer objects have `title`, not `name`; results in undefined alt.  
    - **Fix:** Use `alt={item.title}` or a safe fallback.

22. **Missing `alt` on images**  
    - Several `<img>` use `alt=""` or `alt="ads"` where descriptive text would help a11y.  
    - **Fix:** Add short, descriptive alt text where possible.

23. **Redux DevTools**  
    - `@redux-devtools/extension` is present; fine for dev, ensure it’s not required in production build (usually tree-shaken or gated by env).

24. **Duplicate / redundant React import**  
    - Some files use `import React from "react"` although React 17+ and JSX transform don’t require it.  
    - **Fix:** Remove unused React imports for consistency.

25. **Package name**  
    - `package.json` name is “react-learn”; consider a name that reflects the app (e.g. “happycart” or “redux-ecom”).

26. **README**  
    - Default Vite/React template README; no project-specific setup, env vars, or run instructions.  
    - **Fix:** Add short description, how to run, and any env (e.g. API URL) if needed.
