
import os from "os";

const handler = async (m, { conn, cli }) => {
  const txt =
    `*『 ♛ اسـتـهـلاك الـرام ♛ 』*\n` +
    `━━━━━━━━━━━━━━━━━━━━\n\n` +
    `⟦ 📥 ⟧ ⦂ الـرام المـسـتـخـدم ↜ ⟦ ${(process.memoryUsage().rss / 1024 / 1024).toFixed(1)} MB ⟧\n` +
    `⟦ 📤 ⟧ ⦂ الـرام الـمـتـاح ↜ ⟦ ${(os.freemem() / 1024 / 1024).toFixed(1)} MB ⟧\n\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `> ♛ 𝐀𝐥_𝐇̶𝐖̶𝐀̶𝐑̶𝐘̶ • 𝐒𝐘𝐒𝐓𝐄𝐌`;

  await conn.sendMessage(
    m.chat,
    {
      text: txt,
      contextInfo: cli?.config?.info?.channel,
      mentions: [m.sender],
    },
    { quoted: m }
  );
};

handler.command = ["الرام", "ram"];
handler.category = "info";
handler.usage = ["ram"];

export default handler;
