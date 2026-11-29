import { useEffect, useState } from 'react';
import { ScrollView, View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../../constants/colors';
import { Song } from '../../types/music';
import { getByTag } from '../../services/musicApi';
import { usePlayer } from '../../context/PlayerContext';
import { useLibrary } from '../../context/LibraryContext';
import SongRow from '../../components/SongRow';

// Playlists built from Jamendo tags
const PLAYLISTS = [
  { name: 'Chill Vibes', tag: 'chillout' },
  { name: 'Workout Mix', tag: 'electronic' },
  { name: 'Focus', tag: 'ambient' },
  { name: 'Rock', tag: 'rock' },
];

export default function Library() {
  const insets = useSafeAreaInsets();
  const { playSong, current } = usePlayer();
  const { favorites } = useLibrary();
  const [tab, setTab] = useState<'playlists' | 'liked'>('playlists');
  const [lists, setLists] = useState<Record<string, Song[]>>({});

  useEffect(() => {
    PLAYLISTS.forEach((p) =>
      getByTag(p.tag, 20)
        .then((songs) => setLists((l) => ({ ...l, [p.tag]: songs })))
        .catch(() => {})
    );
  }, []);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: C.bg }}
      contentContainerStyle={{ paddingTop: insets.top + 8, paddingBottom: 24 }}
    >
      <Text style={s.title}>Your <Text style={{ color: C.lime }}>Library</Text></Text>

      <View style={s.chips}>
        {(['playlists', 'liked'] as const).map((t) => (
          <Pressable key={t} onPress={() => setTab(t)} style={[s.chip, tab === t && s.chipOn]}>
            <Ionicons name={t === 'playlists' ? 'musical-notes' : 'heart'} size={16} color={tab === t ? C.onLime : C.text} />
            <Text style={[s.chipText, tab === t && { color: C.onLime }]}>{t === 'playlists' ? 'Playlists' : 'Liked'}</Text>
          </Pressable>
        ))}
      </View>

      {tab === 'playlists' ? (
        <>
          <Text style={s.section}>My Playlists</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}>
            {PLAYLISTS.map((p) => {
              const songs = lists[p.tag] ?? [];
              return (
                <Pressable key={p.tag} style={s.pl} onPress={() => songs[0] && playSong(songs[0], songs)}>
                  <View>
                    <Image source={{ uri: songs[0]?.cover }} style={s.plCover} />
                    <View style={s.plPlay}><Ionicons name="play" size={14} color={C.text} /></View>
                  </View>
                  <Text style={s.plName} numberOfLines={1}>{p.name}</Text>
                  <Text style={s.plCount}>{songs.length} songs</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </>
      ) : (
        <>
          <Text style={s.section}>Liked Songs</Text>
          <View style={{ paddingHorizontal: 16, gap: 10 }}>
            {favorites.length === 0 && <Text style={s.empty}>Tap the heart on the player to save songs here.</Text>}
            {favorites.map((song) => (
              <SongRow key={song.id} song={song} active={current?.id === song.id} onPress={() => playSong(song, favorites)} />
            ))}
          </View>
        </>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  title: { color: C.text, fontSize: 32, fontWeight: '800', paddingHorizontal: 16 },
  chips: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, marginTop: 16 },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 10, paddingHorizontal: 16,
    borderRadius: 22, backgroundColor: C.card2, borderWidth: 1, borderColor: C.border,
  },
  chipOn: { backgroundColor: C.lime, borderColor: C.lime },
  chipText: { color: C.text, fontWeight: '600' },
  section: { color: C.text, fontSize: 20, fontWeight: '700', marginTop: 24, marginBottom: 12, paddingHorizontal: 16 },
  pl: { width: 140, backgroundColor: C.card, borderRadius: 20, padding: 8, borderWidth: 1, borderColor: C.border },
  plCover: { width: '100%', height: 124, borderRadius: 14, backgroundColor: C.card2 },
  plPlay: {
    position: 'absolute', right: 8, bottom: 8, width: 30, height: 30, borderRadius: 15,
    backgroundColor: 'rgba(0,0,0,0.55)', alignItems: 'center', justifyContent: 'center',
  },
  plName: { color: C.text, fontWeight: '600', marginTop: 8 },
  plCount: { color: C.sub, fontSize: 12, marginBottom: 4 },
  empty: { color: C.sub },
});