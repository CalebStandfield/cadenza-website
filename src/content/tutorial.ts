import type { ScreenKey } from "./screens";

export type TutorialStep = {
  /** What the phone shows on this step. */
  screen: ScreenKey;
  title: string;
  body: string;
};

export const TUTORIAL_INTRO = "A quick tour of the app, one screen at a time.";

/** How long each step shows before the tour moves on. */
export const TUTORIAL_STEP_MS = 6500;

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    screen: "library",
    title: "Your library",
    body: "Sign in and connect Apple Music. Your playlists, artists, albums and songs show up in Cadenza, next to your queries and tags.",
  },
  {
    screen: "player",
    title: "Play a song",
    body: "Tap a song to play it through Apple Music. The player has a scrubber, a queue, shuffle, repeat, and Go live.",
  },
  {
    screen: "tagging",
    title: "Tag it",
    body: "Open the Tags tab in the player. Tap a tag to add it, filled means it is on the song. Tap + to make a new one, like Love-n-War.",
  },
  {
    screen: "songs",
    title: "Tags everywhere",
    body: "Every song shows its tags in your lists. Suggested tags come from an LLM, so songs you have not tagged yet still have some.",
  },
  {
    screen: "query",
    title: "Build a query",
    body: "On the Cadenza tab, drag tags in. Pick all or any, and have or don't have for each tag. The result count updates as you build.",
  },
  {
    screen: "saved-query",
    title: "Save it",
    body: "Open the results to play them, or save the query. Saved queries sit under Library, Queries and play like a playlist.",
  },
  {
    screen: "settings",
    title: "Make it yours",
    body: "You have full control. Pick light or dark, an accent color and a glass tint, choose who sees your listening, and see or delete your data any time.",
  },
  {
    screen: "search",
    title: "Search",
    body: "Search Apple Music or only your library. Results show their tags, and anything you find can be played or tagged.",
  },
  {
    screen: "assistant",
    title: "Ask the assistant",
    body: "Tap the sparkle button and ask in plain words. It can run a query, play music, or tag songs for you.",
  },
  {
    screen: "analytics",
    title: "See your stats",
    body: "Analytics shows your top songs, tags, artists and albums by day, week, month or year.",
  },
  {
    screen: "post",
    title: "Post about it",
    body: "Share a song on Social with a few words and a tag. Friends see it in their feed and can like or reply.",
  },
  {
    screen: "live",
    title: "Go live",
    body: "Go live from the media player, or from the Social screen. Friends join your session, chat, and request songs while you listen.",
  },
];
