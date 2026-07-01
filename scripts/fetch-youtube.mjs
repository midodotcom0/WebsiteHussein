import { writeFile, mkdir } from "node:fs/promises";

const channelId = "UCxik2NdZbi-_Zsi16ZBHnng";
const response = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, {
  headers: {
    "user-agent": "Mozilla/5.0 (compatible; WebsiteHussein/1.0)",
  },
});

if (!response.ok) {
  throw new Error(`YouTube feed failed: ${response.status}`);
}

const xml = await response.text();
const videos = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
  .slice(0, 12)
  .map((entry) => {
    const block = entry[1];
    const id = text(block, /<yt:videoId>(.*?)<\/yt:videoId>/);
    const title = decode(text(block, /<title>([\s\S]*?)<\/title>/));
    const link = text(block, /<link rel="alternate" href="([^"]+)"/);
    const published = text(block, /<published>(.*?)<\/published>/);
    return {
      id,
      title,
      link,
      published,
      thumbnail: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
      fallbackThumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    };
  })
  .filter((video) => video.id && video.title && video.link);

if (!videos.length) {
  throw new Error("No YouTube videos found");
}

await mkdir("data", { recursive: true });
await writeFile(
  "data/youtube-videos.json",
  `${JSON.stringify({ channelId, updatedAt: new Date().toISOString(), videos }, null, 2)}\n`,
);

function text(value, pattern) {
  return value.match(pattern)?.[1]?.trim() ?? "";
}

function decode(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}
