
const handler = async (m, { conn, text, command, cli }) => {
  const filePath = (text || "").trim();

  // التحقق من مسار الملف
  if (!filePath) {
    try { await m.react("❌"); } catch {}

    return m.reply(
      `*⪩ ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 | طريقة الاستخدام*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⦑ 📁 ⦒ مثال:\n` +
      `\`.${command} plugins/test.js\`\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘`
    );
  }

  if (
    filePath.includes("\0") ||
    filePath.startsWith("/") ||
    filePath.includes("\\") ||
    filePath.split("/").includes("..")
  ) {
    try { await m.react("❌"); } catch {}

    return m.reply(
      `*⪩ مسار الملف غير صالح ↯ •*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `⦑ ⚠️ ⦒ استخدم مسارًا نسبيًا داخل مجلد الإضافات.`
    );
  }

  try {
    try { await m.react("⚙️"); } catch {}

    if (!cli || typeof cli.plug !== "function") {
      throw new Error("نظام إدارة الإضافات غير متاح.");
    }

    const pluginManager = cli.plug();

    if (!pluginManager || typeof pluginManager.remove !== "function") {
      throw new Error("دالة حذف الإضافات غير متاحة.");
    }

    await pluginManager.remove(filePath);

    try { await m.react("✅"); } catch {}

    return m.reply(
      `*⪩ ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 | تم حذف الإضافة بنجاح*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⦑ 📁 ⦒ الملف ↜ ⟦ ${filePath} ⟧\n` +
      `⦑ ✅ ⦒ تمت عملية الحذف والإيقاف.\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘`
    );

  } catch (error) {
    console.error("[ALHWARY DELPLUGIN]", error);

    try { await m.react("❌"); } catch {}

    return m.reply(
      `*⪩ ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 | فشل حذف الإضافة*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⦑ ⚠️ ⦒ السبب:\n` +
      `\`${String(error?.message || error).slice(0, 1000)}\`\n\n` +
      `⦑ 📁 ⦒ الملف: ${filePath}\n` +
      `━━━━━━━━━━━━━━━━━━━━`
    );
  }
};

handler.usage = ["حذف_ملف"];
handler.command = ["حذف_ملف", "delplugin"];
handler.category = "owners";
handler.owner = true;

export default handler;
