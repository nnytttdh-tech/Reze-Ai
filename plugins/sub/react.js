
let handler = async (m, { conn, text, command, usedPrefix }) => {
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
      `⦑ ➊ ⦒ ⦂ .${command} ↜ ⟦ رابط_القناة | الإيموجي ⟧\n` +
      `⦑ ➋ ⦒ ⦂ مثال ↜ ⟦ .${command} https://whatsapp.com/channel/CHANNEL_CODE/220 | ❤️ ⟧\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘`
    );

  const parts = text.split('|').map(p => p.trim());
  const channelUrl = parts[0];
  const emoji = parts[1] || '❤️';

  const match = channelUrl.match(/whatsapp\.com\/channel\/([A-Za-z0-9]+)\/(\d+)/);

  if (!match)
    return m.reply(
      `*⪩ الـرابـط غـيـر صـالـح ↯ •*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⦑ ➊ ⦒ ⦂ تأكد إن الرابط بالشكل ده ↜ ⟦ https://whatsapp.com/channel/CODE/ID ⟧\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘`
    );

  const channelCode = match[1];
  const serverId = match[2];

  const subs_ = await sub.list();

  if (!subs_.length)
    return m.reply(
      `*⪩ لا تـوجـد حـسـابـات مـتـصـلـة ↯ •*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⦑ ➊ ⦒ ⦂ ضيف بوت فرعي الأول\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘`
    );

  const statusMsg = await m.reply(`⏳ جاري التفاعل بـ ${emoji} من ${subs_.length} حساب...`);

  const results = [];

  for (const bot of subs_) {
    if (bot.socket && typeof bot.socket === 'function' && bot.connected) {
      try {
        const sock = await bot.socket();
        const meta = await sock.newsletterMetadata("invite", channelCode);
        await sock.newsletterReactMessage(meta.id, serverId, emoji);
        results.push({ phone: bot.phone, success: true, channelJid: meta.id, serverId });
      } catch (err) {
        results.push({ phone: bot.phone, success: false, error: err.message });
      }
    } else {
      results.push({ phone: bot.phone, success: false, error: "not connected" });
    }
  }

  const successCount = results.filter(r => r.success).length;
  const failCount = results.length - successCount;

  let report = `*⪩ نـتـيـجـة الـتـفـاعـل ♛ ↯ •*\n`;
  report += `━━━━━━━━━━━━━━━━━━━━\n\n`;
  report += `⦑ ➊ ⦒ ⦂ القناة ↜ ⟦ ${channelCode} ⟧\n`;
  report += `⦑ ➋ ⦒ ⦂ الإيموجي ↜ ⟦ ${emoji} ⟧\n`;
  report += `⦑ ➌ ⦒ ⦂ نجح ↜ ⟦ ${successCount} ⟧\n`;
  report += `⦑ ➍ ⦒ ⦂ فشل ↜ ⟦ ${failCount} ⟧\n`;
  report += `⦑ ➎ ⦒ ⦂ الإجمالي ↜ ⟦ ${results.length} ⟧\n\n`;
  report += `*⪩ الـتـفـاصـيـل ↯ •*\n`;
  report += `━━━━━━━━━━━━━━━━━━━━\n\n`;

  for (const r of results)
    report += r.success
      ? `✅ ${r.phone || r.id}\n`
      : `❌ ${r.phone || r.id} — ${r.error}\n`;

  report += `\n━━━━━━━━━━━━━━━━━━━━\n`;
  report += `> ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘`;

  try {
    await conn.sendMessage(m.chat, { text: report, edit: statusMsg.key });
  } catch {
    await m.reply(report);
  }
};

handler.command = ["رياكت"];
handler.category = "subbots";
handler.usage = ["رياكت رابط_القناة | الإيموجي"];
handler.owner = true;

export default handler;
