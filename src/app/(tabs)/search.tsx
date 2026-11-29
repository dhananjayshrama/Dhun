import { useState } from 'react';
import { View, TextInput, FlatList, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../../constants/colors';
import { Song } from '../../types/music';
import { searchSongs } from '../../services/musicApi';
import { usePlayer } from '../../context/PlayerContext';
import SongRow from '../../components/SongRow';

export default function Search() {
  const insets = useSafeAreaInsets();
  const { playSong, current } = usePlayer();
  const [text, setText] = useState('');
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const run = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      setSongs(await searchSongs(text.trim()));
    } catch {
      setSongs([]);
    }
    setSearched(true);
    setLoading(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg, paddingTop: insets.top + 8 }}>
      <Text style={s.heading}>Search</Text>
      <View style={s.box}>
        <Ionicons name="search" size={18} color={C.sub} />
        <TextInput
          style={s.input}
          placeholder="Songs or artists"
          placeholderTextColor={C.sub}
          value={text}
          onChangeText={setText}
          onSubmitEditing={run}
          returnKeyType="search"
        />
      </View>
      {loading ? (
        <ActivityIndicator color={C.lime} style={{ marginTop: 24 }} />
      ) : (
        <FlatList
          data={songs}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{ padding: 16, gap: 10 }}
          ListEmptyComponent={searched ? <Text style={s.empty}>No results</Text> : undefined}
          renderItem={({ item }) => (
            <SongRow song={item} active={current?.id === item.id} onPress={() => playSong(item, songs)} />
          )}
        />
      )}
    </View>
  );
}

const s = StyleSheet.create({
  heading: { color: C.text, fontSize: 28, fontWeight: '800', paddingHorizontal: 16, marginBottom: 12 },
  box: {
    flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: 16,
    backgroundColor: C.card2, borderRadius: 16, paddingHorizontal: 14,
  },
  input: { flex: 1, color: C.text, paddingVertical: 14, fontSize: 16 },
  empty: { color: C.sub, textAlign: 'center', marginTop: 32 },
});