import oasysLogo from "../../assets/images/brand_logo.png";

/**
 * Splits a whitepaper title into a crisp navy lead and OASYS orange accent line
 * matching the reference hardcover cover hierarchy.
 */
function splitCoverTitle(title = "") {
  const words = String(title).trim().split(/\s+/);
  if (words.length <= 3) {
    return { lead: words.slice(0, 1).join(" "), accent: words.slice(1).join(" ") };
  }
  const splitAt = Math.min(3, Math.ceil(words.length / 2));
  return {
    lead: words.slice(0, splitAt).join(" "),
    accent: words.slice(splitAt).join(" "),
  };
}

/**
 * Standing hardcover OASYS whitepaper mockup with diagonal-sliced photography,
 * real full-color logo, two-tone navy/orange cover headline, navy lower band,
 * and sharp diagonal orange corner wedge.
 */
export default function WhitePaperBookCover({
  title,
  topic,
  coverImage,
  size = "card",
  bare = false,
}) {
  const { lead, accent } = splitCoverTitle(title);

  const book = (
    <div className={`wp-book wp-book--${size}`} aria-hidden="true">
      {/* Left 3D hardcover spine thickness */}
      <span className="wp-book__side" />

      <div className="wp-book__face">
        <div className="wp-book__top">
          <img src={oasysLogo} alt="" className="wp-book__logo" />
        </div>

        <h4 className="wp-book__title">
          <span className="wp-book__title-navy">{lead}</span>
          {accent && <span className="wp-book__title-orange">{accent}</span>}
        </h4>

        {/* Diagonal photographic band + deep navy lower band + orange wedge */}
        <div className="wp-book__media">
          <img
            src={coverImage}
            alt=""
            className="wp-book__img"
            loading="lazy"
            decoding="async"
          />
          <span className="wp-book__band-navy" />
          <span className="wp-book__wedge-orange" />
          <div className="wp-book__topic-wrap">
            <span className="wp-book__topic">{topic}</span>
            <span className="wp-book__topic-dash" />
          </div>
        </div>

        <span className="wp-book__spine-sheen" />
      </div>
    </div>
  );

  if (bare) {
    return <div className="wp-book-standalone">{book}</div>;
  }

  return (
    <div className="wp-showcase">
      {/* Subtle diagonal atmospheric backdrop built from the paper's own photo */}
      <div className="wp-showcase__bg" aria-hidden="true">
        <img src={coverImage} alt="" className="wp-showcase__bg-left" />
        <img src={coverImage} alt="" className="wp-showcase__bg-right" />
        <span className="wp-showcase__bg-warm" />
        <span className="wp-showcase__bg-navy" />
      </div>

      {/* Reflective studio floor plane beneath the standing book */}
      <span className="wp-showcase__floor" aria-hidden="true" />
      <span className="wp-showcase__reflection" aria-hidden="true" />

      {book}
    </div>
  );
}
