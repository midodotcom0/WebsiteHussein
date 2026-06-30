import { writeFile, mkdir } from "node:fs/promises";

const channel = "HusseinAhmed1983";
const url = `https://t.me/s/${channel}`;
const response = await fetch(url, {
  headers: {
    "user-agent": "Mozilla/5.0 (compatible; WebsiteHussein/1.0)",
  },
});

if (!response.ok) {
  throw new Error(`Telegram fetch failed: ${response.status}`);
}

const html = await response.text();
const posts = [...html.matchAll(/<div class="tgme_widget_message_wrap[^]*?data-post="([^"]+)"[^]*?<div class="tgme_widget_message_text[^"]*"[^>]*>([^]*?)<\/div>[^]*?<a class="tgme_widget_message_date" href="([^"]+)"/g)]
  .slice(0, 6)
  .map((match) => {
    const postId = match[1].split("/").pop();
    const text = cleanHtml(match[2]);
    return {
      id: postId,
      url: match[3],
      text: text.length > 220 ? `${text.slice(0, 220).trim()}...` : text,
    };
  })
  .filter((post) => post.text);

if (!posts.length) {
  throw new Error("No Telegram posts found");
}

await mkdir("data", { recursive: true });
await writeFile(
  "data/telegram-posts.json",
  `${JSON.stringify({ channel, updatedAt: new Date().toISOString(), posts }, null, 2)}\n`,
);

function cleanHtml(value) {
  return value
    .replace(/<br\s*\/?>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
