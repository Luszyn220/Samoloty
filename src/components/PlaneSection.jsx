export default function PlaneSection({ plane }) {
  const { id, title, description, specs, image, imageAlt, reverse, altBg } = plane;

  const textBlock = (
    <div className="plane-text">
      <h2>{title}</h2>
      <p>{description}</p>
      <ul className="plane-specs">
        {specs.map((spec) => (
          <li key={spec.label}>
            <strong>{spec.label}:</strong> {spec.value}
          </li>
        ))}
      </ul>
    </div>
  );

  const mediaBlock = (
    <div className={`plane-media ${reverse ? 'plane-media-first' : ''}`}>
      <img src={image} alt={imageAlt} className="plane-img" />
    </div>
  );

  return (
    <section id={id} className={`section ${altBg ? 'bg-alt' : ''}`}>
      <div className="container grid-two-columns">
        {reverse ? (
          <>
            {mediaBlock}
            {textBlock}
          </>
        ) : (
          <>
            {textBlock}
            {mediaBlock}
          </>
        )}
      </div>
    </section>
  );
}