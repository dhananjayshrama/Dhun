import { Pressable, Image, Text, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { usePlayer } from '../context/PlayerContext';
import { C } from '../constants/colors';

export default function MiniPlayer() {
  const { current, isPlaying, toggle } = usePlayer();
  const router = useRouter();
  if (!current) return null;

  return (
    <Pressable style={styles.bar} onPress={() => router.push('/player')}>
      <Image source={{ uri: current.cover }} style={styles.cover} />
      <View style={{ flex: 1 }}>
        <Text style={styles.title} numberOfLines={1}>{current.title}</Text>
        <Text style={styles.artist} numberOfLines={1}>{current.artist}</Text>
      </View>
      <Pressable onPress={toggle} style={styles.btn} hitSlop={8}>
        <Ionicons name={isPlaying ? 'pause' : 'play'} size={20} color={C.onLime} />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10,
    marginHorizontal: 12, marginBottom: 8, borderRadius: 20,
    backgroundColor: C.card2, borderWidth: 1, borderColor: C.border,
  },
  cover: { width: 42, height: 42, borderRadius: 10 },
  title: { color: C.text, fontWeight: '600', fontSize: 15 },
  artist: { color: C.sub, fontSize: 12 },
  btn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: C.lime,
    alignItems: 'center', justifyContent: 'center',
  },
});