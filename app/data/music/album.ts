export type MusicAlbum = {
  id: string;
  title: string;
  releaseDate: string;
  year: string;
  artist: string;
  type:
    | "mini"
    | "full"
    | "repackage"
    | "special"
    | "single"
    | "best"
    | "ost"
    | "digital";
  language: "Korean" | "Japanese" | "English" | "Other";
  tracklist: string[];
};

export const albums: MusicAlbum[] = [
  {
    id: "17-carat",
    title: "17 CARAT",
    releaseDate: "2015-05-29",
    year: "2015",
    artist: "SEVENTEEN",
    type: "mini",
    language: "Korean",
    tracklist: [
      "Shining Diamond",
      "Adore U",
      "Ah Yeah",
      "Jam Jam",
      "20",
    ],
  },
  {
    id: "boys-be",
    title: "BOYS BE",
    releaseDate: "2015-09-10",
    year: "2015",
    artist: "SEVENTEEN",
    type: "mini",
    language: "Korean",
    tracklist: [
      "Fronting",
      "Mansae",
      "When I Grow Up",
      "OMG",
      "Rock",
    ],
  },
  {
    id: "love-and-letter",
    title: "LOVE&LETTER",
    releaseDate: "2016-04-25",
    year: "2016",
    artist: "SEVENTEEN",
    type: "full",
    language: "Korean",
    tracklist: [
      "Chuck",
      "Pretty U",
      "Still Lonely",
      "Hit Song",
      "Say Yes",
      "Drift Away",
      "Adore U (Vocal Team)",
      "Mansae (Hip-Hop Team)",
      "Shining Diamond (Performance Team)",
      "Love Letter",
    ],
  },
  {
    id: "love-and-letter-repackage",
    title: "LOVE&LETTER Repackage",
    releaseDate: "2016-07-04",
    year: "2016",
    artist: "SEVENTEEN",
    type: "repackage",
    language: "Korean",
    tracklist: [
      "NO F.U.N",
      "VERY NICE",
      "Healing",
      "SIMPLE",
      "Space",
      "Chuck",
      "Pretty U",
      "Still Lonely",
      "Hit Song",
      "Say Yes",
      "Drift Away",
      "Adore U (Vocal Team)",
      "Mansae (Hip-Hop Team)",
      "Shining Diamond (Performance Team)",
      "Love Letter",
    ],
  },
  {
    id: "going-seventeen",
    title: "GOING SEVENTEEN",
    releaseDate: "2016-12-05",
    year: "2016",
    artist: "SEVENTEEN",
    type: "mini",
    language: "Korean",
    tracklist: [
      "BEAUTIFUL",
      "BOOMBOOM",
      "HIGHLIGHT",
      "Lean On Me",
      "Fast Pace",
      "Don't Listen In Secret",
      "I Don't Know",
      "Smile Flower",
    ],
  },
  {
    id: "al1",
    title: "Al1",
    releaseDate: "2017-05-22",
    year: "2017",
    artist: "SEVENTEEN",
    type: "mini",
    language: "Korean",
    tracklist: [
      "Don't Wanna Cry",
      "Habit",
      "If I",
      "Swimming Fool",
      "MY I",
      "Crazy in Love",
      "Who",
      "Check-In",
    ],
  },
  {
    id: "teen-age",
    title: "TEEN, AGE",
    releaseDate: "2017-11-06",
    year: "2017",
    artist: "SEVENTEEN",
    type: "full",
    language: "Korean",
    tracklist: [
      "Intro. 新世界",
      "CHANGE UP",
      "Without You",
      "CLAP",
      "BRING IT",
      "Lilili Yabbay",
      "TRAUMA",
      "Pinwheel",
      "Flower",
      "ROCKET",
      "Hello",
      "Campfire",
      "Outro. 未完",
    ],
  },
];
