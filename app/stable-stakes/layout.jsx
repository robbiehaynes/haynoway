import { Pixelify_Sans } from "next/font/google";
import GameShell from "@/components/game/GameShell";
import game from "@/content/games/stable-stakes";

// Self-hosted at build time by next/font: no requests to Google from the page.
const pixel = Pixelify_Sans({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-gs-pixel" });

export default function StableStakesLayout({ children }) {
  return (
    <GameShell game={game} pixelFontClass={pixel.variable}>
      {children}
    </GameShell>
  );
}
