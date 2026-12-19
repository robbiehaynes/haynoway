import DocPage from "@/components/game/DocPage";
import { gameMetadata } from "@/components/game/meta";
import generated from "@/content/games/stable-stakes/generated";
import game from "@/content/games/stable-stakes";

// From content/games/stable-stakes/support.md (via generated.js). The App Store's Support URL: never move it.
export const dynamic = "force-static";
export const metadata = gameMetadata(game, {
  path: "support/",
  title: `${game.name} support | Haynoway`,
  description: `Help and answers to common questions about ${game.name} for iPhone.`,
});

export default function Page() {
  const { title, html } = generated.pages.support;
  return (
    <DocPage html={html}>
      <h1>{title}</h1>
    </DocPage>
  );
}
