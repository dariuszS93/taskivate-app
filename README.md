# Taskivate

Taskivate is a mobile task manager for capturing tasks quickly, seeing what needs attention today and tracking progress. The MVP aims to work offline without an account.

The current prototype shows a sample task list, lets you mark tasks complete or reopen them, and updates the completion count. Task creation and persistent storage are the next product milestone.

## Development setup

The project uses Expo SDK 58, React Native, TypeScript, Expo Router, and npm. Use Node.js 22.13 or newer in the 22.x series. [Expo SDK 58 compatibility](https://docs.expo.dev/versions/v58.0.0/#each-expo-sdk-version-depends-on-a-react-native-version)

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
| `npm run web` | Open the web development target. |

## Project docs

- [Product roadmap](docs/PRODUCT_ROADMAP.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Engineering decisions](docs/DECISIONS.md)
- [Development guidelines](AGENTS.md)
