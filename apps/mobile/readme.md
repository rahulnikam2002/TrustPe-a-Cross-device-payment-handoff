# Mobile — Cross‑Device Payment Handoff

Short, developer-focused README for the Expo mobile client used in the Cross‑Device Payment Handoff v2 monorepo.

## Overview

This project is the mobile client for the Cross‑Device Payment Handoff system. It's an Expo (React Native + TypeScript) application that connects to the monorepo API to perform device pairing, initiate and complete payments, and receive push notifications.

Key goals:
- Fast local development with Expo
- Securely pair and hand off payments between devices
- Integrate with backend services (see `apps/api`)

## Tech stack
- Expo (React Native)
- TypeScript
- pnpm workspaces
- Firebase (push notifications / analytics)
- EAS for production builds (optional)

## Repo location

This app lives at: [apps/mobile](apps/mobile)

## Prerequisites

- Node.js (LTS recommended, e.g. 18+)
- pnpm (workspace package manager)
- npx (bundled with npm)
- Expo CLI / EAS CLI for builds (optional)
- Android Studio (for Android emulator) or Xcode (macOS, for iOS simulator)

## Quick start (local development)

1. Install workspace dependencies from the repo root:

```bash
pnpm install
```

2. Start the mobile app (recommended from the mobile folder):

```bash
cd apps/mobile
npx expo start -c
```

Notes:
- If your `package.json` for the mobile package includes a `start` script you can run it from the repo root with pnpm filtering, for example `pnpm --filter ./apps/mobile start`.
- Use the Expo dev tools to open on a simulator (`a` for Android, `i` for iOS on macOS) or scan the QR code with Expo Go on a real device.

## Environment & backend

- The mobile app talks to the monorepo backend at `apps/api`. For local development run the API locally and point the mobile app to it.
- Create a local `.env` (or use whatever env pattern the app uses) and set the API base URL. Example:

```env
API_URL=http://localhost:3000
# Add other keys your app expects (analytics, firebase keys, etc.)
```

- `app.config.ts` contains Expo configuration and may reference environment variables used by the app.
- There are files in the repo such as `firebase-service-account.json` and `google-services.json`. Treat them as sensitive — do not commit real credentials to public repos. Prefer EAS secrets or CI secret management for production builds.

## Run the backend locally

To exercise pairing and payment flows end-to-end, run the API locally (from the repo root):

```bash
cd apps/api
pnpm install
pnpm run dev
```

Adjust `API_URL` in the mobile `.env` to point at your local backend (for example `http://localhost:3000`).

## Building for production

Use EAS for production builds (recommended). Install or use via npx:

```bash
# Install EAS CLI (optional)
npm install -g eas-cli

# Or run with npx
cd apps/mobile
npx eas build -p android
npx eas build -p ios
```

EAS requires additional setup (Apple/Google credentials, EAS project registration). See Expo documentation for details.

## Common tasks

- Start dev server (clear cache): `npx expo start -c`
- Open Android emulator: press `a` in the Expo dev tools or run `npx expo run:android`
- Open iOS simulator (macOS): press `i` in the Expo dev tools or run `npx expo run:ios`

## Linting, formatting & tests

- Run lint/format/tests from the mobile package if scripts exist in `apps/mobile/package.json`:

```bash
cd apps/mobile
pnpm run lint
pnpm run test
```

Or use pnpm filtering from the repo root if scripts are defined:

```bash
pnpm --filter ./apps/mobile run lint
pnpm --filter ./apps/mobile run test
```

## Troubleshooting

- If Metro/Expo gets stuck, restart with `npx expo start -c` to clear the cache.
- Delete `node_modules` and reinstall in the workspace root (`pnpm install`) if dependency issues appear.
- If Android builds fail, ensure Android SDK and emulator are installed and `ANDROID_HOME` is configured.

## Contributing

- Open an issue or PR against the repository.
- Keep changes scoped to the relevant package (`apps/mobile`) and add/update tests where appropriate.
- Document any environment variables or setup steps required for your change in this README.

## Useful files

- `app.config.ts` — Expo configuration
- `App.tsx` — app entry point
- `firebase-service-account.json`, `google-services.json` — Firebase configs (sensitive)

## License & authors

This package follows the repository license. See [LICENSE](../LICENSE) in the repo root for details.

---

If you'd like, I can add an example `.env.example`, update `package.json` scripts, or add developer scripts for common pnpm filtered commands.

