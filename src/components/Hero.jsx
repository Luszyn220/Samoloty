export default function Hero({ title, subtitle, ctaText, ctaLink }) {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <a href={ctaLink} className="btn">
          {ctaText}
        </a>
      </div>
    </section>
  );
}