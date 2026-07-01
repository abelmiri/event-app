# Event App Project Rules

Use these rules for every task in this repository.

## Project context

- This is a Persian, RTL event-discovery application inspired by the product
  structure of Hamneshin, not a pixel-for-pixel copy.
- The stack is React 19, TypeScript, Vite 6, React Router, Zustand, TanStack
  Query, React Hook Form, Zod, SCSS, and the Neshan OpenLayers SDK.
- Use Bun for dependency management and project scripts.
- Keep the experience warm, approachable, mobile-first, and accessible.

## Work efficiently

1. Inspect the relevant existing files before changing code.
2. Reuse established components, types, SCSS variables, and utilities before
   introducing new abstractions or dependencies.
3. Make the smallest cohesive change that fully solves the task.
4. Do not rewrite unrelated code or modify generated files.
5. After implementation, run the narrowest useful check. For changes spanning
   multiple layers, run `bun run test:run`, `bun run build`, and
   `bun run format:check`. Run `bun run test:e2e` when changing authentication,
   routing, waitlists, coordination, offers, or payments.
6. Report changed files, verification performed, and any remaining limitation.

## Source structure

Place code according to its responsibility:

- `src/assets/`: local images, icons, and fonts.
- `src/components/`: reusable presentational or interactive UI.
- `src/contexts/`: React providers required by external SDKs or deeply scoped
  concerns; do not duplicate Zustand state here.
- `src/hooks/`: reusable hooks that compose state, services, or browser APIs.
- `src/layouts/`: shared page shells such as headers, footers, and outlets.
- `src/pages/`: route-level page composition.
- `src/routes/`: route declarations and route guards.
- `src/services/`: API clients, data access, and fixture adapters.
- `src/store/`: shared client state and actions.
- `src/styles/`: global SCSS foundations only.
- `src/types/`: shared domain types.
- `src/utils/`: small, pure, framework-independent helpers.

Keep code close to its consumer when it is used only once. Promote it to one
of the shared folders only when reuse or separation of responsibility makes
the code clearer.

## TypeScript and React

- Keep TypeScript strict. Do not use `any` or silence errors without a documented
  reason.
- Prefer named exports for components and utilities; retain the default export
  for `App` to match the existing entry point.
- Keep route components focused on composition. Move reusable UI into
  `components` and data access into `services`.
- Use semantic HTML, visible keyboard focus, meaningful labels, and appropriate
  `aria-*` state for interactive controls.
- Avoid premature memoization. Use it only for measured or clearly expensive
  derived work.

## Zustand

- Use `useAppStore` only for state shared by unrelated parts of the application,
  such as selected city, favorites, or global navigation state.
- Keep temporary form values and page-local UI in component state.
- Define state and actions together with explicit TypeScript types.
- Select only the value or action a component needs:

  ```ts
  const selectedCity = useAppStore((state) => state.selectedCity)
  ```

- Update arrays and objects immutably. Keep actions small and deterministic.
- Split the store into domain slices only after it becomes difficult to navigate;
  do not create multiple stores for trivial state.

## Styling and RTL

- Preserve `lang="fa"` and `dir="rtl"` in `index.html`.
- Use logical CSS properties such as `margin-inline-start`, `inset-inline-end`,
  and `padding-inline` instead of hard-coded left/right positioning when the
  direction matters.
- Reuse tokens from `styles/variables.scss` and mixins from
  `styles/mixins.scss`. Add a token before repeating a new visual constant.
- Follow the existing BEM-like class naming (`block__element--modifier`).
- Build responsive layouts from the existing mobile breakpoint unless the
  design requires another breakpoint.
- Keep global element rules and shared layout styles in `globals.scss`;
  component-specific styles should move beside the component when styles grow.
- User-facing text should be natural Persian. Keep code identifiers in English.
- The theme toggle and login/account/logout controls are rendered twice in
  `Header.tsx`: once for `.header__actions` (desktop) and once inside `.nav`
  (the mobile sheet, since `.header__actions` hides below the mobile
  breakpoint). Keep both instances in sync when that UI changes.

## Motion (GSAP)

- GSAP (`gsap`, `@gsap/react`, `ScrollTrigger`) is the motion library. Do not
  add scroll listeners, IntersectionObservers, or another animation library
  by hand; extend the existing hooks instead.
- `src/hooks/usePageMotion.ts` gives every route a generic entrance/scroll
  reveal for free; it is wired into `MainLayout`, `DashboardLayout`, and
  `AdminLayout` around their `<Outlet />`, plus called directly on the
  standalone auth pages. New pages need no motion code of their own.
- `src/hooks/useHomePageMotion.ts` owns the bespoke hero and section motion
  for `HomePage`. A page opts out of the generic reveal by using its
  `data-motion` / `data-reveal-section` / `data-reveal-heading` /
  `data-reveal-item` attributes — `usePageMotion` detects those and steps
  aside. Only give a page its own hook when it needs choreography beyond a
  generic reveal (like the hero).
- Gate any continuous, scrubbed, or pointer-driven effect (parallax, idle
  float, drifting blobs, tilt-on-mousemove) behind the `desktop` condition
  in `gsap.matchMedia()`. Mobile should only ever get a single lightweight
  entrance fade — never a running/looping animation — to avoid jank on
  low-power devices.
- Always gate on `prefers-reduced-motion` via `gsap.matchMedia()` and clear
  props (`gsap.set(target, { clearProps: "all" })`) when motion is not
  allowed, matching the existing hooks.

## Data and features

- Define domain shapes in `src/types` and type service inputs and outputs.
- UI components must not own hard-coded collections that represent backend
  data; keep fixtures or API access in `src/services`.
- Format locale-sensitive values with `Intl` and the `fa-IR` locale.
- Include empty, loading, and error states when adding asynchronous data.
- Never embed secrets, credentials, or environment-specific URLs in source
  files. Use Vite environment variables with documented examples.

## Dependencies and generated output

- Check whether the current stack can solve a task before adding a package.
- If a dependency is necessary, use `bun add` or `bun add -d` and commit the
  resulting `package.json` and `bun.lock` changes together.
- Do not edit or commit `node_modules`, `dist`, `*.tsbuildinfo`, or generated
  Vite config output.
- Keep build tooling compatible with the repository's Node 18 runtime. Do not
  remove the pinned esbuild, Vitest, Playwright, PWA, or Workbox versions without
  verifying both `bun run build` and all tests on that runtime.
