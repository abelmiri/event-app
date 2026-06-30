# Platform and Integration Rules

## Server state and Mock API

- Treat TanStack Query as the owner of asynchronous/server-like state. Zustand
  is for shared UI state, and Context is for authentication and theme.
- Pages and components call typed service objects; they must not read or mutate
  the Mock database directly.
- Mock services should preserve the future API contract, simulate latency, and
  persist through the versioned localStorage database.
- Any service mutation must update the Mock database first and invalidate the
  affected query keys in the UI.
- Preserve the database reset control so complete demo scenarios remain
  reproducible.

## Authentication

- Authentication uses phone number and OTP. Keep session restoration,
  `requestOtp`, `verifyOtp`, demo sign-in, sign-out, and role routing inside the
  Auth provider/service boundary.
- Do not persist access tokens in localStorage when a real backend replaces the
  Mock service. Prefer secure HTTP-only cookies.
- If authentication entry behavior changes, cover manual OTP, one-click admin
  demo login, and role redirects in Playwright.

## Neshan map

- This is a Vite project. Read map configuration from:
  - `VITE_NESHAN_MAP_KEY`
  - `VITE_NESHAN_MAP_TYPE`
- The real web key belongs only in ignored `.env.local`. `.env.example` contains
  placeholders, and no key value may be embedded in tracked source.
- Use the official `@neshan-maps-platform/react-openlayers` integration and keep
  OpenLayers-specific logic inside reusable map components.
- Lazy-load the map implementation so OpenLayers does not inflate the initial
  application bundle.
- Maps must provide Persian loading and missing-key fallbacks and clean up map
  listeners/interactions when unmounted.
- User maps select existing polygons. Drawing and modifying polygons are admin
  operations.
- Coordinates use `[longitude, latitude]` in domain data. Convert explicitly at
  the OpenLayers boundary to avoid silently reversing them.

## PWA and verification

- Preserve RTL Persian manifest metadata and service-worker generation.
- The baseline acceptance sequence is:

  ```sh
  bun run test:run
  bun run build
  bun run format:check
  bun run test:e2e
  ```

- Unit tests must cover membership uniqueness, threshold idempotency, private
  queue responses, and payment-based confirmation.
- E2E tests must retain both the fast admin-panel login scenario and the full
  user → operator → offer → payment flow.
