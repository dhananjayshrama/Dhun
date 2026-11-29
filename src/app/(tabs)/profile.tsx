import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C } from '../../constants/colors';
import { useLibrary } from '../../context/LibraryContext';

export default function Profile() {
  const insets = useSafeAreaInsets();
  const { favorites, recent } = useLibrary();
  return (
    <View style={{ flex: 1, backgroundColor: C.bg, paddingTop: insets.top + 24, alignItems: 'center' }}>
      <View style={s.avatar}><Ionicons name="person" size={48} color={C.onLime} /></View>
      <Text style={s.name}>Music Lover</Text>
      <View style={s.stats}>
        <View style={s.stat}><Text style={s.num}>{favorites.length}</Text><Text style={s.lbl}>Liked</Text></View>
        <View style={s.stat}><Text style={s.num}>{recent.length}</Text><Text style={s.lbl}>Recent</Text></View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  avatar: { width: 104, height: 104, borderRadius: 52, backgroundColor: C.lime, alignItems: 'center', justifyContent: 'center' },
  name: { color: C.text, fontSize: 24, fontWeight: '700', marginTop: 14 },
  stats: { flexDirection: 'row', gap: 16, marginTop: 24 },
  stat: { backgroundColor: C.card, borderRadius: 18, paddingVertical: 16, paddingHorizontal: 32, alignItems: 'center', borderWidth: 1, borderColor: C.border },
  num: { color: C.lime, fontSize: 24, fontWeight: '800' },
  lbl: { color: C.sub, marginTop: 2 },
});