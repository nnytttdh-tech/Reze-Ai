
const handler = async (m, { conn, cli, text, command }) => {

  const q = m.quoted || m;
  const mime = q.mimetype || q.msg?.mimetype || "";

  if (!/image|video|webp/.test(mime))
    return m.reply(
      `*『 ♛ لازم ترد على صورة أو فيديو ♛ 』*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⟦ ➊ ⟧ ⦂ .${command} ↜ ⟦ رد على صورة أو فيديو ⟧\n` +
      `⟦ ➋ ⟧ ⦂ .${command} اسم | مؤلف ↜ ⟦ لتحديد الاسم والمؤلف ⟧\n` +
      `⟦ ➌ ⟧ ⦂ مثال ↜ ⟦ .${command} ALHWARY | ALHWARY ⟧\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐥_𝐇̶𝐖̶𝐀̶𝐑̶𝐘̶ • 𝐒𝐘𝐒𝐓𝐄𝐌`
    );

  if (/video/.test(mime) && (q.msg?.seconds || q.seconds || 0) > 10)
    return m.reply(
      `*『 ♛ الفيديو طويل ♛ 』*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⟦ ➊ ⟧ ⦂ الفيديو لازم يكون ↜ ⟦ 10 ثواني أو أقل ⟧\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐥_𝐇̶𝐖̶𝐀̶𝐑̶𝐘̶ • 𝐒𝐘𝐒𝐓𝐄𝐌`
    );

  try {
    const buffer = await q.download();

    if (!buffer)
      return m.reply(
        `*『 ♛ فشل تحميل الملف ♛ 』*\n` +
        `━━━━━━━━━━━━━━━━━━━━\n\n` +
        `⟦ ➊ ⟧ ⦂ حاول مرة تانية\n\n` +
        `━━━━━━━━━━━━━━━━━━━━\n` +
        `> ♛ 𝐀𝐥_𝐇̶𝐖̶𝐀̶𝐑̶𝐘̶ • 𝐒𝐘𝐒𝐓𝐄𝐌`
      );

    const [pack, author] = (text || "").split("|").map(v => v.trim());

    await conn.Sticker(
      m.chat,
      {
        file: buffer,
        pack: pack || "ALHWARY",
        author: author || "𝐀𝐋𝐇𝐖𝐀𝐑𝐘",
        full: false,
      },
      { quoted: m }
    );

  } catch (e) {
    console.error("[ALHWARY STICKER ERROR]", e);

    return m.reply(
      `*『 ♛ فشل إنشاء الاستيكر ♛ 』*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⟦ ➊ ⟧ ⦂ ${e.message}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐥_𝐇̶𝐖̶𝐀̶𝐑̶𝐘̶ • 𝐒𝐘𝐒𝐓𝐄𝐌`
    );
  }
};

handler.usage = ["ستيكر"];
handler.command = ['ستيكر', 'استيكر', 's', 'لستيكر'];
handler.category = "stickers";

export default handler;
