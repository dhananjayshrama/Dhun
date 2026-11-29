import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Song } from '../types/music';

type LibraryState = {
  favorites: Song[];
  recent: Song[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (song: Song) => void;
  addRecent: (song: Song) => void;
};

const KEY = 'dhun:library';
const LibraryContext = createContext<LibraryState>(null as any);
export const useLibrary = () => useContext(LibraryContext);

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Song[]>([]);
  const [recent, setRecent] = useState<Song[]>([]);
  const [loaded, setLoaded] = useState(false);

  // load saved data once
  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((v) => {
        if (v) {
          const d = JSON.parse(v);
          setFavorites(d.favorites ?? []);
          setRecent(d.recent ?? []);
        }
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  // save whenever it changes
  useEffect(() => {
    if (loaded) AsyncStorage.setItem(KEY, JSON.stringify({ favorites, recent })).catch(() => {});
  }, [favorites, recent, loaded]);

  const isFavorite = (id: string) => favorites.some((s) => s.id === id);
  const toggleFavorite = (song: Song) =>
    setFavorites((f) => (f.some((s) => s.id === song.id) ? f.filter((s) => s.id !== song.id) : [song, ...f]));
  const addRecent = (song: Song) =>
    setRecent((r) => [song, ...r.filter((s) => s.id !== song.id)].slice(0, 20));

  return (
    <LibraryContext.Provider value={{ favorites, recent, isFavorite, toggleFavorite, addRecent }}>
      {children}
    </LibraryContext.Provider>
  );
}