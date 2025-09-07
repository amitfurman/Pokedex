# Pokedex App -  React Native with Expo & RTK Query

Browse Pokemons with infinite scroll, search & sort functionality, tap for detailed stats and info.

## Screenshots

<div align="center">
  <img src="screenshots/1_index.png" width="200" alt="Pokemon List" />
  <img src="screenshots/2_details_overview.png" width="200" alt="Pokemon Details" />
  <img src="screenshots/3_details_skills.png" width="200" alt="Pokemon Stats" />
  <img src="screenshots/4_search.png" width="200" alt="Search & Sort" />
</div>

## Key Features

- **RTK Query** with intelligent caching
- **Debounced search** + **Alphabetical sorting**
- **FlatList virtualization**
- **Animated UI** with type-based colors and smooth transitions
- **Full TypeScript** + **ESLint** for maintainability and easier collaboration

## Quick Start

```bash
# Install dependencies
yarn install

# Start development server
yarn start
```


## 📁 Architecture

```
├── app/                # Expo Router screens
├── components/         # Reusable UI components
├── hooks/              # Custom React hooks
├── services/           # RTK Query API layer
├── store/              # Redux store config
├── types/              # TypeScript definitions
├── utils/              # Helper functions
└── constants/          # App constants
```

## 🛠️ Scripts

```bash
yarn lint        # ESLint check
yarn type-check  # TypeScript validation
```
