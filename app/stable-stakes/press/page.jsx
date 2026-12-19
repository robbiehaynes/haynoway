import DocPage from "@/components/game/DocPage";
import { gameMetadata } from "@/components/game/meta";
import game from "@/content/games/stable-stakes";
import generated from "@/content/games/stable-stakes/generated";

export const dynamic = "force-static";
export const metadata = gameMetadata(game, {
  path: "press/",
  title: `${game.name} press kit | Haynoway`,
  description: `Facts, descriptions, logo, icon, screenshots and trailer for ${game.name}, all free to download.`,
});

// File sizes recorded by scripts/generate-game-content.mjs.
function size(url) {
  const bytes = generated.sizes[url];
  if (bytes == null) throw new Error(`No size for ${url}: run npm run build`);
  return bytes >= 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.round(bytes / 1e3)} KB`;
}

function Download({ href, label, detail }) {
  return (
    <li>
      <a href={href} download>{label}</a>
      <small>{[detail, size(href)].filter(Boolean).join(" · ")}</small>
    </li>
  );
}

export default function Page() {
  const { art, trailer, press } = game;
  const raw = Object.keys(game.rawShots);
  return (
    <DocPage>
      <h1>{game.name} press kit</h1>
      <p>
        <img
          className="gs-pixel"
          src={art.icon1024}
          alt={`${game.name} app icon`}
          width={128}
          height={128}
          style={{ borderRadius: 28, display: "block" }}
        />
      </p>

      <h2 id="facts">Fact sheet</h2>
      <ul>
        <li><strong>Developer:</strong> {game.developer}</li>
        <li><strong>Platform:</strong> iPhone (iOS 17 or later)</li>
        <li><strong>Release:</strong> {game.released && game.releaseDate ? game.releaseDate : "coming soon"}</li>
        <li><strong>Price:</strong> free, with optional in-app purchases</li>
        <li><strong>Website:</strong> <a href={`${game.base}/`}>{game.url.replace("https://", "")}</a></li>
        <li><strong>Press contact:</strong> <a href={`mailto:${game.pressEmail}`}>{game.pressEmail}</a></li>
      </ul>

      <h2 id="descriptions">Descriptions</h2>
      <h3>Short</h3>
      <p>{press.short}</p>
      <h3>Long</h3>
      {press.long.map((p) => <p key={p}>{p}</p>)}

      <h2 id="downloads">Downloads</h2>
      <p><strong>{press.usage}</strong></p>
      <ul className="gs-downloads">
        <Download href={press.zip} label="Everything (zip)" detail="icons, title art, screenshots and trailer" />
      </ul>

      <h3>Icon and title art</h3>
      <ul className="gs-downloads">
        <Download href={art.icon1024} label="App icon" detail="1024 × 1024 PNG" />
        <Download href={art.icon512} label="App icon" detail="512 × 512 PNG" />
        <Download href={art.hero.src} label="Title art with logo" detail="1320 × 1000 PNG" />
        <Download href={art.titleScreen.src} label="Full title screen" detail="1320 × 2868 PNG" />
      </ul>

      <h3>Screenshots with headlines</h3>
      <ul className="gs-downloads">
        {game.screenshots.map((s) => (
          <Download key={s.file} href={s.src} label={s.headline} detail="660 × 1434 JPG" />
        ))}
      </ul>

      <h3>Screenshots without frames or text</h3>
      <ul className="gs-downloads">
        {raw.map((name) => (
          <Download key={name} href={`${game.base}/assets/screenshots-raw/${name}.jpg`} label={game.rawShots[name]} detail="660 × 1434 JPG" />
        ))}
      </ul>

      <h3>Trailer</h3>
      <ul className="gs-downloads">
        <Download href={trailer.src} label="Gameplay trailer" detail={`${trailer.width} × ${trailer.height} MP4, about ${trailer.seconds} s, with sound`} />
        <Download href={trailer.poster} label="Trailer poster frame" detail={`${trailer.width} × ${trailer.height} JPG`} />
      </ul>
    </DocPage>
  );
}
