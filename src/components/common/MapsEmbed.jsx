function MapsEmbed({ title, lat, lng, className = 'property-map__placeholder' }) {
  return (
    <div className={className}>
      <iframe
        title={title}
        src={`https://maps.google.com/maps?q=${lat},${lng}&z=14&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

export default MapsEmbed;
