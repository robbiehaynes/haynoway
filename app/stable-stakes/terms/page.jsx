import DocPage from "@/components/game/DocPage";
import { gameMetadata } from "@/components/game/meta";
import game from "@/content/games/stable-stakes";

// Terms of use, required because the game sells an auto-renewing subscription. Never move this URL.
export const dynamic = "force-static";
export const metadata = gameMetadata(game, {
  path: "terms/",
  title: `${game.name} terms of use | Haynoway`,
  description: `Terms of use for ${game.name} for iPhone, including the Racing Club subscription.`,
});

const EULA = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

export default function Page() {
  const mail = game.supportEmail;
  return (
    <DocPage>
      <h1>{game.name} terms of use</h1>

      <h2 id="licence">Licence</h2>
      <p>
        {game.name} is licensed to you under Apple’s{" "}
        <a href={EULA}>Standard Licensed Application End User License Agreement</a>.
      </p>

      <h2 id="racing-club">The Racing Club</h2>
      <p>
        The Racing Club is an optional auto-renewing monthly subscription. It’s also sold as a one-off
        lifetime purchase. Members get:
      </p>
      <ul>
        <li>auto-scheduling of a horse’s races</li>
        <li>a discount on entry fees, travel and stud fees</li>
        <li>one elite horse when they first join</li>
      </ul>
      <p>
        Payment is charged to your Apple ID when you confirm the purchase. The subscription renews
        automatically unless you cancel it at least 24 hours before the end of the current period.
        Your account is charged for the renewal within the 24 hours before the period ends.
      </p>
      <p>
        You manage and cancel the subscription on your iPhone in <strong>Settings → your name → Subscriptions</strong>.
        Prices are shown in the app and on the App Store.
      </p>

      <h2 id="other-purchases">Other purchases</h2>
      <p>
        In-game cash packs and champion horses are consumable: they’re used up in the game.
      </p>

      <h2 id="saves">Your save</h2>
      <p>
        Your game is stored on your iPhone. Deleting the app deletes your save. You can restore a Racing
        Club purchase with <strong>restore purchases</strong> in the in-game store. Consumable purchases
        can’t be restored.
      </p>

      <h2 id="rewarded-ads">Rewarded ads</h2>
      <p>
        Ads are optional and only start when you choose to watch one. The reward is given only after
        the ad has been watched to the end.
      </p>

      <h2 id="privacy">Privacy</h2>
      <p>
        Read the <a href={`${game.base}/privacy/`}>{game.name} privacy policy</a>.
      </p>

      <h2 id="contact">Contact</h2>
      <p>
        Email <a href={`mailto:${mail}`}>{mail}</a>.
      </p>
    </DocPage>
  );
}
