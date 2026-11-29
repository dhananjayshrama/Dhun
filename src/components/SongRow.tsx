import { Pressable, Image, Text, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Song } from '../types/music';
import { C } from '../constants/colors';
import { fmt } from '../utils/time';

type Props = { song: Song; onPress: () => void; active?: boolean };

export default function SongRow({ song, onPress, active }: Props) {
  return (
    <Pressable style={[styles.row, active && styles.active]} onPress={onPress}>
      <Image source={{ uri: song.cover }} style={styles.cover} />
      <View style={{ flex: 1 }}>
        <Text style={[styles.title, active && { color: C.lime }]} numberOfLines={1}>{song.title}</Text>
        <Text style={styles.artist} numberOfLines={1}>{song.artist}</Text>
        <Text style={styles.time}>{fmt(song.duration)}</Text>
      </View>
      <View style={styles.play}>
        <Ionicons name="play" size={16} color={C.text} style={{ marginLeft: 2 }} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10,
    backgroundColor: C.card, borderRadius: 18, borderWidth: 1, borderColor: C.border,
  },
  active: { borderColor: C.lime },
  cover: { width: 56, height: 56, borderRadius: 12, backgroundColor: C.card2 },
  title: { color: C.text, fontSize: 16, fontWeight: '600' },
  artist: { color: C.sub, fontSize: 13, marginTop: 1 },
  time: { color: C.sub, fontSize: 12, marginTop: 2 },
  play: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: C.card2,
    alignItems: 'center', justifyContent: 'center',
  },
});