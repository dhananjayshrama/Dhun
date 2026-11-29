import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useAudioPlayer, useAudioPlayerStatus, setAudioModeAsync } from 'expo-audio';
import { Song } from '../types/music';
import { useLibrary } from './LibraryContext';

type PlayerState = {
  current: Song | null;
  queue: Song[];
  isPlaying: boolean;
  position: number;
  duration: number;
  shuffle: boolean;
  repeat: boolean;
  playSong: (song: Song, list: Song[]) => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  seek: (seconds: number) => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
};

const PlayerContext = createContext<PlayerState>(null as any);
export const usePlayer = () => useContext(PlayerContext);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const player = useAudioPlayer(null);
  const status = useAudioPlayerStatus(player);
  const { addRecent } = useLibrary();

  const [current, setCurrent] = useState<Song | null>(null);
  const [queue, setQueue] = useState<Song[]>([]);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);

  // play in silent mode + keep playing in background
  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: true }).catch(() => {});
  }, []);

  const playSong = (song: Song, list: Song[]) => {
    setQueue(list);
    setCurrent(song);
    addRecent(song);
    player.replace({ uri: song.url });
    player.play();
  };

  const toggle = () => (status.playing ? player.pause() : player.play());

  const step = (dir: 1 | -1) => {
    if (!current || queue.length === 0) return;
    const i = queue.findIndex((s) => s.id === current.id);
    let nextIndex = (i + dir + queue.length) % queue.length;
    if (shuffle && dir === 1 && queue.length > 1) {
      do {
        nextIndex = Math.floor(Math.random() * queue.length);
      } while (nextIndex === i);
    }
    playSong(queue[nextIndex], queue);
  };

  // auto-play next when a track ends
  useEffect(() => {
    if (!status.didJustFinish) return;
    if (repeat) {
      player.seekTo(0);
      player.play();
    } else {
      step(1);
    }
  }, [status.didJustFinish]);

  const seek = (seconds: number) => {
    player.seekTo(Math.max(0, seconds));
  };

  return (
    <PlayerContext.Provider
      value={{
        current,
        queue,
        isPlaying: status.playing,
        position: status.currentTime ?? 0,
        duration: status.duration || current?.duration || 0,
        shuffle,
        repeat,
        playSong,
        toggle,
        next: () => step(1),
        prev: () => step(-1),
        seek,
        toggleShuffle: () => setShuffle((v) => !v),
        toggleRepeat: () => setRepeat((v) => !v),
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}