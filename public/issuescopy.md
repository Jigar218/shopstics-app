6. **Redux DevTools**
   - `@redux-devtools/extension` is present; fine for dev, ensure it’s not required in production build (usually tree-shaken or gated by env).

7. **Invalid Tailwind class names**
   - Footer: `bg-linear-to-r` (invalid).
   - Services: `bg-linear-to-br` (invalid).
   - **Fix:** Use `bg-gradient-to-r` and `bg-gradient-to-br` (Tailwind v3). In Tailwind v4, confirm correct gradient syntax and replace accordingly.
