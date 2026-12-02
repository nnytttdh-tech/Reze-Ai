
const handler = async (m, { conn, args }) => {
  try {
    const union = await (await import("meowsab")).Api.name("auralix");
    const res = await union.url("/image/matching-pp", {});

    const data = typeof res === 'string' ? JSON.parse(res) : res;
    const boy = data.data?.boy || data.boy;
    const girl = data.data?.girl || data.girl;

    if (!boy || !girl) throw new Error("مفيش صور");

    await conn.buttonV2(m.chat, {
      text: "*♛ ALHWARY MATCHING ♛*\n\n⟦ BOY 🚹 ⟧",
      footer: "♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 ♛",
      image: boy,
      buttons: [
        {
          name: "cta_url",
          buttonParamsJson: JSON.stringify({
            display_text: "♛ قــنــاة ALHWARY",
            url: "https://whatsapp.com/channel/0029Vb3UUKz3QxS3bgWmTc3x",
            merchant_url: "https://whatsapp.com/channel/0029Vb3UUKz3QxS3bgWmTc3x"
          })
        }
      ],
      newsletter: {
        name: '♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 𝐂𝐇𝐀𝐍𝐍𝐄𝐋',
        jid: '120363225356834044@newsletter'
      }
    }, { quoted: m });

    return await conn.buttonV2(m.chat, {
      text: "*♛ ALHWARY MATCHING ♛*\n\n⟦ GIRL 🚺 ⟧",
      footer: "♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 ♛",
      image: girl,
      buttons: [
        {
          name: "quick_reply",
          buttonParamsJson: JSON.stringify({
            display_text: "⟡ الـتـالـي",
            id: ".تطقيم"
          })
        }
      ],
      newsletter: {
        name: '♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 𝐂𝐇𝐀𝐍𝐍𝐄𝐋',
        jid: '120363225356834044@newsletter'
      }
    }, { quoted: m });

  } catch (e) {
    console.error("[ALHWARY MATCHING ERROR]", e);
    m.reply(
      `*『 ♛ حـدث خـطـأ ♛ 』*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⟦ ➊ ⟧ ⦂ ${e.message}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 ♛`
    );
  }
};

handler.usage = ["تطقيم"];
handler.category = "group";
handler.command = ["ماتشينج", "تطقيم"];

export default handler;
