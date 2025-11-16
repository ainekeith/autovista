import { MapPin } from "lucide-react";

const MapView = () => {
  // Soroti, Uganda coordinates
  const lat = 1.7153;
  const lng = 33.6114;
  
  const googleMapsUrl = `https://www.google.com/maps?q=${lat},${lng}&hl=en&z=14&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

  return (
    <div className="w-full h-96 rounded-lg overflow-hidden shadow-lg border border-border/50 relative">
      <iframe
        src={googleMapsUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Autovista Agency Location - Soroti, Uganda"
      />
      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg shadow-lg hover:bg-primary/90 transition-all flex items-center gap-2 font-medium text-sm"
      >
        <MapPin size={16} />
        Get Directions
      </a>
    </div>
  );
};

export default MapView;