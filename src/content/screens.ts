/** One app screenshot the phone can show. Files live in public/screens. */
export type ScreenDef = { src: string; alt: string };

export const SCREENS = {
  library: { src: "/screens/library.webp", alt: "Library home with playlists, artists, albums, songs, queries and tags" },
  playlists: { src: "/screens/playlists.webp", alt: "Your playlists, synced from Apple Music" },
  tags: { src: "/screens/tags.webp", alt: "Tags page, a colored card per tag with its song count" },
  metadata: { src: "/screens/metadata.webp", alt: "Suggested tags and metadata tags for UNETHICAL" },
  query: { src: "/screens/query.webp", alt: "Query builder with aggressive and Angry, 62 results" },
  live: { src: "/screens/live.webp", alt: "Live session in the player with requests, people and chat" },
  social: { src: "/screens/social.webp", alt: "Social feed with friends' posts" },
  analytics: { src: "/screens/analytics.webp", alt: "Analytics, UNETHICAL is the number one song this week" },
  connect: { src: "/screens/connect.webp", alt: "Apple Music connected, with library sync" },
} satisfies Record<string, ScreenDef>;

export type ScreenKey = keyof typeof SCREENS;
