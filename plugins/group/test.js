
const fff = async (m, { conn, text }) => {
  await conn.linkPreview(m.chat, {
    text: `♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 𝐁𝐎𝐓 𝐂𝐎𝐍𝐍𝐄𝐂𝐓𝐄𝐃 ♛`,
    url: 'https://raw.githubusercontent.com/MohamedVex/Lora-Upload1/main/uploads/1792145035204.jpg',
    height: 438,
    width: 734,
    title: "♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 ♛ | 𝐏𝐑𝐄𝐌𝐈𝐔𝐌 𝐁𝐎𝐓",
    description: "⟡ ALHWARY SYSTEM — Powered by MEOWSAB Framework."
  }, { quoted: m });
};

fff.usage = ["تست"];
fff.command = ["تست"];
fff.prefixe = false;
fff.category = "group";

export default fff;
