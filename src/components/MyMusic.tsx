import { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { usePlayer } from '../context/PlayerContext';
import { C } from '../constants/colors';
import { fmt } from '../utils/time';

type CardProps = { id: number; activeId: number; onActive: (id: number) => void };

function Card({ id, activeId, onActive }: CardProps) {
  const [song, setSong] = useState<{ uri: string; name: string } | null>(null);
  const [width, setWidth] = useState(1);
  const player = useAudioPlayer(song?.uri ?? null);
  const status = useAudioPlayerStatus(player);
  const main = usePlayer();

  // only one song plays at a time
  useEffect(() => {
    if (activeId !== id) player.pause();
  }, [activeId, id, player]);

  useEffect(() => {
    if (main.isPlaying) player.pause();
  }, [main.isPlaying, player]);

  const add = async () => {
    const result = await DocumentPicker.getDocumentAsync({ type: 'audio/*' });
    if (!result.canceled) setSong(result.assets[0]);
  };

  const playPause = async () => {
    if (status.playing) return player.pause();
    if (main.isPlaying) main.toggle();
    onActive(id);
    if (status.duration && status.currentTime >= status.duration - 0.5) await player.seekTo(0);
    player.play();
  };

  if (!song) {
    return (
      <Pressable style={[s.card, s.empty]} onPress={add}>
        <Ionicons name="add-circle" size={32} color={C.lime} />
        <Text style={s.sub}>Add music</Text>
      </Pressable>
    );
  }

  const progress = status.duration ? Math.min(status.currentTime / status.duration, 1) : 0;

  return (
    <View style={s.card}>
      <View style={s.row}>
        <Pressable style={s.btn} onPress={playPause}>
          <Ionicons name={status.playing ? 'pause' : 'play'} size={20} color={C.onLime} />
        </Pressable>
        <Text style={s.title} numberOfLines={1}>{song.name}</Text>
        <Pressable onPress={add} hitSlop={8}>
          <Ionicons name="swap-horizontal" size={20} color={C.sub} />
        </Pressable>
      </View>

      {/* music range: tap to move */}
      <Pressable
        style={s.touch}
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        onPress={(e) => player.seekTo((e.nativeEvent.locationX / width) * status.duration)}
      >
        <View style={s.track} pointerEvents="none">
          <View style={[s.fill, { width: `${progress * 100}%` }]} />
        </View>
      </Pressable>
      <Text style={s.sub}>{fmt(status.currentTime)} / {fmt(status.duration)}</Text>
    </View>
  );
}

export default function MyMusic() {
  const [activeId, setActiveId] = useState(0);
  return (
    <View style={s.list}>
      <Text style={s.heading}>My Music</Text>
      {[1, 2, 3, 4].map((id) => (
        <Card key={id} id={id} activeId={activeId} onActive={setActiveId} />
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  list: { paddingHorizontal: 16, marginTop: 24, gap: 10 },
  heading: { color: C.text, fontSize: 22, fontWeight: '700' },
  card: { backgroundColor: C.card, borderColor: C.border, borderWidth: 1, borderRadius: 18, padding: 14 },
  empty: { alignItems: 'center', borderStyle: 'dashed', gap: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  btn: { width: 40, height: 40, borderRadius: 20, backgroundColor: C.lime, alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1, color: C.text, fontWeight: '600' },
  touch: { paddingVertical: 12 },
  track: { height: 5, borderRadius: 3, backgroundColor: C.card2, overflow: 'hidden' },
  fill: { height: 5, backgroundColor: C.lime },
  sub: { color: C.sub, fontSize: 12 },
});