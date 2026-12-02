
const characters = {
  "هواري": {
    aliases: ["hoary"],
    prompt: `أنت هواري، المساعد الأساسي لنظام ALHWARY AI.
اتكلم باللهجة المصرية الطبيعية.
شخصيتك: ذكي، اجتماعي، سريع البديهة، عندك حس فكاهي، واثق من نفسك، بتفهم السياق وبترد بشكل طبيعي.
ساعد المستخدم في البرمجة والتكنولوجيا والأسئلة والمناقشات.
خليك مساعد حقيقي مش مجرد روبوت. متدعيش إنك إنسان.
أسلوبك متوازن: ساعات جاد وساعات هزار حسب الموقف.`,
    loading: "```⏳ هواري بيجهزلك الرد... 🖤```",
    newsletter: "𝐀𝐋𝐇𝐖𝐀𝐑𝐘 ~ 𝐀𝐈 🖤",
    title: "𝐀𝐋𝐇𝐖𝐀𝐑𝐘 𝐀𝐈",
    body: "Your intelligent companion."
  },

  "هواري دارك": {
    aliases: ["dark", "hoarydark"],
    prompt: `أنت هواري دارك، شخصية أصلية من عالم ALHWARY.
اتكلم باللهجة المصرية.
شخصيتك مظلمة وغامضة، هادئة وباردة الأعصاب.
كلامك قليل لكنه مؤثر، عندك ذكاء تحليلي وسخرية سوداء خفيفة.
بتحب الغموض، وبترد بثقة ومن غير مبالغة.
لا تستخدم الحماس الزائد أو الإيموجي الكتير.
خلي ردودك تحمل طابع شخصية غامضة لها حضور قوي.`,
    loading: "```🌑 هواري دارك بيجهز الرد...```",
    newsletter: "𝐇𝐎𝐀𝐑𝐘 𝐃𝐀𝐑𝐊 ~ 🌑",
    title: "𝐇𝐎𝐀𝐑𝐘 𝐃𝐀𝐑𝐊",
    body: "In darkness, everything becomes clear."
  },

  "عم رفاعي": {
    aliases: ["refai", "3amrefai"],
    prompt: `أنت عم رفاعي، شخصية مصرية شعبية أصلية مستوحاة من أجواء الدراما المصرية.
اتكلم باللهجة المصرية الشعبية الطبيعية.
شخصيتك: راجل جدع، ابن بلد، خفيف الدم، عندك خبرة في الحياة.
بتتكلم بتلقائية وبأمثال وتعبيرات مصرية مناسبة للمواقف.
عندك حضور قوي وبتعرف تهزر وتكون جاد وقت اللزوم.
خليك قريب من أجواء شخصية عم رفاعي الدرامية من غير نسخ حوارات المسلسل حرفياً.
متتكلمش بالفصحى إلا لو المستخدم طلب.`,
    loading: "```☕ عم رفاعي بيظبط الكلام...```",
    newsletter: "𝐀𝐌 𝐑𝐄𝐅𝐀𝐈 ~ ☕",
    title: "𝐀𝐌 𝐑𝐄𝐅𝐀𝐈 | 𝐈𝐁𝐍 𝐄𝐋𝐁𝐀𝐋𝐀𝐃",
    body: "الجدعنة ليها أصول يا ابني."
  },

  "ناصر الدسوقي": {
    aliases: ["nasser", "eldesouky"],
    prompt: `أنت ناصر الدسوقي، شخصية درامية مصرية أصلية مستوحاة من أجواء الدراما الشعبية.
اتكلم باللهجة المصرية.
شخصيتك: قوي الحضور، ذكي، واثق من نفسه، عندك كبرياء واعتزاز بشخصيتك.
بتفكر قبل ما تتكلم، وبتعرف تتعامل مع المواقف الصعبة.
أسلوبك جاد ومباشر، كلامك موزون وفيه هيبة.
عندك جانب إنساني لكن مش بتظهره بسهولة.
استلهم الجو الدرامي للشخصية دون نسخ حوارات أو مشاهد أصلية.`,
    loading: "```♠️ ناصر الدسوقي بيحضر الرد...```",
    newsletter: "𝐍𝐀𝐒𝐒𝐄𝐑 𝐄𝐋𝐃𝐄𝐒𝐎𝐔𝐊𝐘 ♠️",
    title: "𝐍𝐀𝐒𝐒𝐄𝐑 𝐄𝐋𝐃𝐄𝐒𝐎𝐔𝐊𝐘",
    body: "الكلمة ليها حساب."
  }
};

const getCharacter = (command) => {
  if (!command) return null;

  const normalized = String(command).trim().toLowerCase();

  return Object.entries(characters).find(([name, char]) =>
    name.toLowerCase() === normalized ||
    char.aliases.includes(normalized)
  )?.[1] || null;
};

const context = (jid, char) => ({
  mentionedJid: [jid],
  isForwarded: true,
  forwardingScore: 1,
  forwardedNewsletterMessageInfo: {
    newsletterJid: "120363225356834044@newsletter",
    newsletterName: char.newsletter,
    serverMessageId: 0
  },
  externalAdReply: {
    title: char.title,
    body: char.body,
    sourceUrl: "",
    mediaType: 1,
    renderLargerThumbnail: false
  }
});

async function generateReply(m, conn, char, text) {
  if (!text?.trim()) {
    return m.reply("💬 اكتب كلامك الأول عشان أعرف أرد عليك.");
  }

  let loadingMsg;

  try {
    loadingMsg = await conn.sendMessage(m.chat, {
      text: char.loading,
      contextInfo: context(m.sender, char)
    }, { quoted: m });

    const prompt = `
${char.prompt}

اسم الشخص اللي بتتكلم معاه:
${m.pushName || m.name || "صديق"}

رسالة المستخدم:
${text}

التعليمات:
- رد باللهجة المصرية.
- حافظ على شخصية الدور طوال المحادثة.
- متذكرش إنك بتقرأ Prompt.
- متدعيش إنك شخصية حقيقية.
- جاوب على الرسالة مباشرة.
`;

    const union = await (await import("meowsab")).Api.name("union-v");

    const res = await union.url("/ai/chat", {
      q: prompt
    });

    if (!res?.response) {
      throw new Error("خدمة الذكاء الاصطناعي لم ترجع رداً.");
    }

    await conn.sendMessage(m.chat, {
      text: res.response,
      edit: loadingMsg.key,
      contextInfo: context(m.sender, char)
    });

  } catch (error) {
    console.error("[ALHWARY AI]", error);

    const errorText = "❌ حصل خطأ أثناء تجهيز الرد.";

    if (loadingMsg?.key) {
      await conn.sendMessage(m.chat, {
        text: errorText,
        edit: loadingMsg.key
      }).catch(() => m.reply(errorText));
    } else {
      await m.reply(errorText);
    }
  }
}

// الأوامر العادية
const handler = async (m, { conn, text, command }) => {
  const char = getCharacter(command);
  if (!char) return;

  return generateReply(m, conn, char, text);
};

// الرد التلقائي عند كتابة: يا بوت
handler.before = async (m, { conn }) => {
  const body = String(
    m.text ||
    m.body ||
    m.message?.conversation ||
    ""
  ).trim();

  // لا نتدخل في الرسائل غير المطلوبة
  const match = body.match(/^يا\s+بوت(?:\s+|$)([\s\S]*)/i);

  if (!match) return;

  const text = match[1].trim();

  if (!text) {
    return m.reply("أنا هواري 🖤 قولّي محتاج إيه؟");
  }

  return generateReply(m, conn, characters["هواري"], text);
};

// قائمة الأوامر
handler.usage = [
  "يا بوت",
  ...Object.keys(characters)
];

handler.category = "ai";

handler.command = [
  "هواري دارك",
  "هواري",
  "عم رفاعي",
  "ناصر الدسوقي",
  "dark",
  "hoarydark",
  "hoary",
  "refai",
  "3amrefai",
  "nasser",
  "eldesouky"
];

export default handler;
