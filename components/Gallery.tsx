"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryItems, type GalleryItem } from "@/lib/data";

const filters = [
  { id: "all", label: "Tout voir" },
  { id: "photo", label: "Affiches" },
  { id: "video", label: "Vidéos" },
] as const;

type FilterId = (typeof filters)[number]["id"];

function CardMedia({ item }: { item: GalleryItem }) {
  if (item.format === "video") {
    return (
      <span className="gallery-media gallery-media-video">
        {item.poster && (
          <Image
            src={item.poster}
            alt={item.alt}
            fill
            sizes="(min-width: 1000px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        )}
        <span className="video-badge" aria-hidden="true">
          <span className="video-play">▶</span>
          <span>{item.duration}</span>
        </span>
      </span>
    );
  }

  return (
    <span className="gallery-media gallery-media-photo">
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes="(min-width: 1000px) 33vw, (min-width: 640px) 50vw, 100vw"
      />
    </span>
  );
}

export default function Gallery() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const visible =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((i) => i.format === filter);

  // Ordre cohérent : d'abord les affiches (portrait), ensuite les vidéos (paysage).
  const groups = [
    {
      title: "Affiches d’événements & d’appels",
      description:
        "Annoncer un événement, ouvrir des candidatures, mobiliser des partenaires : des affiches lisibles en quelques secondes sur téléphone.",
      format: "photo" as const,
      items: visible.filter((i) => i.format === "photo"),
    },
    {
      title: "Vidéos",
      description:
        "Deux formats courts et montés, prêts pour la diffusion sur Facebook, TikTok et LinkedIn.",
      format: "video" as const,
      items: visible.filter((i) => i.format === "video"),
    },
  ].filter((g) => g.items.length > 0);

  return (
    <div>
      <div className="gallery-filters" role="group" aria-label="Filtrer la galerie par format">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`filter-btn${filter === f.id ? " is-active" : ""}`}
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {groups.map((group) => (
        <section className="gallery-group" key={group.title} aria-label={group.title}>
          <div className="gallery-group-head">
            <h3>{group.title}</h3>
            <p>{group.description}</p>
          </div>

          <div
            className={`gallery-grid${
              group.format === "video" ? " gallery-grid-video" : ""
            }`}
          >
            {group.items.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className="gallery-card"
                onClick={() => setSelected(item)}
                aria-label={`Voir : ${item.title}`}
              >
                <CardMedia item={item} />
                <span className="gallery-meta">
                  <span className="gallery-toprow">
                    <span className="gallery-format">{item.formatLabel}</span>
                    <span className="gallery-order" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <strong>{item.title}</strong>
                  <span>{item.network}</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      ))}

      {selected && (
        <div
          className="lightbox-backdrop"
          onClick={() => setSelected(null)}
          role="presentation"
        >
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setSelected(null)}
              aria-label="Fermer"
            >
              ×
            </button>

            {selected.format === "video" ? (
              <video
                className="lightbox-video"
                src={selected.src}
                poster={selected.poster}
                controls
                autoPlay
                playsInline
              />
            ) : (
              <div className="lightbox-image">
                <Image
                  src={selected.src}
                  alt={selected.alt}
                  fill
                  sizes="(min-width: 700px) 640px, 100vw"
                />
              </div>
            )}

            <div className="lightbox-text">
              <p className="gallery-format">
                {selected.formatLabel} · {selected.network}
                {selected.duration ? ` · ${selected.duration}` : ""}
              </p>
              <h3>{selected.title}</h3>
              <p>{selected.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
