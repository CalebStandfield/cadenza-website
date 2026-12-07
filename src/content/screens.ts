/** One app screenshot the phone can show. Files live in public/screens. */
export type ScreenDef = { src: string; alt: string };

export const SCREENS = {
  library: { src: "/screens/library.webp", alt: "Library home with playlists, artists, albums, songs, queries and tags" },
  playlists: { src: "/screens/playlists.webp", alt: "Your playlists, synced from Apple Music" },
  songs: { src: "/screens/songs.webp", alt: "Songs list with tags under each song" },
  tags: { src: "/screens/tags.webp", alt: "Tags page, a colored card per tag with its song count" },
  player: { src: "/screens/player.webp", alt: "Now Playing showing UNETHICAL by Faouzia" },
  tagging: { src: "/screens/tagging.webp", alt: "Tags tab in the player, Love-n-War applied to UNETHICAL" },
  metadata: { src: "/screens/metadata.webp", alt: "Suggested tags and metadata tags for UNETHICAL" },
  query: { src: "/screens/query.webp", alt: "Query builder with aggressive and Angry, 62 results" },
  "saved-query": { src: "/screens/saved-query.webp", alt: "Saved query Angry gym with 62 songs" },
  search: { src: "/screens/search.webp", alt: "Search results for Faouzia with tags under each song" },
  assistant: { src: "/screens/assistant.webp", alt: "AI assistant listing the tags played most this week" },
  live: { src: "/screens/live.webp", alt: "Live session in the player with requests, people and chat" },
  post: { src: "/screens/post.webp", alt: "Social post about UNETHICAL tagged Love-n-War" },
  social: { src: "/screens/social.webp", alt: "Social feed with friends' posts" },
  analytics: { src: "/screens/analytics.webp", alt: "Analytics, UNETHICAL is the number one song this week" },
  settings: { src: "/screens/settings.webp", alt: "Appearance settings with mode, accent color and glass tint" },
  connect: { src: "/screens/connect.webp", alt: "Apple Music connected, with library sync" },
} satisfies Record<string, ScreenDef>;

export type ScreenKey = keyof typeof SCREENS;
