export type TutorialChapter = {
  title: string;
  body: string;
  /** Where the chapter starts in the video, in seconds. */
  start: number;
};

export const TUTORIAL_INTRO = "A quick tour of the app, one screen at a time.";

/** Screen recording of the app, files live in public/tutorial. */
export const TUTORIAL_VIDEO = {
  src: "/tutorial/cadenza-tutorial.mp4",
  poster: "/tutorial/poster.webp",
  label: "Screen recording of the Cadenza app, one chapter per main screen",
};

export const TUTORIAL_CHAPTERS: TutorialChapter[] = [
  {
    title: "Your library",
    body: "Your playlists, artists, albums and songs from Apple Music, next to your queries and tags. Settings and the AI assistant are one tap away on every screen.",
    start: 0,
  },
  {
    title: "Tag a song",
    body: "Open the song that is playing and go to Tags. Make a new tag, pick a color, and it goes on the song.",
    start: 13.82,
  },
  {
    title: "Search",
    body: "Your tags and recently played artists, queries, playlists and albums, all in one place.",
    start: 32.77,
  },
  {
    title: "Build a query",
    body: "On the Cadenza tab, drag tags in. Match all, any or none of them, then open the matching songs with one tap.",
    start: 42.45,
  },
  {
    title: "See your stats",
    body: "Analytics shows your top songs, tags, artists, albums and playlists by day, week, month or year.",
    start: 60.22,
  },
  {
    title: "Social",
    body: "See what friends are playing, switch to posts from people you follow, and like or comment on posts.",
    start: 77.27,
  },
];
