
let handler = async (m, { conn, command }) => {
  const sub = globalThis.subBots;

  if (!sub || typeof sub.stats !== 'function')
    return m.reply(
      `*⪩ نـظـام الـبـوتـات الـفـرعـيـة غـيـر مـتـاح ↯ •*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⦑ ➊ ⦒ ⦂ تأكد إن البوتات الفرعية متصلة\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 𝐒𝐘𝐒𝐓𝐄𝐌`
    );

  const stats = await sub.stats();

  const status = stats.full ? '🔴 ممتلئ' : '🟢 متاح';

  return m.reply(
    `*⪩ إحـصـائـيـات الـبـوتـات الـفـرعـيـة ♛ ↯ •*\n` +
    `━━━━━━━━━━━━━━━━━━━━\n\n` +
    `⦑ ➊ ⦒ ⦂ الإجمالي ↜ ⟦ ${stats.total} ⟧\n` +
    `⦑ ➋ ⦒ ⦂ متصل ↜ ⟦ ${stats.connected} ⟧\n` +
    `⦑ ➌ ⦒ ⦂ متوقف ↜ ⟦ ${stats.stopped} ⟧\n` +
    `⦑ ➍ ⦒ ⦂ الرسائل ↜ ⟦ ${stats.messages} ⟧\n` +
    `⦑ ➎ ⦒ ⦂ الحد الأقصى ↜ ⟦ ${stats.max} ⟧\n` +
    `⦑ ➏ ⦒ ⦂ الحالة ↜ ⟦ ${status} ⟧\n\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `> ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘`
  );
};

handler.command = ["احصائيات_فرعي"];
handler.category = "subbots";
handler.usage = ["احصائيات_فرعي"];
handler.owner = true;

export default handler;
