
const handler = async (m, { conn, cli }) => {
  const start = process.hrtime.bigint();

  await conn.sendMessage(m.chat, { text: "🏓 ALHWARY PING TEST" });

  const end = process.hrtime.bigint();
  const ping = Number(end - start) / 1e6;

  const msg =
    `*⪩ سـرعـة الـبـوت ↯ •*\n` +
    `━━━━━━━━━━━━━━━━━━━━\n\n` +
    `⦑ ⚡ ⦒ ⦂ الاسـتـجـابـة ↜ ⟦ ${ping.toFixed(2)}ms ⟧\n\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `> ⦂ 𝐀𝐥_𝐇̶𝐖̶𝐀̶𝐑̶𝐘̶ ↚ 𝐛𝐲 : 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 ╷`;

  await conn.linkPreview(
    m.chat,
    {
      text: msg,
      url: "https://i.ibb.co/8gJ2Tttt/file-0000000090e481f492036a33ff943e99.png",
      height: 438,
      width: 734,
      title:
        "♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 ♛ | 𝐏𝐑𝐄𝐌𝐈𝐔𝐌 𝐁𝐎𝐓",
      description:
        "⟡ ALHWARY SYSTEM — Measuring bot response speed with precision.",
      contextInfo: cli?.config?.info?.channel,
    },
    { quoted: m }
  );
};

handler.command = ["بنج", "ping"];
handler.category = "info";
handler.usage = ["بنج"];

export default handler;
