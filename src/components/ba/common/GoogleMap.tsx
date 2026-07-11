import PrimaryButton from "./PrimaryButton";

interface GoogleMapProps {
  embedUrl: string;
  directionsUrl: string;
  className?: string;
}

export default function GoogleMap({
  embedUrl,
  directionsUrl,
  className = "",
}: GoogleMapProps) {
  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      {/* Map iframe */}
      <div className="rounded-2xl overflow-hidden border border-dark-border h-[300px] md:h-[400px]">
        <iframe
          src={embedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Location Map"
          className="w-full h-full"
        />
      </div>

      {/* Directions link */}
      <div className="flex justify-center">
        <PrimaryButton href={directionsUrl} target="_blank" rel="noopener noreferrer">
          Get Directions
        </PrimaryButton>
      </div>
    </div>
  );
}