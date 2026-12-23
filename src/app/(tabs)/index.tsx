import { useEffect, useState } from 'react';
import { ScrollView, View, Text, Image, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../../constants/colors';
import { Song } from '../../types/music';
import { getTrending, getNewReleases, getByTag } from '../../services/musicApi';
import { usePlayer } from '../../context/PlayerContext';
import { useLibrary } from '../../context/LibraryContext';
import SongRow from '../../components/SongRow';
import MyMusic from '../../components/MyMusic';

const CATS = [
  { key: 'top', label: 'Top Charts', icon: 'stats-chart', load: getTrending },
  { key: 'mood', label: 'Mood', icon: 'happy-outline', load: () => getByTag('happy') },
  { key: 'genres', label: 'Genres', icon: 'musical-notes', load: () => getByTag('pop') },
  { key: 'new', label: 'New Releases', icon: 'sparkles', load: getNewReleases },
];

export default function Home() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { playSong, current } = usePlayer();
  const { recent } = useLibrary();
  const [cat, setCat] = useState(CATS[0]);
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    cat.load().then(setSongs).catch(() => setSongs([])).finally(() => setLoading(false));
  }, [cat]);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: C.bg }}
      contentContainerStyle={{ paddingTop: insets.top + 8, paddingBottom: 24 }}
    >
      {/* top bar */}
      <View style={s.topBar}>
        <View style={s.circle}><Ionicons name="menu" size={22} color={C.text} /></View>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Pressable style={s.circle} onPress={() => router.push('/search')}>
            <Ionicons name="search" size={20} color={C.text} />
          </Pressable>
          <Pressable style={s.circle} onPress={() => router.push('/profile')}>
            <Ionicons name="person" size={20} color={C.text} />
          </Pressable>
        </View>
      </View>

      {/* hero (put your own image inside this gradient if you like) */}
      <LinearGradient colors={['#2C5A12', '#12200C', C.bg]} start={{ x: 1, y: 0 }} end={{ x: 0, y: 1 }} style={s.hero}>
        <Ionicons name="headset" size={150} color="rgba(215,247,91,0.18)" style={s.heroIcon} />
        <Text style={s.heroTitle}>Discover</Text>
        <Text style={[s.heroTitle, { color: C.lime }]}>New Music</Text>
        <Text style={s.heroSub}>Find your next favorite track</Text>
        <Pressable style={s.heroBtn} onPress={() => songs[0] && playSong(songs[0], songs)}>
          <Ionicons name="play" size={16} color={C.onLime} />
          <Text style={s.heroBtnText}>Explore Now</Text>
        </Pressable>
      </LinearGradient>

      {/* categories */}
      <View style={s.catRow}>
        {CATS.map((c) => {
          const on = c.key === cat.key;
          return (
            <Pressable key={c.key} style={s.cat} onPress={() => setCat(c)}>
              <View style={[s.catBox, on && { borderColor: C.lime }]}>
                <Ionicons name={c.icon as any} size={26} color={C.lime} />
              </View>
              <Text style={[s.catLabel, on && { color: C.text }]}>{c.label}</Text>
            </Pressable>
          );
        })}
      </View>

      {/* recently played */}
      {recent.length > 0 && (
        <>
          <Text style={s.section}>Recently Played</Text>
          <View style={s.list}>
            {recent.slice(0, 4).map((song) => (
              <SongRow key={song.id} song={song} active={current?.id === song.id} onPress={() => playSong(song, recent)} />
            ))}
          </View>
        </>
      )}
       <MyMusic />
      {/* music cards */}
      <Text style={s.section}>{cat.label}</Text>
      {loading ? (
        <ActivityIndicator color={C.lime} style={{ marginTop: 24 }} />
      ) : (
        <View style={s.grid}>
          {songs.slice(0, 14).map((song) => (
            <Pressable key={song.id} style={s.card} onPress={() => playSong(song, songs)}>
              <Image source={{ uri: song.cover }} style={s.cover} />
              <Text style={[s.title, current?.id === song.id && { color: C.lime }]} numberOfLines={1}>{song.title}</Text>
              <Text style={s.artist} numberOfLines={1}>{song.artist}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  topBar: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, marginBottom: 12 },
  circle: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: C.card2,
    alignItems: 'center', justifyContent: 'center',
  },
  hero: { marginHorizontal: 16, borderRadius: 28, padding: 22, minHeight: 210, overflow: 'hidden', justifyContent: 'center' },
  heroIcon: { position: 'absolute', right: -10, top: 20 },
  heroTitle: { color: C.text, fontSize: 34, fontWeight: '800', lineHeight: 38 },
  heroSub: { color: '#D0D6D0', marginTop: 8, marginBottom: 16 },
  heroBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 8, alignSelf: 'flex-start',
    backgroundColor: C.lime, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 24,
  },
  heroBtnText: { color: C.onLime, fontWeight: '700' },
  catRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, marginTop: 20 },
  cat: { alignItems: 'center', width: 78, gap: 8 },
  catBox: {
    width: 70, height: 70, borderRadius: 22, backgroundColor: C.card,
    borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center',
  },
  catLabel: { color: C.sub, fontSize: 12, fontWeight: '500' },
  section: { color: C.text, fontSize: 22, fontWeight: '700', marginTop: 26, marginBottom: 12, paddingHorizontal: 16 },
  list: { paddingHorizontal: 16, gap: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 16, rowGap: 16 },
  card: { width: '48%' },
  cover: { width: '100%', aspectRatio: 1, borderRadius: 16, backgroundColor: C.card2 },
  title: { color: C.text, fontWeight: '600', marginTop: 8 },
  artist: { color: C.sub, fontSize: 12 },
});