import { useEffect, useState } from 'react';
import { ScrollView, Pressable, Image, Text } from 'react-native';
import { usePlayer } from '../context/PlayerContext';
import { getTrending } from '../services/musicApi';
import { Song } from '../types/music';
import { C } from '../constants/colors';

export default function MusicCards() {
  const [songs, setSongs] = useState<Song[]>([]);
  const { playSong } = usePlayer();

  // get songs
  useEffect(() => {
    getTrending().then(setSongs).catch(console.log);
  }, []);

  // show cards
  return (
    <ScrollView horizontal>
      {songs.map((s) => (
        <Pressable key={s.id} onPress={() => playSong(s, songs)} style={{ width: 140, marginRight: 12 }}>
          <Image source={{ uri: s.cover }} style={{ width: 140, height: 140, borderRadius: 16 }} />
          <Text numberOfLines={1} style={{ color: C.text }}>{s.title}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}