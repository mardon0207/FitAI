# FitAI Handoff

Last checked: 2026-06-02

## Current Stage

FitAI is a late-MVP PWA for family/private nutrition tracking. The web app is implemented in `apps/web` with Vite, React 18, TypeScript strict mode, Zustand, React Query, React Router, and Supabase.

The project currently has:

- Main app screens in `apps/web/src/screens`
- Shared UI primitives and tokens in `apps/web/src/design`
- Central nutrition calculations in `apps/web/src/lib/nutrition.ts`
- Supabase client integration in `apps/web/src/lib/supabase.ts`
- User/profile/diary persistence stores in `apps/web/src/stores`
- Shared domain types in `packages/shared-types`
- PWA setup through `vite-plugin-pwa`

## Verified Commands

These commands were run successfully after installing dependencies:

```bash
pnpm install --frozen-lockfile
pnpm --filter @fit/web typecheck
pnpm --filter @fit/web build
pnpm build
```

Known command gaps before the current cleanup:

- `pnpm --filter @fit/web lint` referenced ESLint, but ESLint was not installed.
- `pnpm api` referenced `@fit/api`, but there is no `apps/api` workspace. Backend is Supabase BaaS.
- `pnpm test` did not run meaningful tests because no test scripts/files are present yet.

## Architecture Notes

- Backend is Supabase, not a custom API service.
- Barcode uses the camera only for barcode scanning. There is no AI food vision flow.
- Food input is based on Search, Ingredient Composer, Barcode, and Manual entry.
- Localization target is Uzbek first, then Russian and English through `useT()` and `tokens.ts::I18N`.
- `design/` reference sources must not be changed. Porting work should happen in `apps/web/src`.

## Main Risks

- Supabase table contracts are not represented by generated database types yet.
- RLS/schema SQL is not stored in the repo, so database behavior is hard to review.
- There are still multiple `any` casts in app code.
- Some UI strings are hardcoded instead of using `useT()`.
- No meaningful test suite exists yet.
- Bundle build warns about large chunks, especially the app shell and barcode scanner.

## Next Best Work

1. Stabilize scripts and documentation so every documented command works.
2. Add Supabase database types or a local `database.types.ts` approximation, then remove `any` from query boundaries.
3. Add schema/RLS documentation or migrations for the current Supabase project.
4. Complete i18n for Admin, Barcode, FabMenu, and Settings screens.
5. Add unit tests for nutrition and diary calculations.
6. Add smoke tests for onboarding, auth gate, search, add food, and diary.
