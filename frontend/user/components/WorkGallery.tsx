
"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type GalleryPhoto = {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  media_type: "image" | "video";
};

export default function WorkGallery({
  category,
}: {
  category: string;
}) {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPhotos() {
      setLoading(true);
      setError("");
      setActiveIndex(0);

      const supabase = createClient();

      const { data, error } = await supabase
        .from("gallery")
        .select("id, title, description, image_url, media_type")
        .eq("is_published", true)
        .eq("category", category)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Gallery loading error:", error);
        setError("Unable to load media. Please try again later.");
      } else {
        setPhotos(data ?? []);
      }

      setLoading(false);
    }

    loadPhotos();
  }, [category]);

  function showPrevious() {
    setActiveIndex((current) =>
      current === 0 ? photos.length - 1 : current - 1
    );
  }

  function showNext() {
    setActiveIndex((current) =>
      current === photos.length - 1 ? 0 : current + 1
    );
  }

  const activePhoto = photos[activeIndex];

  return (
    <section className="work-gallery-section">
      <div className="work-gallery-heading">
        <p className="work-detail-eyebrow">OUR MOMENTS</p>
        <h2>{category}</h2>
        <p>
          Moments of compassion, kindness, and hope from our activities.
        </p>
      </div>

      {loading && (
        <p className="work-gallery-message">Loading photos and videos...</p>
      )}

      {error && (
        <p className="work-gallery-message">{error}</p>
      )}

      {!loading && !error && photos.length === 0 && (
        <p className="work-gallery-message">
          Photos and videos from this activity will be displayed here soon.
        </p>
      )}

      {!loading && !error && activePhoto && (
        <div className="work-carousel">
          <div className="work-carousel-image-wrapper">
            {activePhoto.media_type === "video" ? (
              <video
                key={activePhoto.id}
                src={activePhoto.image_url}
                controls
                playsInline
                preload="metadata"
                className="work-carousel-image"
                style={{
                  objectFit: "contain",
                  backgroundColor: "#000",
                }}
              >
                Your browser does not support video playback.
              </video>
            ) : (
              <img
                key={activePhoto.id}
                src={activePhoto.image_url}
                alt={activePhoto.title}
                className="work-carousel-image"
              />
            )}

            <div
              className="work-carousel-overlay"
              style={{ pointerEvents: "none" }}
            >
              <h3>{activePhoto.title}</h3>
              {activePhoto.description && (
                <p>{activePhoto.description}</p>
              )}
            </div>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  className="work-carousel-arrow work-carousel-previous"
                  onClick={showPrevious}
                  aria-label="Previous media"
                >
                  <ChevronLeft size={28} />
                </button>

                <button
                  type="button"
                  className="work-carousel-arrow work-carousel-next"
                  onClick={showNext}
                  aria-label="Next media"
                >
                  <ChevronRight size={28} />
                </button>
              </>
            )}
          </div>

          {photos.length > 1 && (
            <div className="work-carousel-indicators">
              {photos.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  className={`work-carousel-dot ${
                    index === activeIndex ? "active" : ""
                  }`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show media ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                />
              ))}
            </div>
          )}

          <p className="work-carousel-count">
            {activeIndex + 1} / {photos.length}
          </p>
        </div>
      )}
    </section>
  );
}
