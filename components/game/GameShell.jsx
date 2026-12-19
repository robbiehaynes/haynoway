import DevHeader from "@/components/DevHeader";
import DevFooter from "@/components/DevFooter";
import "./game.css";

const cssVars = (p) => ({
  "--gs-turf": p.turf,
  "--gs-turf-dark": p.turfDark,
  "--gs-panel": p.panel,
  "--gs-panel-line": p.panelLine,
  "--gs-panel-edge": p.panelEdge,
  "--gs-ink": p.ink,
  "--gs-cream": p.cream,
  "--gs-orange": p.orange,
  "--gs-orange-dark": p.orangeDark,
  "--gs-orange-light": p.orangeLight,
  "--gs-gold": p.gold,
  "--gs-sky": p.sky,
  "--gs-good": p.good,
  "--gs-bad": p.bad,
});

// The site's own header and footer around a game section.
export default function GameShell({ game, pixelFontClass, children }) {
  return (
    <>
      <a className="gs-skip" href="#game-content">Skip to content</a>
      <DevHeader />
      <div className={`gs ${pixelFontClass}`} style={cssVars(game.palette)}>
        <div id="game-content">{children}</div>
        <SectionFooter game={game} />
      </div>
      <DevFooter />
    </>
  );
}

function SectionFooter({ game }) {
  const b = game.base;
  return (
    <footer className="gs-footer">
      <div className="gs-wrap">
        <div className="gs-panel">
          <nav aria-label={`${game.name} pages`} className="gs-px">
            <a href={`${b}/`}>{game.name}</a>
            <a href={`${b}/privacy/`}>Privacy</a>
            <a href={`${b}/support/`}>Support</a>
            <a href={`${b}/terms/`}>Terms</a>
            <a href={`${b}/press/`}>Press kit</a>
          </nav>
          <p>{game.fictionNote}</p>
          <p>{game.affiliationNote}</p>
          <p>© {new Date().getFullYear()} {game.developer}</p>
        </div>
      </div>
    </footer>
  );
}
