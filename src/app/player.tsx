import { useState } from 'react';
import { View, Text, Image, Pressable, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../constants/colors';
import { usePlayer } from '../context/PlayerContext';
import { useLibrary } from '../context/LibraryContext';
import { fmt } from '../utils/time';

export default function Player() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { current, queue, isPlaying, position, duration, shuffle, repeat,
    toggle, next, prev, seek, toggleShuffle, toggleRepeat, playSong } = usePlayer();
  const { isFavorite, toggleFavorite } = useLibrary();
  const [barW, setBarW] = useState(1);

  if (!current) return null;

  const coverSize = Math.min(width - 110, 320);
  const pct = duration > 0 ? Math.min(100, (position / duration) * 100) : 0;
  const idx = queue.findIndex((s) => s.id === current.id);
  const upNext = queue.slice(idx + 1, idx + 6);
  const liked = isFavorite(current.id);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.lightBg }} contentContainerStyle={{ paddingTop: insets.top + 8, paddingBottom: 32 }}>
      {/* top bar */}
      <View style={s.top}>
        <Pressable style={s.roundBtn} onPress={() => router.back()}>
          <Ionicons name="chevron-down" size={22} color={C.lightText} />
        </Pressable>
        <View style={s.roundBtn}><Ionicons name="ellipsis-horizontal" size={20} color={C.lightText} /></View>
      </View>

      {/* cover + side actions */}
      <View style={s.coverRow}>
        <Image source={{ uri: current.cover }} style={{ width: coverSize, height: coverSize, borderRadius: 28 }} />
        <View style={s.side}>
          <Pressable style={[s.sideBtn, liked && { backgroundColor: C.lime }]} onPress={() => toggleFavorite(current)}>
            <Ionicons name={liked ? 'heart' : 'heart-outline'} size={20} color={C.lightText} />
          </Pressable>
          <View style={s.sideBtn}><Ionicons name="add" size={22} color={C.lightText} /></View>
          <View style={s.sideBtn}><Ionicons name="share-social-outline" size={20} color={C.lightText} /></View>
        </View>
      </View>

      {/* title */}
      <View style={s.pad}>
        <Text style={s.title} numberOfLines={1}>{current.title}</Text>
        <Text style={s.artist} numberOfLines={1}>{current.artist}</Text>

        {/* progress (tap to seek) */}
        <Pressable
          style={s.barHit}
          onLayout={(e) => setBarW(e.nativeEvent.layout.width)}
          onPress={(e) => seek((e.nativeEvent.locationX / barW) * duration)}
        >
          <View style={s.track}><View style={[s.fill, { width: `${pct}%` }]} /></View>
          <View style={[s.knob, { left: `${pct}%` }]} />
        </Pressable>
        <View style={s.times}>
          <Text style={s.time}>{fmt(position)}</Text>
          <Text style={s.time}>{fmt(duration)}</Text>
        </View>

        {/* controls */}
        <View style={s.controls}>
          <Pressable onPress={toggleShuffle}><Ionicons name="shuffle" size={24} color={shuffle ? '#5BA300' : C.lightText} /></Pressable>
          <Pressable onPress={prev}><Ionicons name="play-skip-back" size={28} color={C.lightText} /></Pressable>
          <Pressable style={s.bigPlay} onPress={toggle}>
            <Ionicons name={isPlaying ? 'pause' : 'play'} size={34} color={C.lightText} />
          </Pressable>
          <Pressable onPress={next}><Ionicons name="play-skip-forward" size={28} color={C.lightText} /></Pressable>
          <Pressable onPress={toggleRepeat}><Ionicons name="repeat" size={24} color={repeat ? '#5BA300' : C.lightText} /></Pressable>
        </View>

        {/* up next */}
        {upNext.length > 0 && <Text style={s.section}>Up Next</Text>}
        {upNext.map((song) => (
          <Pressable key={song.id} style={s.nextRow} onPress={() => playSong(song, queue)}>
            <Image source={{ uri: song.cover }} style={s.nextCover} />
            <View style={{ flex: 1 }}>
              <Text style={s.nextTitle} numberOfLines={1}>{song.title}</Text>
              <Text style={s.nextArtist} numberOfLines={1}>{song.artist}</Text>
            </View>
            <Text style={s.nextTime}>{fmt(song.duration)}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  top: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16 },
  roundBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: C.lightCard, alignItems: 'center', justifyContent: 'center' },
  coverRow: { alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 12, marginTop: 8 },
  side: { gap: 10 },
  sideBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.lightCard, alignItems: 'center', justifyContent: 'center' },
  pad: { paddingHorizontal: 22 },
  title: { color: C.lightText, fontSize: 26, fontWeight: '800', marginTop: 22 },
  artist: { color: C.lightSub, fontSize: 16, marginTop: 2 },
  barHit: { height: 28, justifyContent: 'center', marginTop: 14 },
  track: { height: 5, borderRadius: 3, backgroundColor: C.lightTrack, overflow: 'hidden' },
  fill: { height: 5, backgroundColor: '#8CC63F' },
  knob: { position: 'absolute', width: 14, height: 14, borderRadius: 7, marginLeft: -7, backgroundColor: C.lightText },
  times: { flexDirection: 'row', justifyContent: 'space-between' },
  time: { color: C.lightText, fontSize: 12 },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20 },
  bigPlay: { width: 76, height: 76, borderRadius: 38, backgroundColor: C.lime, alignItems: 'center', justifyContent: 'center' },
  section: { color: C.lightText, fontSize: 20, fontWeight: '700', marginTop: 28, marginBottom: 8 },
  nextRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8 },
  nextCover: { width: 48, height: 48, borderRadius: 10 },
  nextTitle: { color: C.lightText, fontWeight: '600', fontSize: 15 },
  nextArtist: { color: C.lightSub, fontSize: 12 },
  nextTime: { color: C.lightSub, fontSize: 12 },
});