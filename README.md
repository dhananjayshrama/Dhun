# Dhun 🎵

A music app built with **React Native**, **Expo** and **TypeScript**. It streams free music from the **Jamendo API** and can also play songs from your own device.

## Features

- Home page with a banner and 4 categories: Top Charts, Mood, Genres, New Releases
- Songs shown as picture cards, 2 in each row
- **My Music:** 4 empty cards to add your own audio, with play, pause and a tap-to-seek bar
- Recently Played list and liked songs (saved on the device)
- Search by song or artist
- Play, pause, next, previous, shuffle and repeat
- Mini player and full-screen Now Playing page
- Library and Profile pages

## Tech stack

| Tool | Purpose |
|---|---|
| Expo (React Native) | App framework |
| Expo Router | Navigation |
| TypeScript | Type safety |
| expo-audio | Audio playback |
| expo-document-picker | Choosing your own audio files |
| expo-linear-gradient | Home banner |
| AsyncStorage | Saving liked and recent songs |
| Jamendo API | Free music |

## Project structure

```
Dhun/
├── app.json
├── package.json
├── .env                     Jamendo ID (do not commit)
└── src/
    ├── app/                 Screens
    │   ├── _layout.tsx
    │   ├── player.tsx
    │   └── (tabs)/          index, search, library, profile, _layout
    ├── components/          SongRow, MiniPlayer, MyMusic
    ├── context/             PlayerContext, LibraryContext
    ├── services/            musicApi.ts
    ├── constants/           colors.ts
    ├── types/               music.ts
    └── utils/               time.ts
```

## Getting started

You need Node.js (LTS) and a free Jamendo `client_id` from https://devportal.jamendo.com

```bash
npm install
npx expo install expo-document-picker
```

Create a `.env` file in the project root:

```
EXPO_PUBLIC_JAMENDO_ID=your_client_id
```

Start the app:

```bash
npx expo start -c
```

Press `w` for the browser, or scan the QR code to open it in Expo Go.

## Using My Music

1. Scroll to **My Music** on the Home page.
2. Tap **Add music** and choose an audio file.
3. Use the play/pause button, and tap the bar to move through the song.
4. Tap the swap icon to change the song.

## Troubleshooting

| Problem | Fix |
|---|---|
| No songs under Top Charts | Check the ID in `.env`, restart with `-c`, and look at the browser console (F12). |
| `Unable to resolve "expo-document-picker"` | Run `npx expo install expo-document-picker`. |
| `Unable to resolve ".../MyMusic"` | `MyMusic.tsx` must be in `src/components/`. |

## Known limitations

- Songs added to My Music are not saved. They disappear when the app restarts or the page refreshes.
- Drag-to-seek is not supported yet.
- Some buttons (menu, add, share, "...") are not connected.
- Background playback needs a development build.

## Roadmap

- [ ] Save My Music songs
- [ ] Drag-to-seek
- [ ] User-created playlists
- [ ] Error messages when songs fail to load

## Security

Add `.env` on its own line in `.gitignore` before pushing to GitHub. Values starting with `EXPO_PUBLIC_` are included in the app, so never put secrets in them.

## Credits

Music and metadata from [Jamendo](https://www.jamendo.com). Built with [Expo](https://expo.dev). Check each track's license before using it outside personal projects.