
const handler = async (m, { conn, text, command, cli }) => {
  const prefix = globalThis.prefix || ".";

  // استخراج النص من الرسالة أو الرسالة المقتبسة
  const quotedText =
    typeof m.quoted?.text === "string"
      ? m.quoted.text
      : "";

  const input = (text || "").trim();

  // فصل مسار الملف عن الكود
  const firstSpace = input.indexOf(" ");
  let filePath = "";
  let code = "";

  if (firstSpace !== -1) {
    filePath = input.slice(0, firstSpace).trim();
    code = input.slice(firstSpace + 1).trim();
  } else {
    filePath = input;
    code = quotedText.trim();
  }

  // التحقق من المدخلات
  if (!filePath || !code) {
    try { await m.react("❌"); } catch {}

    return m.reply(
      `*⪩ ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 | طريقة الاستخدام*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⦑ ➊ ⦒ إضافة كود مباشرة:\n` +
      `\`${prefix}${command} plugins/test.js الكود\`\n\n` +
      `⦑ ➋ ⦒ إضافة كود مقتبس:\n` +
      `رد على رسالة الكود واكتب:\n` +
      `\`${prefix}${command} plugins/test.js\`\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘`
    );
  }

  // التحقق من المسار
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

    if (!pluginManager || typeof pluginManager.add !== "function") {
      throw new Error("دالة إضافة الملفات غير متاحة.");
    }

    await pluginManager.add(filePath, code);

    try { await m.react("✅"); } catch {}

    return m.reply(
      `*⪩ ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 | تم إضافة الملف بنجاح*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⦑ 📁 ⦒ الملف ↜ ⟦ ${filePath} ⟧\n` +
      `⦑ ✅ ⦒ تمت إضافة الإضافة وتفعيلها.\n\n` +
      `━━━━━━━━━━━━━━━━━━━━\n` +
      `> ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘`
    );

  } catch (error) {
    console.error("[ALHWARY ADDPLUGIN]", error);

    try { await m.react("❌"); } catch {}

    return m.reply(
      `*⪩ ♛ 𝐀𝐋𝐇𝐖𝐀𝐑𝐘 | فشل إضافة الملف*\n` +
      `━━━━━━━━━━━━━━━━━━━━\n\n` +
      `⦑ ⚠️ ⦒ السبب:\n` +
      `\`${String(error?.message || error).slice(0, 1000)}\`\n\n` +
      `⦑ 📁 ⦒ الملف: ${filePath}\n` +
      `━━━━━━━━━━━━━━━━━━━━`
    );
  }
};

handler.usage = ["اضافة_ملف"];
handler.command = ["اضافة_ملف", "addplugin"];
handler.category = "owners";
handler.owner = true;

export default handler;
