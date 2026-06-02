# FitAI Improvement Plan

## Phase 1 - Stabilize The Project

- Make the documented handoff file exist and keep it current.
- Ensure root commands do not point to missing packages.
- Keep Vercel deployment config aligned with the monorepo layout.
- Replace broken lint command with an available static check until ESLint is intentionally added.

## Phase 2 - Type Safety And Supabase Contract

- Remove `null as any` from the Supabase client boundary.
- Add a generated or maintained `database.types.ts` for Supabase tables.
- Type API mappers for `uq_products`, `recipes`, and log tables.
- Replace broad `any` casts in stores and screens with local interfaces or shared types.

## Phase 3 - Database Safety

- Add SQL schema and RLS policy files or Supabase migrations to the repo.
- Document table ownership and access model:
  - `profiles`
  - `diary_entries`
  - `water_logs`
  - `weight_logs`
  - `steps_logs`
  - `activity_logs`
  - `uq_products`
  - `recipes`
- Verify storage policy requirements for product image upsert.

## Phase 4 - Product Quality

- Move remaining hardcoded strings into `tokens.ts::I18N`.
- Replace camera-like barcode affordances with barcode-specific visuals.
- Improve empty, loading, offline, and failed-sync states.
- Add basic accessibility labels for icon-only controls.

## Phase 5 - Tests And Performance

- Add unit tests for `nutrition.ts`.
- Add unit tests for diary totals and composed meal calculation.
- Add one smoke test for the main logging flow.
- Investigate large chunks and isolate barcode dependencies where it helps first-load performance.
