import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Tabs, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MiniPlayer from '../../components/MiniPlayer';
import { C } from '../../constants/colors';

const TABS: Record<string, { title: string; icon: any; href: string }> = {
  index: { title: 'Home', icon: 'home', href: '/' },
  search: { title: 'Search', icon: 'search', href: '/search' },
  library: { title: 'Library', icon: 'library', href: '/library' },
  profile: { title: 'Profile', icon: 'person', href: '/profile' },
};

function MyTabBar({ state }: any) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={{ backgroundColor: C.bg }}>
      <MiniPlayer />
      <View style={[s.bar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
        {state.routes.map((route: any, i: number) => {
          const tab = TABS[route.name];
          if (!tab) return null;
          const focused = state.index === i;

          return (
            <Pressable
              key={route.key}
              style={s.item}
              onPress={() => router.navigate(tab.href as any)}
            >
              <Ionicons name={tab.icon} size={24} color={focused ? C.lime : C.sub} />
              <Text style={[s.label, { color: focused ? C.lime : C.sub }]}>{tab.title}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <MyTabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="search" />
      <Tabs.Screen name="library" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}

const s = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: C.bg,
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingTop: 8,
  },
  item: { flex: 1, alignItems: 'center', gap: 3 },
  label: { fontSize: 11, fontWeight: '500' },
});