"use client";

import { useMemo, useRef, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";
import type { MusicSong } from "../data/music/songs";

type Album = {
  id: string;
  title: string;
  year: string;
  releaseDate: string;
  trackCount: number;
};

type DiscographyTimelineProps = {
  songs: MusicSong[];
};

export default function DiscographyTimeline({
  songs,
}: DiscographyTimelineProps) {
  const albums = useMemo(() => {
    const albumMap = new Map<string, Album>();

    songs.forEach((song) => {
      const id = `${song.era}-${song.album}`;
      const existing = albumMap.get(id);

      if (existing) {
        existing.trackCount += 1;

        if (song.releaseDate < existing.releaseDate) {
          existing.releaseDate = song.releaseDate;
        }
      } else {
        albumMap.set(id, {
          id,
          title: song.album,
          year: song.era,
          releaseDate: song.releaseDate,
          trackCount: 1,
        });
      }
    });

    return Array.from(albumMap.values()).sort(
      (a, b) =>
        new Date(a.releaseDate).getTime() -
        new Date(b.releaseDate).getTime()
    );
  }, [songs]);

  const [activeIndex, setActiveIndex] = useState(0);
  const lastMouseZone = useRef("center");

  if (albums.length === 0) {
    return null;
  }

  const selectedAlbum = albums[activeIndex];

  function moveTimeline(direction: number) {
    setActiveIndex((previous) =>
      Math.max(0, Math.min(albums.length - 1, previous + direction))
    );
  }

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const mouseX = event.clientX - bounds.left;
    const position = mouseX / bounds.width;

    let currentZone = "center";

    if (position < 0.38) {
      currentZone = "left";
    } else if (position > 0.62) {
      currentZone = "right";
    }

    // Only move once when entering a different mouse zone.
    if (currentZone !== lastMouseZone.current) {
      if (currentZone === "left") {
        moveTimeline(1);
      } else if (currentZone === "right") {
        moveTimeline(-1);
      }

      lastMouseZone.current = currentZone;
    }
  }

  function handleMouseLeave() {
    lastMouseZone.current = "center";
  }

  return (
    <section className="music-discography">
      <div className="music-discography-heading">
        <p>THE DIAMOND LIFE THROUGH THE YEARS</p>
        <h2>✦ SEVENTEEN: THE MUSICAL UNIVERSE</h2>
        <span>
          One journey. Countless memories. Thirteen voices.
        </span>
      </div>

      <div className="music-timeline-controls">
        <button
          type="button"
          onClick={() => moveTimeline(-1)}
          disabled={activeIndex === 0}
          aria-label="Previous album"
        >
          ←
        </button>

        <span>
          {String(activeIndex + 1).padStart(2, "0")}
          {" / "}
          {String(albums.length).padStart(2, "0")}
        </span>

        <button
          type="button"
          onClick={() => moveTimeline(1)}
          disabled={activeIndex === albums.length - 1}
          aria-label="Next album"
        >
          →
        </button>
      </div>

      <div
        className="music-3d-stage"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="music-3d-track">
          {albums.map((album, index) => {
            const offset = index - activeIndex;
            const distance = Math.abs(offset);

            const cardStyle = {
              "--album-offset": offset,
              "--album-depth": distance * 110,
              "--album-scale": Math.max(0.65, 1 - distance * 0.13),
              zIndex: 20 - distance,
              opacity: distance > 2 ? 0 : 1,
              pointerEvents: distance > 2 ? "none" : "auto",
            } as CSSProperties;

            return (
              <button
                key={album.id}
                type="button"
                className={`music-3d-album ${
                  index === activeIndex ? "active" : ""
                }`}
                style={cardStyle}
                onClick={() => setActiveIndex(index)}
                aria-pressed={index === activeIndex}
                aria-label={`Explore ${album.title}, ${album.year}`}
              >
                <div className="music-album-artwork">
                  <span className="music-artwork-symbol">✦</span>
                  <span className="music-artwork-title">SEVENTEEN</span>
                  <span className="music-artwork-album">
                    {album.title}
                  </span>
                  <span className="music-artwork-year">
                    {album.year}
                  </span>
                </div>

                <span className="music-3d-album-name">
                  {album.title}
                </span>

                <span className="music-3d-album-year">
                  {album.year}
                </span>
              </button>
            );
          })}
        </div>

        <div className="music-timeline-line">
          {albums.map((album, index) => (
            <button
              key={album.id}
              type="button"
              className={`music-timeline-marker ${
                index === activeIndex ? "active" : ""
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Select ${album.title}`}
              aria-pressed={index === activeIndex}
            />
          ))}
        </div>
      </div>

      <p className="music-mouse-hint">
        MOVE YOUR CURSOR LEFT OR RIGHT TO EXPLORE THE ALBUMS
      </p>

      <div className="music-selected-album">
        <p>NOW EXPLORING</p>
        <h3>{selectedAlbum.title}</h3>
        <span>
          {selectedAlbum.year}
          {" · "}
          {new Date(
            selectedAlbum.releaseDate + "T00:00:00"
          ).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
          {" · "}
          {selectedAlbum.trackCount} tracks
        </span>
      </div>
    </section>
  );
}
