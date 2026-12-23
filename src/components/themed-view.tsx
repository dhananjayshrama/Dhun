import { useEffect, useState } from 'react';
import { ScrollView, Pressable, Image, Text, StyleSheet } from 'react-native';
import { usePlayer } from '../context/PlayerContext';
import { getTrending } from '../services/musicApi';
import { Song } from '../types/music';
import { C } from '../constants/colors';

export default function MusicCards() {
  const [songs, setSongs] = useState<Song[]>([]);
  const { playSong, current } = usePlayer();

  useEffect(() => {
    getTrending().then(setSongs).catch(console.log);
  }, []);

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {songs.map((s) => (
        <Pressable key={s.id} style={styles.card} onPress={() => playSong(s, songs)}>
          <Image source={{ uri: s.cover }} style={styles.cover} />
          <Text style={[styles.title, current?.id === s.id && { color: C.lime }]} numberOfLines={1}>
            {s.title}
          </Text>
          <Text style={styles.artist} numberOfLines={1}>{s.artist}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { gap: 14, paddingVertical: 12 },
  card: { width: 140 },
  cover: { width: 140, height: 140, borderRadius: 16 },
  title: { color: C.text, fontWeight: '600', marginTop: 8 },
  artist: { color: C.sub, fontSize: 12 },
});