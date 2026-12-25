
export type MusicSong = {
  id: string;
  title: string;
  releaseDate: string;
  album: string;
  artist: string;
  type: "group" | "unit" | "solo" | "collaboration" | "ost";
  language: "Korean" | "Japanese" | "English" | "Other";
  mainGenre: string;
  subGenres: string[];
  era: string;
};

export const songs: MusicSong[] = [
  // =====================================
  // 2015 — DEBUT ERA
  // =====================================

  {
    id: "shining-diamond",
    title: "Shining Diamond",
    releaseDate: "2015-05-29",
    album: "17 CARAT",
    artist: "SEVENTEEN",
    type: "group",
    language: "Korean",
    mainGenre: "Dance-Pop",
    subGenres: ["EDM", "Hip-Hop"],
    era: "2015",
  },
  {
    id: "adore-u",
    title: "Adore U",
    releaseDate: "2015-05-29",
    album: "17 CARAT",
    artist: "SEVENTEEN",
    type: "group",
    language: "Korean",
    mainGenre: "Funk",
    subGenres: ["Pop", "Dance"],
    era: "2015",
  },
  {
    id: "ah-yeah",
    title: "Ah Yeah",
    releaseDate: "2015-05-29",
    album: "17 CARAT",
    artist: "Hip-Hop Team",
    type: "unit",
    language: "Korean",
    mainGenre: "Hip-Hop",
    subGenres: ["Rap"],
    era: "2015",
  },
  {
    id: "jam-jam",
    title: "Jam Jam",
    releaseDate: "2015-05-29",
    album: "17 CARAT",
    artist: "Performance Team",
    type: "unit",
    language: "Korean",
    mainGenre: "Dance",
    subGenres: ["Electronic", "Pop"],
    era: "2015",
  },
  {
    id: "20",
    title: "20",
    releaseDate: "2015-05-29",
    album: "17 CARAT",
    artist: "Vocal Team",
    type: "unit",
    language: "Korean",
    mainGenre: "Pop",
    subGenres: ["R&B", "Acoustic"],
    era: "2015",
  },
];
