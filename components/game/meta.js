// Page metadata for a game section. `path` is relative to the section, e.g. "privacy/".
export function gameMetadata(game, { path = "", title, description }) {
  const url = `${game.base}/${path}`;
  const t = title ?? game.title;
  const d = description ?? game.description;
  const image = { url: game.art.og.src, width: game.art.og.width, height: game.art.og.height,
    alt: `${game.name}: ${game.tagline}` };
  return {
    metadataBase: new URL(game.site),
    title: t,
    description: d,
    alternates: { canonical: url },
    icons: {
      icon: [{ url: game.art.favicon, sizes: "32x32", type: "image/png" }],
      apple: [{ url: game.art.appleTouchIcon, sizes: "180x180" }],
    },
    openGraph: { type: "website", url, title: t, description: d, siteName: "Haynoway", locale: "en_GB", images: [image] },
    twitter: { card: "summary_large_image", title: t, description: d, images: [image] },
    // Smart App Banner (<meta name="apple-itunes-app">). Switched off until launch:
    // set game.released = true and game.appStoreId in content/games/<slug>/index.js.
    ...(game.released && game.appStoreId ? { itunes: { appId: String(game.appStoreId) } } : {}),
  };
}
