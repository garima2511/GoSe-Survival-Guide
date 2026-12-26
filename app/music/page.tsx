"use client";

import Link from "next/link";
import { useState } from "react";
import ThemeToggle from "../ThemeToggle";
import { songs } from "../data/music/songs";
import "./music-ui.css";
import DiscographyTimeline from "./DiscographyTimeline";

export default function MusicPage() {
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [expandedAlbums, setExpandedAlbums] = useState<string[]>([
    "2015-17 CARAT",
  ]);

  // Get all available genres
  const genres = [
    "All",
    ...new Set(songs.map((song) => song.mainGenre)),
  ];

  // Search and filter songs
  const filteredSongs = songs
    .filter((song) => {
      const matchesSearch =
        song.title.toLowerCase().includes(search.toLowerCase()) ||
        song.album.toLowerCase().includes(search.toLowerCase()) ||
        song.artist.toLowerCase().includes(search.toLowerCase());

      const matchesGenre =
        selectedGenre === "All" ||
        song.mainGenre === selectedGenre ||
        song.subGenres.includes(selectedGenre);

      return matchesSearch && matchesGenre;
    })
    .sort(
      (a, b) =>
        new Date(a.releaseDate).getTime() -
        new Date(b.releaseDate).getTime()
    );

  // Get timeline years
  const years = [
    ...new Set(filteredSongs.map((song) => song.era)),
  ].sort();

  // Expand or collapse an album
  function toggleAlbum(albumKey: string) {
    setExpandedAlbums((previous) =>
      previous.includes(albumKey)
        ? previous.filter((item) => item !== albumKey)
        : [...previous, albumKey]
    );
  }

  return (
    <main
      className="
        music-page
        min-h-screen
        relative
        overflow-hidden
        p-6 md:p-8
        transition-colors
        duration-300
      "
      style={{
        background:
          "linear-gradient(to bottom right, var(--background), var(--card-background), var(--background))",
        color: "var(--foreground)",
      }}
    >
      {/* Background Effects */}

      <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">

        <div className="
          absolute top-[100px] left-[100px]
          w-[350px] h-[350px]
          rounded-full bg-[#F7CAC9]/20
          blur-[120px]
        " />

        <div className="
          absolute bottom-[120px] right-[80px]
          w-[400px] h-[400px]
          rounded-full bg-[#91A8D0]/20
          blur-[120px]
        " />

        <div className="
          absolute top-[40%] left-[45%]
          w-[250px] h-[250px]
          rounded-full bg-purple-500/10
          blur-[100px]
        " />

        <div className="absolute top-20 left-10 text-5xl opacity-10">
          💎
        </div>

        <div className="absolute top-[25%] right-[10%] text-6xl opacity-10">
          🍒
        </div>

        <div className="absolute bottom-[25%] left-[15%] text-6xl opacity-10">
          🐯
        </div>

        <div className="absolute bottom-20 right-[20%] text-5xl opacity-10">
          🍊
        </div>

        <div className="absolute top-[70%] left-[50%] text-5xl opacity-10">
          💎
        </div>

      </div>

      {/* Main Content */}

      <div className="relative z-10">

        {/* Navigation */}

        <div className="mb-10">

          <div className="flex justify-end mb-6">
            <ThemeToggle />
          </div>

          <Link
            href="/"
            className="
              inline-block mb-8
              px-5 py-2 rounded-full
              theme-card border border-[#F7CAC9]/30
              text-[#F7CAC9]
              hover:scale-105
              hover:bg-[#F7CAC9]
              hover:text-black
              transition-all duration-300
            "
          >
            ← Return to Survival HQ
          </Link>

        </div>

        {/* Page Heading */}

        <section className="text-center mb-16">

          <p className="text-[#91A8D0] font-semibold tracking-[0.3em] mb-4">
            SEVENTEEN EDITION
          </p>

          <h1 className="
            text-4xl md:text-6xl
            font-extrabold
            bg-gradient-to-r from-[#F7CAC9] to-[#91A8D0]
            bg-clip-text text-transparent
          ">
            🎵 Music Survival Guide
          </h1>

          <p className="mt-5 opacity-70 text-base md:text-lg">
            Ready for "Slipping into the diamond life" 💎
          </p>

          <p className="mt-3 text-sm opacity-60">
            From their first steps in 2015 to the diamond life that followed.
          </p>

        </section>

        {/* Music Statistics */}

        <section className="
          grid grid-cols-1 sm:grid-cols-3
          gap-4 max-w-3xl mx-auto mb-14
        ">

          <div className="
            theme-card border border-[#F7CAC9]/30
            rounded-2xl p-5 text-center
          ">
            <p className="text-3xl font-bold text-[#F7CAC9]">
              {songs.length}
            </p>
            <p className="text-sm opacity-70 mt-2">
              Songs in database
            </p>
          </div>

          <div className="
            theme-card border border-[#91A8D0]/30
            rounded-2xl p-5 text-center
          ">
            <p className="text-3xl font-bold text-[#91A8D0]">
              {new Set(songs.map((song) => song.era)).size}
            </p>
            <p className="text-sm opacity-70 mt-2">
              Music eras
            </p>
          </div>

          <div className="
            theme-card border border-purple-400/30
            rounded-2xl p-5 text-center
          ">
            <p className="text-3xl font-bold text-purple-400">
              {new Set(songs.map((song) => song.mainGenre)).size}
            </p>
            <p className="text-sm opacity-70 mt-2">
              Main genres
            </p>
          </div>

        </section>

        {/* CINEMATIC 3D DISCOGRAPHY */}

        <DiscographyTimeline songs={songs} />

        {/* Timeline Heading */}

        <section className="max-w-5xl mx-auto">

          <div className="mb-8">

            <p className="text-[#91A8D0] text-sm tracking-widest font-semibold">
              EXPLORE THEIR DISCOGRAPHY
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-2">
              💎 The Musical Timeline
            </h2>

            <p className="opacity-60 mt-2">
              Every era has a story. Let's start from the beginning.
            </p>

          </div>

          {/* Search and Genre Filter */}

          <div className="
            music-filter-panel
            theme-card border border-[#F7CAC9]/30
            rounded-2xl p-5 mb-10
            grid grid-cols-1 md:grid-cols-2 gap-4
          ">

            <div>
              <label className="block text-sm font-semibold mb-2">
                🔍 Search songs
              </label>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search song, album or artist..."
                className="
                  w-full p-3 rounded-xl
                  border border-[#F7CAC9]/40
                  bg-transparent
                  outline-none
                  focus:border-[#91A8D0]
                  transition-colors
                "
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                🎧 Filter by genre
              </label>

              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="
                  w-full p-3 rounded-xl
                  border border-[#91A8D0]/40
                  bg-[var(--card-background)]
                  outline-none
                  focus:border-[#F7CAC9]
                  transition-colors
                "
              >
                {genres.map((genre) => (
                  <option key={genre} value={genre}>
                    {genre}
                  </option>
                ))}
              </select>
            </div>

          </div>
          
        {/* GENRE EXPLORER */}

        <section className="mb-16">

            <div className="mb-6">
              <p className="text-[#91A8D0] text-sm tracking-widest font-semibold">
                FIND YOUR SOUND
              </p>

              <h2 className="text-3xl font-bold mt-2">
                🎧 Explore by Genre
              </h2>

              <p className="opacity-60 mt-2">
                Every genre has its own kind of SEVENTEEN magic.
              </p>
            
            </div>
            
            <div className="music-genre-grid">

                {genres.slice(1).map((genre) => {

                    const count = songs.filter(
                        (song) =>
                            song.mainGenre === genre ||
                            song.subGenres.includes(genre)
                    ).length;

                    return (
                        <button
                            key={genre}
                            type="button"
                            aria-pressed={selectedGenre === genre}
                            onClick={() =>
                                setSelectedGenre(
                                    selectedGenre === genre ? "All" : genre
                                )
                            }
                            className={`
                              music-genre-card
                              ${selectedGenre === genre ? "active" : ""}
                            `}
                        >

                            <span className="text-2xl">
                                🎵  
                            </span>

                            <h3 className="font-bold text-lg mt-3">
                                {genre}
                            </h3>

                            <span className="music-genre-count">
                                {count} matching tracks
                            </span>

                        </button>
                    );
                })}

            </div>

            {selectedGenre !== "All" && (
                <button
                    type="button"
                    onClick={() => setSelectedGenre("All")}
                    className="
                        mt-5 text-sm
                        text-[#91A8D0]
                        hover:text-[#F7CAC9]
                        transition-colors
                    "
                >
                    ✕ Clear genre selection
                </button>
            )}

        </section>

          {/* Timeline */}

          {filteredSongs.length === 0 ? (

            <div className="
              theme-card border border-[#F7CAC9]/30
              rounded-2xl p-10 text-center
            ">
              <p className="text-4xl mb-4">😭</p>

              <h3 className="text-xl font-bold">
                No songs found!
              </h3>

              <p className="opacity-60 mt-2">
                Even SEVENTEEN's discography has limits.
                Try another search.
              </p>
            </div>

          ) : (

            <div className="space-y-12">

              {years.map((year) => {

                const yearSongs = filteredSongs.filter(
                  (song) => song.era === year
                );

                const albums = [
                  ...new Set(yearSongs.map((song) => song.album)),
                ];

                return (

                  <section key={year}>

                    {/* Year Heading */}

                    <div className="
                      flex items-center gap-4 mb-6
                    ">

                      <h3 className="
                        music-year
                        text-4xl md:text-5xl
                        font-extrabold
                      ">
                        {year}
                      </h3>

                      <div className="h-[2px] flex-1 bg-gradient-to-r from-[#F7CAC9] to-[#91A8D0]" />

                      <span className="text-xs opacity-60">
                        {yearSongs.length} songs
                      </span>

                    </div>

                    {/* Album Sections */}

                    <div className="space-y-5">

                      {albums.map((album) => {

                        const albumSongs = yearSongs.filter(
                          (song) => song.album === album
                        );

                        const firstSong = albumSongs[0];

                        const albumKey = `${year}-${album}`;

                        const isExpanded =
                          expandedAlbums.includes(albumKey);

                        return (

                          <div
                            key={albumKey}
                            className="music-album"
                          >

                            {/* Album Header */}

                            <button
                              type="button"
                              onClick={() => toggleAlbum(albumKey)}
                              aria-expanded={isExpanded}
                              className="
                                w-full p-5 md:p-6
                                flex items-center justify-between
                                text-left gap-4
                                hover:bg-[#91A8D0]/10
                                transition-colors duration-300
                              "
                            >

                              <div>

                                <p className="
                                  text-xs tracking-widest
                                  text-[#91A8D0] font-semibold mb-2
                                ">
                                  💿 ALBUM / RELEASE
                                </p>

                                <h4 className="text-xl md:text-2xl font-bold">
                                  {album}
                                </h4>

                                <p className="text-sm opacity-60 mt-2">
                                  {new Date(
                                    firstSong.releaseDate + "T00:00:00"
                                  ).toLocaleDateString("en-GB", {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric",
                                  })}
                                  {" · "}
                                  {albumSongs.length} tracks shown
                                </p>

                              </div>

                              <span className="
                                text-2xl text-[#F7CAC9]
                                transition-transform duration-300
                              ">
                                {isExpanded ? "−" : "+"}
                              </span>

                            </button>

                            {/* Album Songs */}

                            {isExpanded && (

                              <div className="
                                border-t border-[#91A8D0]/20
                                p-4 md:p-5 space-y-3
                              ">

                                {albumSongs.map((song, index) => (

                                  <div
                                    key={song.id}
                                    className="music-track"
                                  >

                                    <div className="
                                      flex flex-col sm:flex-row
                                      sm:items-center
                                      justify-between gap-3
                                    ">

                                      <div className="flex items-start gap-3">

                                        <span className="
                                          text-sm opacity-40
                                          font-semibold mt-1
                                        ">
                                          {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <div>

                                          <h5 className="font-bold text-lg">
                                            {song.title}
                                          </h5>

                                          <p className="text-sm opacity-60 mt-1">
                                            {song.artist}
                                          </p>

                                          <p className="text-xs opacity-50 mt-1">
                                            {song.language} · {song.type}
                                          </p>

                                        </div>

                                      </div>

                                      <div className="
                                        flex flex-wrap gap-2
                                        sm:justify-end
                                      ">

                                        <span className="
                                          px-3 py-1 rounded-full
                                          bg-[#F7CAC9]/20
                                          text-[#D88991]
                                          text-xs font-semibold
                                        ">
                                          {song.mainGenre}
                                        </span>

                                        {song.subGenres.map((genre) => (

                                          <span
                                            key={genre}
                                            className="
                                              px-3 py-1 rounded-full
                                              bg-[#91A8D0]/20
                                              text-[#91A8D0]
                                              text-xs
                                            "
                                          >
                                            {genre}
                                          </span>

                                        ))}

                                      </div>

                                    </div>

                                  </div>

                                ))}

                              </div>

                            )}

                          </div>

                        );
                      })}

                    </div>

                  </section>

                );
              })}

            </div>

          )}

        </section>

        {/* Footer */}

        <footer className="
          text-center mt-20 pb-8
          border-t border-[#91A8D0]/20 pt-8
        ">

          <p className="text-2xl mb-3">
            💎 🍒 🐯 🍊
          </p>

          <p className="font-semibold">
            Once you enter the diamond life, there's no going back.
          </p>

          <p className="text-sm opacity-50 mt-2">
            Made with love for CARATs.
          </p>

        </footer>

      </div>

    </main>
  );
}
