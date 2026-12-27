# Taskivate

Taskivate is a mobile task manager for capturing tasks quickly, seeing what needs attention today and tracking progress. The MVP aims to work offline without an account.

On Android and iOS, you can add a task with just a title, mark it complete, or reopen it. The list and completion status are stored in SQLite on the device and restored after a restart. Editing and deleting tasks are the next MVP milestones.

## Development setup

The project uses Expo SDK 58, React Native, TypeScript, Expo Router, and npm. CI uses Node.js 24 LTS. Use Node.js 24.3 or later in the 24.x series to match CI. Expo SDK 58 also supports Node.js 22.13 or later in the 22.x series. [Expo SDK 58 Node.js requirements](https://expo.dev/changelog/sdk-58-beta#notable-breaking-changes)

```bash
npm ci
npm start
```

Open the app in Expo Go on a device with support for SDK 58. Use `npm run android` or `npm run ios` if you have the corresponding emulator or simulator set up.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Run ESLint through Expo CLI. |
| `npm run typecheck` | Check TypeScript types. |
| `npm test` | Run the Jest unit tests once. |
| `npx --yes expo-doctor` | Check Expo configuration and dependency compatibility. |
| `npm run web` | Start the web development target. The task screen requires additional [SQLite web setup](https://docs.expo.dev/versions/v58.0.0/sdk/sqlite/#web-setup). |

[GitHub Actions](.github/workflows/ci.yml) runs a clean install, lint, typecheck, unit tests, and Expo Doctor for pull requests targeting `main` and pushes to `main`. Expo Doctor findings appear as advisory warnings in CI.

## Project docs

- [Product roadmap](docs/PRODUCT_ROADMAP.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Engineering decisions](docs/DECISIONS.md)
- [Development guidelines](AGENTS.md)
