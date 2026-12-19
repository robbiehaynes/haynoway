import PromoPage from "@/components/game/PromoPage";
import { gameMetadata } from "@/components/game/meta";
import game from "@/content/games/stable-stakes";

export const dynamic = "force-static";
export const metadata = gameMetadata(game, {});

export default function Page() {
  return <PromoPage game={game} />;
}
