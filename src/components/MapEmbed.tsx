"use client";

interface MapEmbedProps {
  className?: string;
  height?: string;
}

export default function MapEmbed({ className = "", height = "h-80" }: MapEmbedProps) {
  return (
    <div className={`relative w-full ${height} overflow-hidden ${className}`}>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2969.123456789!2d-87.687!3d41.901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDU0JzAzLjYiTiA4N8KwNDEnMTMuMiJX!5e0!3m2!1sen!2sus!4v1234567890"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Miswak Dentistry Location"
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
}
