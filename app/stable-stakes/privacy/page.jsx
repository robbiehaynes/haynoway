import DocPage from "@/components/game/DocPage";
import { gameMetadata } from "@/components/game/meta";
import generated from "@/content/games/stable-stakes/generated";
import game from "@/content/games/stable-stakes";

// Published word for word from content/games/stable-stakes/privacy-policy.md (via generated.js).
// This URL is linked from the App Store, AdMob and Google's consent message: never move it.
export const dynamic = "force-static";
export const metadata = gameMetadata(game, {
  path: "privacy/",
  title: `${game.name} privacy policy | Haynoway`,
  description: `What information the iPhone game ${game.name} uses, and why.`,
});

export default function Page() {
  const { title, html } = generated.pages.privacy;
  return (
    <DocPage html={html}>
      <h1>{title}</h1>
    </DocPage>
  );
}
