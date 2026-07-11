"use client";

import PrimaryButton from "./PrimaryButton";
import { brandData } from "@/data/site-data";

interface GoogleMapProps {
  embedUrl?: string;
  directionsUrl?: string;
  className?: string;
}

export default function GoogleMap({
  embedUrl,
  directionsUrl,
  className = "",
}: GoogleMapProps) {
  const mapSrc = embedUrl || brandData.mapEmbedUrl;
  const dirUrl = directionsUrl || brandData.mapDirectionsUrl;

  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      {/* Map container with colored border glow */}
      <div
        className="relative rounded-2xl overflow-hidden h-[300px] md:h-[400px] group"
        style={{ border: "1px solid rgba(212,175,55,0.2)" }}
      >
        {/* Subtle glow behind map */}
        <div
          className="absolute -inset-1 rounded-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none"
          style={{
            background: "radial-gradient(circle at center, rgba(212,175,55,0.1) 0%, transparent 70%)",
            filter: "blur(10px)",
          }}
        />
        <iframe
          src={mapSrc}
          width="100%"
          height="100%"
          style={{ border: 0, filter: "brightness(0.85) contrast(1.1) saturate(0.8)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Hotel Himalayan Location - Jolly Grant, Dehradun"
          className="w-full h-full relative z-10"
        />
      </div>

      {/* Directions button */}
      <div className="flex justify-center">
        <PrimaryButton href={dirUrl} target="_blank" rel="noopener noreferrer">
          Get Directions
        </PrimaryButton>
      </div>
    </div>
  );
}