import React, { useEffect, useRef, useState } from "react";
import { HardHat } from "lucide-react";
import constructionImg from "../assets/images/villaBanner.jpg";

export default function ConstructionUpdate() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-white py-20 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div
          className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center transition-all duration-1000 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative overflow-hidden rounded-2xl shadow-xl group">
            <img
              src={constructionImg}
              alt="AMR Legacy construction progress"
              className="w-full h-[320px] md:h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#203370]/60 to-transparent" />
            <div className="absolute bottom-5 left-5 flex items-center gap-2 bg-[#d1a32c] text-white px-4 py-2 rounded-full text-sm font-semibold">
              <HardHat size={18} />
              Live Progress
            </div>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-medium text-[#203370] mb-6 leading-tight">
              Construction in Full Swing
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our project is progressing at full speed with dedicated
              craftsmanship, advanced engineering, and a commitment to timely
              delivery. Stay tuned as your dream destination takes shape.
            </p>
            <div className="mt-8 h-1 w-20 bg-[#d1a32c] rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
