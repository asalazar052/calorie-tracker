# AGENTS.md

## Project overview

This repository is an offline-first calorie and macro tracking Progressive Web App optimized for iPhone home screen use.

Core product goals:

- Mobile-first, installable PWA experience.
- Fast daily food logging.
- Local-first data ownership with IndexedDB as the source of truth.
- No required account, ads, backend, or cloud dependency for the MVP.
- Keep the architecture simple enough to extend later with food search, saved foods, barcode scanning, Open Food Facts, backup/export, and optional cloud sync.

## Current stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4 via `@tailwindcss/vite`
- Zustand for app state
- Dexie for IndexedDB persistence
- vite-plugin-pwa for PWA support
- ESLint for linting

## Important commands

Use npm for this project because `package-lock.json` is present.

```bash
npm install
npm run dev
npm run build
npm run lint
npm run preview
```

Before considering a task complete, run:

```bash
npm run build
npm run lint
```

If a change is UI-only and lint/build are not run, clearly say so in the final summary.

## Repository structure

Important files and directories:

```txt
src/
├── app/                 App shell and top-level UI composition
├── components/          Shared reusable UI components
│   ├── common/          Generic components such as navigation
│   └── nutrition/       Nutrition-specific UI pieces
├── db/                  Dexie database setup and repository layer
│   ├── dexie.ts
│   └── repositories/
├── features/            Feature-level UI modules
│   ├── dashboard/
│   ├── food-log/
│   ├── history/
│   └── settings/
├── services/            Business logic and future API abstractions
│   └── nutrition/
├── store/               Zustand stores
├── styles/              Global CSS/Tailwind entry
├── types/               Shared TypeScript domain types
└── utils/               Small reusable utilities
```

## Architecture rules

Follow this data flow:

```txt
React UI
  -> Zustand store
  -> service layer
  -> repository layer
  -> Dexie / IndexedDB
```

Rules:

- UI components should not call Dexie directly.
- Dexie access belongs in `src/db/repositories/*`.
- Nutrition calculations belong in the service layer, not scattered across UI components.
- Zustand should orchestrate UI state and async actions, but avoid becoming a dumping ground for business logic.
- Shared domain shapes belong in `src/types/nutrition.ts` or another clearly named file under `src/types/`.
- Keep logged `FoodEntry` records as historical snapshots. If data comes from manual entry, search, saved foods, or barcode scan, copy the nutrition values into the entry so old logs do not change later.

## Product scope

The MVP should prioritize:

- Manual food logging.
- Calories and protein tracking.
- Optional carbs and fat support.
- Quantity and unit support.
- Meal type support.
- Daily totals and entry count.
- Date navigation/history.
- Settings goals for calories and protein.
- Local persistence through IndexedDB.
- PWA installability and offline use.

Do not add these unless explicitly requested:

- Authentication.
- AWS/cloud sync.
- Backend API.
- React Router.
- Charts/analytics.
- Notifications.
- Complex import/export flows.
- Barcode camera scanning.
- Open Food Facts integration.
- Saved custom foods.

The planned direction is one central "Log Food" flow with multiple methods:

```txt
Log Food
├── Search Food
├── Manual Entry
├── Saved Foods
└── Scan Barcode
```

Manual Entry exists now. Search Food, Saved Foods, and Scan Barcode should be added only when requested.

## Coding conventions

- Use TypeScript throughout.
- Prefer explicit interfaces/types for domain data.
- Keep components small and feature-focused.
- Use named exports for utilities/services where practical.
- Preserve existing formatting style: two-space indentation, single quotes, no unnecessary semicolons.
- Add comments only for non-obvious architecture or data-flow decisions.
- Avoid overengineering. Do not introduce extra abstractions without a clear MVP need.
- Avoid adding production dependencies without explaining why they are necessary.

## UI conventions

- Design mobile-first for iPhone-sized screens.
- Use large tap targets and comfortable spacing.
- Keep the dark theme and minimal visual style consistent.
- Prefer simple local UI state before adding routing or global state.
- Keep forms easy to use quickly.
- Validate user inputs before saving.

## PWA/offline conventions

- The app should remain useful without internet.
- IndexedDB is the source of truth for logged user data.
- API-based features, when added later, should be optional enhancements.
- Once a food is logged, it must remain viewable offline.
- PWA changes should be tested with `npm run build` because service worker behavior can differ from dev mode.

## Current data model notes

Important domain concepts:

- `FoodEntry`: a logged item for a specific date. This is the core historical record.
- `FoodItem`: a reusable food definition for future saved/custom foods.
- `DailyNutritionSummary`: aggregate totals for a selected date.
- `UserGoals`: local nutrition targets.
- `MealType`: breakfast, lunch, dinner, snack.
- `UnitType`: grams or servings.

When adding food search or barcode support later, introduce a separate internal type such as `SearchFoodResult` and map external API results into that shape. UI components should not depend directly on raw Open Food Facts response objects.

## Testing checklist

After changes, manually test relevant flows:

- Add a manual food entry.
- Confirm dashboard totals update.
- Refresh and confirm entries persist.
- Delete an entry.
- Navigate to previous/next dates.
- Save goals in Settings and refresh.
- Confirm offline behavior still works for existing logged entries.
- Confirm `npm run build` passes.
- Confirm `npm run lint` passes.

## Git and PR expectations

When summarizing work, include:

- Files changed.
- What behavior changed.
- How data flows through UI/store/service/repository.
- What was tested.
- Any known limitations or follow-up tasks.

Keep commits focused. Avoid mixing large refactors with new features unless explicitly requested.

## Safety and privacy

- Do not add analytics, tracking, ads, or remote data sync unless explicitly requested.
- Do not send user food logs to any third-party service without explicit product direction.
- Treat local nutrition data as private user-owned data.
