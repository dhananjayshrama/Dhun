import { Song } from '../types/music';

const CLIENT_ID = process.env.EXPO_PUBLIC_JAMENDO_ID ?? '';
const BASE = 'https://api.jamendo.com/v3.0/tracks/';

const toSong = (t: any): Song => ({
  id: String(t.id),
  title: t.name,
  artist: t.artist_name,
  cover: t.image,
  url: t.audio,
  duration: t.duration,
});

async function fetchTracks(params: Record<string, string>, limit = 30): Promise<Song[]> {
  const qs = new URLSearchParams({
    client_id: CLIENT_ID,
    format: 'json',
    limit: String(limit),
    imagesize: '300',
    audioformat: 'mp32',
    ...params,
  });
  const res = await fetch(`${BASE}?${qs.toString()}`);
  const data = await res.json();
  return (data.results ?? []).map(toSong);
}

export const getTrending = () => fetchTracks({ order: 'popularity_week' });
export const getNewReleases = () => fetchTracks({ order: 'releasedate_desc' });
export const getByTag = (tag: string, limit = 30) =>
  fetchTracks({ tags: tag, order: 'popularity_month' }, limit);
export const searchSongs = (query: string) => fetchTracks({ search: query });