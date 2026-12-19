// The coming-soon / out-now promo page for a game. All content comes from the game's data.

const shotSrc = (game, name) => `${game.base}/assets/screenshots-raw/${name}.jpg`;

function Shot({ game, name, eager = false }) {
  return (
    <img
      className="gs-shot gs-pixel"
      src={shotSrc(game, name)}
      alt={game.rawShots[name]}
      width={game.shotSize.width / game.art.unit}
      height={game.shotSize.height / game.art.unit}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

function StoreCta({ game }) {
  if (game.released && game.appStoreUrl) {
    // At launch: Apple's official, unaltered badge from its marketing guidelines site.
    return (
      <a href={game.appStoreUrl}>
        <img src={`${game.base}/assets/app-store-badge.svg`} alt="Download on the App Store" width="160" height="54" />
      </a>
    );
  }
  return <p className="gs-cta gs-px">Coming soon on the App Store</p>;
}

export default function PromoPage({ game }) {
  const { hero } = game.art;
  const t = game.trailer;
  return (
    <>
      {/* 1. Hero */}
      <section aria-labelledby="gs-hero-title" className="gs-section" style={{ paddingTop: 12 }}>
        <div className="gs-hero">
          <img
            className="gs-pixel"
            src={hero.src}
            alt={hero.alt}
            width={hero.width / game.art.unit}
            height={Math.round(hero.height / game.art.unit)}
            fetchPriority="high"
          />
        </div>
        <div className="gs-wrap" style={{ textAlign: "center" }}>
          <h1 id="gs-hero-title" className="gs-px" style={{ position: "absolute", left: -9999 }}>{game.name}</h1>
          <p className="gs-badge gs-px">{game.released ? "Out now on iPhone" : "Coming soon to iPhone"}</p>
          <div className="gs-panel" style={{ maxWidth: 560, margin: "16px auto 0" }}>
            <p className="gs-px" style={{ fontSize: 22, lineHeight: 1.3, margin: "0 0 16px" }}>{game.pitch}</p>
            <StoreCta game={game} />
          </div>
        </div>
      </section>

      {/* 2. Trailer */}
      <section aria-labelledby="gs-trailer-title" className="gs-section">
        <div className="gs-wrap">
          <div className="gs-trailer">
            <div className="gs-phone">
              <video
                controls
                playsInline
                preload="none"
                poster={t.poster}
                width={t.width / 2}
                height={t.height / 2}
                aria-describedby="gs-trailer-summary"
              >
                <source src={t.src} type="video/mp4" />
                <a href={t.src}>Download the trailer (MP4)</a>
              </video>
            </div>
            <div className="gs-panel">
              <h2 id="gs-trailer-title" className="gs-h2 gs-px">Watch the trailer</h2>
              <div id="gs-trailer-summary">
                <p style={{ marginTop: 0 }}>{t.summary[0]}</p>
                <ul style={{ paddingLeft: 20, listStyle: "disc", margin: 0 }}>
                  {t.summary.slice(1).map((line) => <li key={line} style={{ margin: "4px 0" }}>{line}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Features */}
      <section aria-labelledby="gs-features-title" className="gs-section">
        <div className="gs-wrap">
          <h2 id="gs-features-title" className="gs-h2 gs-h2--onturf gs-px">What you do</h2>
          <div className="gs-features">
            {game.features.map((f) => (
              <article key={f.title} className="gs-panel gs-feature">
                <h3 className="gs-px">{f.title}</h3>
                <p>{f.text}</p>
                <div className="gs-feature-shots">
                  <Shot game={game} name={f.shot} />
                  {f.shot2 ? <Shot game={game} name={f.shot2} /> : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Screenshot gallery */}
      <section aria-labelledby="gs-gallery-title" className="gs-section">
        <div className="gs-wrap">
          <h2 id="gs-gallery-title" className="gs-h2 gs-h2--onturf gs-px">Screenshots</h2>
          <ul className="gs-gallery" tabIndex={0} aria-label="Screenshots, scroll sideways for more">
            {game.screenshots.map((s) => (
              <li key={s.file}>
                <img
                  className="gs-shot gs-pixel"
                  src={s.src}
                  alt={s.headline}
                  width={game.shotSize.width / game.art.unit}
                  height={game.shotSize.height / game.art.unit}
                  loading="lazy"
                  decoding="async"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Facts */}
      <section aria-labelledby="gs-facts-title" className="gs-section">
        <div className="gs-wrap">
          <div className="gs-panel">
            <h2 id="gs-facts-title" className="gs-h2 gs-px">The facts</h2>
            <ul className="gs-facts">
              {game.facts.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
