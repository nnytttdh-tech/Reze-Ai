
const handler = async (m, { cli, text }) => {
  const sub = globalThis.subBots;

  if (!sub || typeof sub.list !== 'function')
    return m.reply(
      `*⪩ نـظـام الـبـوتـات الـفـرعـيـة غـيـر مـتـاح ↯ •*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⦑ ➊ ⦒ ⦂ تأكد إن البوتات الفرعية متصلة\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 𝐒𝐘𝐒𝐓𝐄𝐌`
    );

  if (!text || !text.trim())
    return m.reply(
      `*⪩ طـريـقـة الاسـتـخـدام ↯ •*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⦑ ➊ ⦒ ⦂ .${handler.command[0]} ↜ ⟦ الرقم ⟧\n` +
      `⦑ ➋ ⦒ ⦂ .${handler.command[0]} ↜ ⟦ all ⟧\n` +
      `⦑ ➌ ⦒ ⦂ مثال ↜ ⟦ .${handler.command[0]} 201012345678 ⟧\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘`
    );

  const target = text.trim();
  const list = await sub.list();

  if (!list.length)
    return m.reply(
      `*⪩ لا تـوجـد بـوتـات فـرعـيـة ↯ •*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⦑ ➊ ⦒ ⦂ أضف بوتاً فرعياً أولاً\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘`
    );

  if (target.toLowerCase() === 'all') {
    let deleted = 0;

    for (const bot of list) {
      try {
        await sub.remove(bot.phone);
        deleted++;
      } catch (e) {
        console.error(`فشل حذف البوت ${bot.phone}:`, e);
      }
    }

    return m.reply(
      `*⪩ نـتـيـجـة الـحـذف ↯ •*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⦑ ➊ ⦒ ⦂ تم حذف ↜ ⟦ ${deleted} ⟧\n` +
      `⦑ ➋ ⦒ ⦂ من أصل ↜ ⟦ ${list.length} ⟧\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘`
    );
  }

  const bot = list.find(bot => bot.phone === target);

  if (!bot)
    return m.reply(
      `*⪩ لا يـوجـد بـوت فـرعـي بـهـذا الـرقـم ↯ •*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⦑ ➊ ⦒ ⦂ تأكد من الرقم ↜ ⟦ ${target} ⟧\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘`
    );

  await sub.remove(target);

  return m.reply(
    `*⪩ تـم الـحـذف بـنـجـاح ↯ •*\n` +
    `━━━━━━━━━━━━━━━━━━━━\n\n` +
    `⦑ ➊ ⦒ ⦂ الاسم ↜ ⟦ ${bot.name || "بدون اسم"} ⟧\n` +
    `⦑ ➋ ⦒ ⦂ الرقم ↜ ⟦ ${bot.phone} ⟧\n\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `> ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘`
  );
};

handler.command = ['فرعي_حذف'];
handler.owner = true;
handler.category = "subbots";

export default handler;
