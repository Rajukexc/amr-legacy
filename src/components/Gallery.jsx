import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import g01 from "../assets/images/banners/gallery-01.jpg";
import g02 from "../assets/images/banners/gallery-02.jpg";
import g03 from "../assets/images/banners/gallery-03.jpg";
import g04 from "../assets/images/banners/gallery-04.jpg";
import g05 from "../assets/images/banners/gallery-05.jpg";
import g06 from "../assets/images/banners/gallery-06.jpg";
import g07 from "../assets/images/banners/gallery-07.jpg";
import g08 from "../assets/images/banners/gallery-08.jpg";
import g09 from "../assets/images/banners/gallery-09.jpg";
import g10 from "../assets/images/banners/gallery-10.jpg";
import g11 from "../assets/images/banners/gallery-11.jpg";
import g12 from "../assets/images/banners/gallery-12.jpg";
import g13 from "../assets/images/banners/gallery-13.jpg";
import g14 from "../assets/images/banners/gallery-14.jpg";

const galleryImages = [
  { src: g01, title: "AMR Legacy Villas" },
  { src: g02, title: "Premium Gated Community" },
  { src: g03, title: "Luxury Villa Living" },
  { src: g04, title: "Elegant Architecture" },
  { src: g05, title: "Spacious Interiors" },
  { src: g06, title: "Modern Design" },
  { src: g07, title: "Landscaped Greens" },
  { src: g08, title: "Clubhouse Lifestyle" },
  { src: g09, title: "Family Living" },
  { src: g10, title: "Thoughtful Planning" },
  { src: g11, title: "Premium Amenities" },
  { src: g12, title: "Peaceful Surroundings" },
  { src: g13, title: "Villa Exteriors" },
  { src: g14, title: "AMR Legacy Experience" },
];

const bentoSpans = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-2",
  "md:col-span-2",
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % galleryImages.length);
  const goPrev = () =>
    setActiveIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % galleryImages.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === 0 ? galleryImages.length - 1 : prev - 1
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex]);

  return (
    <section className="w-full bg-gray-50 py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center mb-14">
          <span className="inline-block px-5 py-2 rounded-full border-2 border-[#d1a32c] text-[#d1a32c] font-semibold text-sm tracking-wide mb-5">
            Gallery
          </span>
          <h2 className="text-3xl md:text-4xl font-medium text-[#203370] mb-4">
            Construction in Full Swing
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our project is progressing at full speed with dedicated craftsmanship,
            advanced engineering, and a commitment to timely delivery. Stay tuned
            as your dream destination takes shape.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 auto-rows-[200px] md:auto-rows-[220px]">
          {galleryImages.map((item, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={`group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1 ${bentoSpans[i] || ""} ${i === 0 ? "min-h-[280px] md:min-h-full" : ""}`}
              aria-label={`View ${item.title}`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#203370]/80 via-[#203370]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col items-center justify-end pb-5 px-4">
                <div className="w-11 h-11 rounded-full bg-[#d1a32c] flex items-center justify-center mb-2 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                  <ZoomIn size={20} className="text-white" />
                </div>
                <span className="text-white text-sm font-medium text-center">
                  {item.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/92 flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="absolute top-5 right-5 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition"
            aria-label="Close"
          >
            <X size={24} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="absolute left-4 md:left-8 w-12 h-12 rounded-full bg-white/10 hover:bg-[#d1a32c] text-white flex items-center justify-center transition"
            aria-label="Previous"
          >
            <ChevronLeft size={28} />
          </button>

          <div
            className="max-w-5xl w-full text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryImages[activeIndex].src}
              alt={galleryImages[activeIndex].title}
              className="w-full max-h-[75vh] object-contain rounded-xl shadow-2xl mx-auto"
            />
            <p className="text-white font-medium mt-4 text-lg">
              {galleryImages[activeIndex].title}
            </p>
            <p className="text-white/60 text-sm mt-1">
              {activeIndex + 1} / {galleryImages.length}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="absolute right-4 md:right-8 w-12 h-12 rounded-full bg-white/10 hover:bg-[#d1a32c] text-white flex items-center justify-center transition"
            aria-label="Next"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </section>
  );
}
