# Roshan Kumar · Orbital portfolio

Extract into a fresh directory. Use Node 22.12+ or 24 and run `npm ci` followed by `npm run dev`. Open http://localhost:3000. The App Router lives in the root app folder. Keep old src/pages and pages folders out of this project.

Run `npm run typecheck`, `npm run build`, then `npm run preview`. The static export is in out/. Deploy this folder to static hosting or import the project into Vercel with the included Next.js config. No environment variables are required.

Edit profile details and case studies in lib/portfolio.ts. Chapter introductions are in components/journey.tsx. Keep the six planets and projects in the same order. Replace public/Roshan_Kumar_Resume.pdf when updating the résumé.

The interactive examples use fictional data in local React state. No transaction, filing or external API runs. Drag horizontally, click a planet, or use the keyboard-accessible chapter links. Pause stops ambient animation. System reduced motion disables autoplay and smooth scrolling.

The renderer uses Three.js camera projection and geometric satellite parts on a Canvas 2D surface. Planet lighting is precomputed. Run `node scripts/materials.cjs` from the root to regenerate the included textures. Fonts, images and the résumé are served locally.
The OZii example stores only the order of its three fictional tasks in local storage. Reset clears that entry.
