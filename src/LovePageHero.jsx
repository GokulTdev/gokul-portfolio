
import "./LovePageHero.css";

function LovePageHero({
  eyebrow,
  title,
  subtitle,
  image,
  theme,
  className = ""
}) {
  const hearts = ["❤️", "💕", "💗", "💖", "💘", "💓", "💝","❤️", "💕", "💗", "💖", "💘", "💓", "💝"];

  const petals = ["🌸", "🌺", "🌸", "🌼", "🌸", "🌺", "🌸"];

  return (
    <section className={`love-hero ${theme || ""} ${className}`}>

      {/* LEFT CONTENT */}
      <div className="love-hero-content">

        <div className="love-hero-text">

          <span className="love-eyebrow">
            {eyebrow}
          </span>

          <h1>{title}</h1>

          <p>{subtitle}</p>

        </div>

        {/* FLOATING HEARTS */}
        <div className="love-floating-hearts">
          {hearts.map((heart, index) => (
            <span
              key={index}
              className={`floating-heart heart-${index + 1}`}
            >
              {heart}
            </span>
          ))}
        </div>

      </div>

      {/* RIGHT IMAGE */}
      <div className="love-hero-image-wrapper">

        <img
          src={image}
          alt="Love and beautiful memories"
          className="love-hero-image"
        />

        {/* FALLING PETALS */}
        <div className="love-falling-petals">
          {petals.map((petal, index) => (
            <span
              key={index}
              className={`falling-petal petal-${index + 1}`}
            >
              {petal}
            </span>
          ))}
        </div>

        {/* SHINE */}
        <div className="love-flower-shine"></div>

      </div>

    </section>
  );
}

export default LovePageHero;
