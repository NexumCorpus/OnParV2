# OnPar

There’s enough basil for ten pizzas. Then somebody orders twelve plates of salmon.

## Tonight’s service

[Try the kitchen](https://nexumcorpus.github.io/OnParV2/) or [save an offline copy](https://github.com/NexumCorpus/OnParV2/releases/download/demo-3/onpar-demo.html). The restaurant is fictional. Nothing goes to a supplier.

Try moving pizza to the top of the dinner plan. How many people can you feed now?
[Read the test](tests/e2e/offline-demo.spec.ts#L305) or open **See the ingredient split** to check the math.

<details>
<summary>What changes when the truck arrives?</summary>

Change the pizza order to 40 and put the salmon first. Choose **Review produce order** and leave out the lettuce.

| Fresh Farms order | Cost | Pizzas after 12 salmon plates |
| --- | ---: | ---: |
| No delivery | $0.00 | 4 |
| Basil | $20.00 | 20 |
| Basil and tomatoes | $90.40 | 36 |
| Basil, tomatoes and lettuce | $126.40 | 36 |

Drafting or sending an order leaves the count at four. Receive the basil and tomatoes in Purchasing and check Kitchen again. You’re still a pound of mozzarella short of all forty pizzas.

The plan takes whole portions in the order you choose. It uses the regular recipes and leaves your stock alone. The salmon special has a separate daily limit. Reset or reload to start over.

</details>

## Product surface

| Surface | Purpose |
|---|---|
| Dashboard | Plan prep and check low stock |
| Inventory | Count deliveries and ingredients |
| Purchasing | Follow a purchase order from draft to receipt |
| Suppliers | Look up vendors |
| Recipes | Compare ingredients and plate costs |
| Waste | Record losses and check trends |
| Analytics | Review spending and usage |
| Insights | Consider a menu or supplier change |
| Kitchen | Check what the line can serve |
| Onboarding and settings | Set up a restaurant |

The repository also includes authentication, Stripe integration points,
Supabase-backed data access, Sentry instrumentation, responsive marketing pages,
and automated unit and end-to-end test surfaces.

## Test the offline demo

Run `node demo/publish.mjs --check` to compare the static page with the demo. Omit `--check` to rebuild `docs/index.html` locally. Both commands work offline.

After installing the repository dependencies, run these commands from its root.
The [standalone tests](tests/e2e/offline-demo.spec.ts) open a local file
with networking disabled across desktop, mobile and 320-pixel layouts.
They need no app server, Supabase account or environment file.

```sh
npx playwright install chromium
npx playwright test --config playwright.demo.config.ts
```

Set `ONPAR_BROWSER=chrome` to use a local Chrome installation instead.

## Local setup

The full application uses Node.js 20+, npm and a Supabase project for signed-in work.

```bash
git clone https://github.com/NexumCorpus/OnParV2.git
cd OnParV2
npm install
cp .env.example .env.local      # Windows cmd: copy .env.example .env.local
npm run dev
```

With the placeholder values from `.env.example`, the marketing, pricing, and
login pages render at [http://localhost:3000](http://localhost:3000), and app
routes redirect to login. Submitting the login form with those placeholders
shows a Supabase URL error ("Invalid supabaseUrl") until real Supabase values
are set. To sign in and use the app:

1. Create a Supabase project, open its SQL Editor, and run
   [`supabase/setup-database.sql`](./supabase/setup-database.sql) (migrations
   001–005 plus the demo-data function, in one file).
2. Put the project URL, anon key, and service-role key into `.env.local`.
3. Restart `npm run dev` and sign up. For instant signups, turn off
   Authentication → Providers → Email → "Confirm email".

The three Stripe values in `.env.example` are empty, which runs the app without
billing and leaves the rest of it working:

- With all three empty, the paid-plan buttons on `/pricing` are disabled and read
  "Coming Soon".
- If you set `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` but leave `STRIPE_SECRET_KEY`
  empty, a signed-in checkout reports "Billing is not configured".

Sentry and log level are optional.

## Verification

```bash
npm run type-check
npm run lint
npm test
npm run build
npx playwright install chromium   # once: downloads the browser the e2e tests use
npm run test:e2e
```

`npm run test:e2e` starts `npm run dev` itself, so it needs the same
`.env.local`. By itself it runs the signed-out specs (every app route redirects
to login, the forgot-password page is reachable, the login and signup forms
render and validate). The signed-in dashboard and inventory specs need a real
Supabase project and an account that has finished onboarding; without one they
are reported as skipped, not passed:

```bash
E2E_EMAIL=you@example.com E2E_PASSWORD=your-password npm run test:e2e
```

Five inventory specs that need seeded data are marked `fixme` and also show as
skipped. A run with credentials records no traces and writes no HTML report,
because both capture typed values; failure snapshots in `test-results/` can
still contain them, so do not share that folder.

CI (`.github/workflows/ci.yml`) runs lint, type-check, `npm test -- --coverage`
(70% thresholds), a build with placeholder values, and the e2e suite. The
signed-in specs run in CI only when the repository defines the
`SUPABASE_E2E_URL`, `SUPABASE_E2E_ANON_KEY`, `E2E_EMAIL`, and `E2E_PASSWORD`
secrets; otherwise they show as skipped in the log.

Check browser results separately from the type-check. Verify Supabase and Stripe in your own deployment before using either with customers.

## Stack

- Next.js 16 and React 19
- TypeScript and Tailwind CSS
- Supabase authentication and data services
- Stripe billing integration
- Vitest and Playwright
- Sentry and structured logging

## Current posture

The dinner plan runs in the standalone demo. The full app needs its own accounts and data. The sample figures come from a fictional shift. Savings in a real restaurant are unmeasured.

[More projects from Nexum Corpus](https://github.com/NexumCorpus)
