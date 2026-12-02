
const handler = async (m, { conn, text, command }) => {
  if (!text)
    return m.reply(
      `*『 ♛ طـريـقـة الاسـتـخـدام ♛ 』*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⟦ ➊ ⟧ ⦂ .${command} ↜ ⟦ رابط القناة أو كود الدعوة ⟧\n` +
      `⟦ ➋ ⟧ ⦂ مثال ↜ ⟦ .${command} https://whatsapp.com/channel/CODE ⟧\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐥_𝐇̶𝐖̶𝐀̶𝐑̶𝐘̶ • 𝐒𝐘𝐒𝐓𝐄𝐌`
    );

  try {
    const invite = text.includes("https")
      ? text.split("/").pop().split("?")[0]
      : text.trim();

    const res = await conn.newsletterMetadata("invite", invite);
    const meta = res.thread_metadata;

    const name = meta.name?.text || "غير معروف";
    const desc = meta.description?.text || "مفيش وصف";
    const subs = meta.subscribers_count || "0";
    const created = meta.creation_time
      ? new Date(parseInt(meta.creation_time) * 1000).toLocaleString("ar-EG")
      : "غير معروف";
    const status = res.state?.type || "غير معروف";
    const verify = meta.verification || "غير معروف";
    const jid = res.id;

    let msg = `*『 ♛ مـعـلـومـات الـقـنـاة ♛ 』*\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n\n`;
    msg += `⟦ ➊ ⟧ ⦂ الاسم ↜ ⟦ ${name} ⟧\n`;
    msg += `⟦ ➋ ⟧ ⦂ المشتركين ↜ ⟦ ${subs} ⟧\n`;
    msg += `⟦ ➌ ⟧ ⦂ تاريخ الإنشاء ↜ ⟦ ${created} ⟧\n`;
    msg += `⟦ ➍ ⟧ ⦂ الحالة ↜ ⟦ ${status} ⟧\n`;
    msg += `⟦ ➎ ⟧ ⦂ التوثيق ↜ ⟦ ${verify} ⟧\n\n`;
    msg += `*『 ♛ وصـف الـقـنـاة ♛ 』*\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n\n`;
    msg += `⟦ ➊ ⟧ ⦂ ${desc}\n\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `> ♛ 𝐀𝐥_𝐇̶𝐖̶𝐀̶𝐑̶𝐘̶ • 𝐒𝐘𝐒𝐓𝐄𝐌`;

    const img = meta.preview?.direct_path
      ? "https://mmg.whatsapp.net" + meta.preview.direct_path
      : null;

    return await conn.buttonV2(
      m.chat,
      {
        text: msg,
        footer: "♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 ♛",
        image: img,
        buttons: [
          {
            name: "cta_copy",
            buttonParamsJson: JSON.stringify({
              display_text: "Copy JID ♛",
              copy_code: jid,
            }),
          },
        ],
        newsletter: {
          name: "Channel",
          jid: "@newslette",
        },
      },
      { quoted: m }
    );

  } catch (e) {
    console.error("[ALHWARY CHANNEL ERROR]", e);

    m.reply(
      `*『 ♛ حـدث خـطـأ ♛ 』*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⟦ ➊ ⟧ ⦂ تأكد من صحة الرابط أو كود الدعوة\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐥_𝐇̶𝐖̶𝐀̶𝐑̶𝐘̶ • 𝐒𝐘𝐒𝐓𝐄𝐌`
    );
  }
};

handler.usage = ["قناة"];
handler.category = "group";
handler.command = ["قناة"];

export default handler;
