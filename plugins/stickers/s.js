
const handler = async (m, { conn, text, command, cli }) => {
  const query = (text || "").trim();

  if (!query) {
    try { await m.react("♛"); } catch {}
    return m.reply(
      `*『 ♛ طـريـقـة الاسـتـخـدام ♛ 』*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⟦ ➊ ⟧ ⦂ .${command} ↜ ⟦ ابحث واصنع حزمة ملصقات ⟧\n` +
      `⟦ ➋ ⟧ ⦂ مثال ↜ ⟦ .${command} Anime ⟧\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐥_𝐇̶𝐖̶𝐀̶𝐑̶𝐘̶ • 𝐒𝐘𝐒𝐓𝐄𝐌`
    );
  }

  try { await m.react("🔍"); } catch {}

  try {
    const union = await (await import("meowsab")).Api.name("auralix");
    const res = await union.url("/search/pinterest", { q: query });

    if (!res?.data?.status || !res?.data?.data || res.data.data.length === 0) {
      try { await m.react("❌"); } catch {}
      return m.reply(
        `*『 ♛ لم يتم العثور على نتائج ♛ 』*\n` +
        `━━━━━━━━━━━━━━━━━━━━\n\n` +
        `⟦ ➊ ⟧ ⦂ البحث ↜ ⟦ ${query} ⟧\n` +
        `⟦ ➋ ⟧ ⦂ جرّب كلمة بحث تانية\n\n` +
        `━━━━━━━━━━━━━━━━━━━━\n` +
        `> ♛ 𝐀𝐥_𝐇̶𝐖̶𝐀̶𝐑̶𝐘̶ • 𝐒𝐘𝐒𝐓𝐄𝐌`
      );
    }

    try { await m.react("🎨"); } catch {}

    const urls = res.data.data.slice(0, 10).map((item) => item.url);

    await conn.StickerPack(m.chat, {
      file: urls,
      pack: query,
      author: "ALHWARY",
      contextInfo: cli?.config?.info?.channel
    }, m);

    try { await m.react("♛"); } catch {}

  } catch (error) {
    try { await m.react("❌"); } catch {}

    m.reply(
      `*『 ♛ حـدث خـطـأ ♛ 』*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⟦ ➊ ⟧ ⦂ ${error.message}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐥_𝐇̶𝐖̶𝐀̶𝐑̶𝐘̶ • 𝐒𝐘𝐒𝐓𝐄𝐌`
    );
  }
};

handler.usage = ["حزمه"];
handler.command = ["ستيك", "استيك", "حزمه"];
handler.category = "sticker";

export default handler;
