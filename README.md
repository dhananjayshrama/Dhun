# Dhun 🎵

A music streaming app built with **React Native**, **Expo** and **TypeScript**. It fetches free, legally licensed music from the **Jamendo API**. You can browse by category, search songs or artists, like songs, and play music with a mini player and a full-screen Now Playing page.

## Features

- Home with a "Discover New Music" banner and 4 categories: Top Charts, Mood, Genres, New Releases
- Recently Played list (saved on the device)
- Search songs or artists
- Play, pause, next, previous
- Progress bar with tap-to-seek, and current time / total time
- Shuffle and repeat
- Next song starts automatically when a track ends
- Like songs with the heart button (saved on the device)
- Library with Playlists (built from Jamendo tags) and Liked songs
- Profile page with Liked and Recent counters
- Mini player that stays visible above the tab bar
- Full-screen Now Playing page (opens as a modal) with an Up Next list
- Dark theme with a lime-green accent, and a light Now Playing page
- Runs on Android, iOS (via Expo Go) and web

## Tech stack

| Tool | Purpose |
|---|---|
| Expo (React Native) | App framework |
| Expo Router | File-based navigation |
| TypeScript | Type safety |
| expo-audio | Audio playback |
| expo-linear-gradient | Gradient banner on Home |
| @react-native-async-storage/async-storage | Saves liked songs and recent songs |
| @expo/vector-icons (Ionicons) | Icons |
| Jamendo API | Free music source |
| React Context | Global player and library state |

## Project structure

```
Dhun/
├── app.json                 Expo config (name, icon, splash, permissions)
├── package.json             Dependencies and scripts
├── tsconfig.json            TypeScript settings
├── .gitignore               Files Git should skip
├── .env                     API key (not committed)
├── README.md                This file
├── assets/                  Images and icons
└── src/
    ├── app/                 SCREENS (each file is a page)
    │   ├── _layout.tsx          Root layout: providers + Stack
    │   ├── player.tsx           Full-screen Now Playing page (light theme)
    │   └── (tabs)/
    │       ├── _layout.tsx      Custom tab bar + MiniPlayer above it
    │       ├── index.tsx        Home
    │       ├── search.tsx       Search
    │       ├── library.tsx      Library (Playlists / Liked)
    │       └── profile.tsx      Profile
    ├── components/          REUSABLE UI
    │   ├── SongRow.tsx          One song card
    │   └── MiniPlayer.tsx       Small player bar
    ├── context/
    │   ├── PlayerContext.tsx    Global audio state and controls
    │   └── LibraryContext.tsx   Liked songs and recently played
    ├── services/
    │   └── musicApi.ts          All Jamendo API calls
    ├── constants/
    │   └── colors.ts            App color palette
    ├── types/
    │   └── music.ts             The Song type
    └── utils/
        └── time.ts              fmt(): seconds to "m:ss"
```

Old Expo starter files (`themed-text.tsx`, `themed-view.tsx`, `hooks/`, `constants/theme.ts`) are not used by Dhun and can be deleted.

## File details

### Root files

| File | What it does |
|---|---|
| `app.json` | App name, icon, splash screen and platform settings. For web, `"output": "single"` is set because the audio player does not work in server rendering. |
| `package.json` | Dependencies and scripts such as `npm start`. Expo is `~58.1.0`. |
| `tsconfig.json` | TypeScript configuration. |
| `.gitignore` | Tells Git to skip `node_modules`, `.expo` and `.env`. |
| `.env` | Holds `EXPO_PUBLIC_JAMENDO_ID`. Never commit this file. |

### Screens: `src/app/`

Every file here becomes a route. Each one **must** have an `export default` component.

| File | Route | What it does |
|---|---|---|
| `_layout.tsx` | root | Wraps the app in `LibraryProvider` and `PlayerProvider` (in that order), and sets up the `Stack`. `player` opens as a modal. |
| `(tabs)/_layout.tsx` | tabs | Draws the custom bottom tab bar (Home, Search, Library, Profile) with `MiniPlayer` above it. Tabs switch with `useRouter().navigate`. |
| `(tabs)/index.tsx` | `/` | Home: top bar, gradient banner, 4 category buttons, Recently Played, and the song list for the selected category. |
| `(tabs)/search.tsx` | `/search` | Search box. Press Enter to search and show results. |
| `(tabs)/library.tsx` | `/library` | Chips for Playlists and Liked. Playlist cards come from Jamendo tags. |
| `(tabs)/profile.tsx` | `/profile` | Avatar and Liked / Recent counters. |
| `player.tsx` | `/player` | Now Playing: cover, heart, progress bar, shuffle, prev, play/pause, next, repeat, and Up Next. |

### Components: `src/components/`

| File | What it does |
|---|---|
| `SongRow.tsx` | One song card with cover, title, artist, duration and a play button. Props: `song`, `onPress`, `active` (lime border when playing). |
| `MiniPlayer.tsx` | Floating bar with the current song and a play/pause button. Tapping it opens the full player. Shows nothing when no song is selected. |

### Logic

| File | What it does |
|---|---|
| `context/PlayerContext.tsx` | The brain of the app. One shared audio player, the current song and queue, position and duration, shuffle and repeat, seek, and auto-play next. Exposes everything through `usePlayer()`. Also enables background audio mode. |
| `context/LibraryContext.tsx` | Liked songs and recently played list, saved with AsyncStorage (key `dhun:library`). Exposes `useLibrary()`. |
| `services/musicApi.ts` | The only file that talks to the internet. `getTrending`, `getNewReleases`, `getByTag`, `searchSongs`. To switch to another music API, only this file changes. |
| `constants/colors.ts` | All colors in one object `C`. Change `lime` to restyle the app. |
| `types/music.ts` | The `Song` type. |
| `utils/time.ts` | `fmt(seconds)` returns text like `3:25`. |

### The Song type

```ts
type Song = {
  id: string;
  title: string;
  artist: string;
  cover: string;     // album art URL
  url: string;       // audio stream URL
  duration: number;  // seconds
};
```

## How it works

```
.env → musicApi.ts → Home / Search / Library → SongRow
                                │ tap
                                ▼
                     PlayerContext.playSong()
                        │            │
                        │            └→ LibraryContext.addRecent()
                        ▼
                   audio player
                        │
        MiniPlayer ◄────┴────► Player screen
```

1. A screen calls a function in `musicApi.ts` and gets a list of `Song` objects.
2. The list is shown with `SongRow` components.
3. Tapping a row calls `playSong(song, list)`. The context loads the audio URL, starts playback, remembers the list as the queue and adds the song to Recently Played.
4. `MiniPlayer` and the `player` screen read the same state through `usePlayer()`, so they stay in sync.
5. The heart button calls `toggleFavorite`, and the Library's Liked tab reads the saved list.

## Getting started

### Requirements

- Node.js (LTS version)
- A phone with the **Expo Go** app, or a browser
- A free Jamendo `client_id` from https://devportal.jamendo.com

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Install the extra packages
npx expo install @expo/vector-icons expo-linear-gradient @react-native-async-storage/async-storage

# 3. Match all versions to Expo
npx expo install --fix

# 4. Create a .env file in the project root
EXPO_PUBLIC_JAMENDO_ID=your_client_id

# 5. Start the app (clear cache)
npx expo start -c
```

Press `w` to open in the browser, or scan the QR code with Expo Go (phone and PC must be on the same Wi-Fi). If the QR code does not connect, try `npx expo start --tunnel`. Restart the server after editing `.env`.

### Scripts

| Command | What it does |
|---|---|
| `npm start` | Start the Expo dev server |
| `npm run android` | Open on an Android device or emulator |
| `npm run ios` | Open on an iOS simulator (macOS only) |
| `npm run web` | Open in the browser |
| `npx tsc --noEmit` | List all TypeScript errors |

Always use `npx expo ...` instead of a global `expo` command.

## Troubleshooting

| Problem | Fix |
|---|---|
| `Unable to resolve "<package>"` | Install it with `npx expo install <package>`. |
| `Unable to resolve "../../constants/colors"` | The file is in the wrong folder. `colors.ts` must be in `src/constants/`. |
| `Cannot find module 'ansi-escapes'` (or another module) | `node_modules` is damaged. Delete `node_modules` and `package-lock.json`, then run `npm install` again. |
| Expo version changed to 52 | Do **not** run `npm audit fix --force`. Set `"expo": "~58.1.0"` in `package.json`, delete `node_modules` and `package-lock.json`, then `npm install`. |
| Deleting `node_modules` fails on Windows | In PowerShell, inside the project folder: `Remove-Item -Recurse -Force node_modules`, then check with `Test-Path node_modules` (must be `False`). |
| `Couldn't find a theme` from `BottomTabBar` | Do not use `BottomTabBar`. The custom tab bar in `(tabs)/_layout.tsx` is the fix. |
| `Element type is invalid` or `missing the required default export` | A file in `src/app` is empty or has no `export default`. |
| Red line in VS Code | Run **TypeScript: Restart TS Server**, or `npx tsc --noEmit` to see real errors. |
| `Audio is not defined` | Set `"output": "single"` under `"web"` in `app.json`. |
| Empty Home screen | Missing or wrong Jamendo `client_id`. Check `.env` and restart with `-c`. |
| Legacy `expo-cli` warning | Run `npm uninstall -g expo-cli` and use `npx expo`. |

Do not press Ctrl+C while `npm install` is running. It can take 4 to 5 minutes.

## Known limitations

- Background playback (music continuing with the screen locked) does not work properly in Expo Go. It needs a development build.
- The progress bar supports tap-to-seek only, not dragging.
- The Add, Share and "..." buttons on the player and the menu button on Home are not connected yet.
- Playlists are Jamendo tag lists, not playlists you create.
- Jamendo mainly hosts independent artists, so you will not find mainstream or Bollywood hits.

## Roadmap

- [x] Progress bar and seek (tap)
- [x] Auto-play next song
- [x] Favorites saved on the device
- [x] Shuffle and repeat
- [x] Redesigned Home, Now Playing and Library
- [ ] Drag-to-seek on the progress bar
- [ ] User-created playlists (the "+" button)
- [ ] Real banner image and app icon
- [ ] Error and empty states when the API fails
- [ ] Background playback and lock-screen controls (development build)
- [ ] Remove unused starter files

## Security note

Do not commit your Jamendo `client_id` to a public repository. Keep it in `.env` and make sure `.env` is listed in `.gitignore` before pushing to GitHub.

## Credits

- Music and metadata provided by [Jamendo](https://www.jamendo.com)
- Built with [Expo](https://expo.dev)

## License

See the `LICENSE` file.