
const notif_ = async (ctx, { m, conn }) => {
  const senderJid = m?.jid ?? "201556853817";
  const senderNumber = senderJid ? senderJid.split("@")[0] : "201556853817";

  const quoted = {
    key: {
      participant: "867051314767696@bot",
      remoteJid: "status@broadcast",
      fromMe: false,
    },
    message: {
      contactMessage: {
        displayName: "『 ALHWARY 』 ",
        verifiedName: "『 ALHWARY 』 ",
        vcard: `BEGIN:VCARD\nVERSION:3.0\nFN:ALHWARY SYSTEM\nitem1.TEL;waid=${senderNumber}:${senderNumber}\nEND:VCARD`,
      },
    },
    participant: "867051314767696@bot",
  };

  const footer =
    `\n\n╭━━━━━━━━━━━━━━╮\n` +
    `   𓆩 ALHWARY SYSTEM 𓆪\n` +
    `╰━━━━━━━━━━━━━━╯`;

  const captions = {
    admin:
      `『 ⚠️ 』 الأمـر ده للأدمـن فـقـط\n` +
      `━━━━━━━━━━━━━━━━━━\n\n` +
      `▸ استخدم الأمر وأنت أدمن في الجروب.\n` +
      footer,

    owner:
      `『 🔒 』 الأمـر ده للمطورين فـقـط\n` +
      `━━━━━━━━━━━━━━━━━━\n\n` +
      `▸ الصلاحية دي مخصصة لمطور البوت.\n` +
      footer,

    group:
      `『 👥 』 الأمـر ده للجروبات فـقـط\n` +
      `━━━━━━━━━━━━━━━━━━\n\n` +
      `▸ استخدم الأمر داخل جروب.\n` +
      footer,

    private:
      `『 💬 』 الأمـر ده للخاص فـقـط\n` +
      `━━━━━━━━━━━━━━━━━━\n\n` +
      `▸ استخدم الأمر في المحادثات الخاصة.\n` +
      footer,

    botAdmin:
      `『 🤖 』 البـوت لازم يـكـون أدمن\n` +
      `━━━━━━━━━━━━━━━━━━\n\n` +
      `▸ ارفع البوت أدمن الأول وجرب تاني.\n` +
      footer,

    cooldown:
      `『 ⏳ 』 استنى شوية قبل الاستخدام\n` +
      `━━━━━━━━━━━━━━━━━━\n\n` +
      `▸ الأمر في وقت تهدئة.\n` +
      `▸ الوقت المتبقي: {TIME}\n` +
      footer,

    disabled:
      `『 🚫 』 الأمـر مـتـعـطـل\n` +
      `━━━━━━━━━━━━━━━━━━\n\n` +
      `▸ الأمر ده متوقف مؤقتًا.\n` +
      footer,

    exclusive:
      `『 🔄 』 الأمـر مـشـغـول حـالـيـًا\n` +
      `━━━━━━━━━━━━━━━━━━\n\n` +
      `▸ فيه عملية تانية بتستخدم الأمر.\n` +
      `▸ استنى شوية وجرب تاني.\n` +
      footer,
  };

  const sendWarning = async (caption) => {
    return conn.docThumb(
      m.chat,
      {
        image:
          "https://i.pinimg.com/736x/1d/a1/78/1da178ed0a9d4db426ae0982324071e8.jpg",
        size: 1024000,
        fileName: "ALHWARY-SYSTEM-WARNING",
        caption,
      },
      quoted
    );
  };

  ctx.admin(() => sendWarning(captions.admin));
  ctx.owner(() => sendWarning(captions.owner));
  ctx.group(() => sendWarning(captions.group));
  ctx.private(() => sendWarning(captions.private));
  ctx.botAdmin(() => sendWarning(captions.botAdmin));
  ctx.exclusive(() => sendWarning(captions.exclusive));

  ctx.cooldown((remaining) => {
    const secs = Math.ceil(remaining / 1000);
    const minutes = (secs / 60).toFixed(1);

    return sendWarning(
      captions.cooldown.replace(
        "{TIME}",
        `${minutes} دقيقة`
      )
    );
  });

  ctx.disabled(() => sendWarning(captions.disabled));
};

export default notif_;
