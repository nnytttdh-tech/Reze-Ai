
import os from "os";

const MENU_IMG = "https://i.ibb.co/8gJ2Tttt/file-0000000090e481f492036a33ff943e99.png";

const handler = async (m, { conn, bot, config, cli }) => {
  const b = bot || {};

  const usedRam = (process.memoryUsage().rss / 1024 / 1024).toFixed(1);
  const heapUsed = (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(1);
  const heapTotal = (process.memoryUsage().heapTotal / 1024 / 1024).toFixed(1);
  const totalRam = (os.totalmem() / 1024 / 1024 / 1024).toFixed(1);
  const freeRam = (os.freemem() / 1024 / 1024 / 1024).toFixed(1);

  const cpuList = os.cpus() || [];
  const cpuCores = cpuList.length || 1;
  const cpuModel = cpuList[0]?.model || "Unknown";
  const cpuSpeed = ((cpuList[0]?.speed || 0) / 1000).toFixed(1);

  let totalIdle = 0;
  let totalTick = 0;

  for (const cpu of cpuList) {
    for (const t in cpu.times) totalTick += cpu.times[t];
    totalIdle += cpu.times.idle;
  }

  const cpuUsage = cpuList.length
    ? (100 - (100 * totalIdle) / totalTick).toFixed(1)
    : "0.0";

  const platform = os.platform();
  const arch = os.arch();
  const hostname = os.hostname();

  const uptime = process.uptime();
  const uptimeHours = Math.floor(uptime / 3600);
  const uptimeMins = Math.floor((uptime % 3600) / 60);
  const uptimeSecs = Math.floor(uptime % 60);

  const isTermux =
    platform === "android" ||
    !!process.env.TERMUX_VERSION ||
    !!process.env.PREFIX?.includes("com.termux");

  const envName = isTermux ? "Termux" : "Hosting";

  const groups = await conn.groupFetchAllParticipating();
  const groupCount = Object.values(groups).length;

  const subBots = global.subBots;
  const subList = subBots?.list() || [];
  const subCount = subList.length;
  const subConnected = subList.filter(x => x.connected).length;

  const owners = b.owners || cli?.owners || cli?.config?.owners || [];

  const botName =
    conn.user.name ||
    b.config?.info?.nameBot ||
    cli?.config?.info?.nameBot ||
    "Al_H̶W̶A̶R̶Y̶";

  const line = "━━━━━━━━━━━━━━━━━━━━";

  const msg =
    `*『 ♛ مـعـلـومـات Al_H̶W̶A̶R̶Y̶ ♛ 』*\n` +
    `${line}\n\n` +

    `⟡ **معلومات البوت**\n` +
    `『 ◈ 』 الاسم ↜ ⟦ ${botName} ⟧\n` +
    `『 ◈ 』 مدة التشغيل ↜ ⟦ ${uptimeHours.toString().padStart(2, '0')}:${uptimeMins.toString().padStart(2, '0')}:${uptimeSecs.toString().padStart(2, '0')} ⟧\n` +
    `『 ◈ 』 البيئة ↜ ⟦ ${envName} ⟧\n\n` +

    `${line}\n` +
    `⟡ **معلومات النظام**\n` +
    `『 ◈ 』 النظام ↜ ⟦ ${platform} ${arch} ⟧\n` +
    `『 ◈ 』 الجهاز ↜ ⟦ ${hostname} ⟧\n` +
    `『 ◈ 』 المعالج ↜ ⟦ ${cpuModel.slice(0, 30)} ⟧\n` +
    `『 ◈ 』 الأنوية ↜ ⟦ ${cpuCores} @ ${cpuSpeed}GHz ⟧\n` +
    `『 ◈ 』 استخدام المعالج ↜ ⟦ ${cpuUsage}% ⟧\n\n` +

    `${line}\n` +
    `⟡ **الذاكرة العشوائية**\n` +
    `『 ◈ 』 RAM المستخدم ↜ ⟦ ${usedRam} MB ⟧\n` +
    `『 ◈ 』 RAM الكلي ↜ ⟦ ${totalRam} GB ⟧\n` +
    `『 ◈ 』 RAM المتاح ↜ ⟦ ${freeRam} GB ⟧\n` +
    `『 ◈ 』 Heap ↜ ⟦ ${heapUsed} / ${heapTotal} MB ⟧\n\n` +

    `${line}\n` +
    `⟡ **إحصائيات البوت**\n` +
    `『 ◈ 』 المجموعات ↜ ⟦ ${groupCount} ⟧\n` +
    `『 ◈ 』 البوتات الفرعية ↜ ⟦ ${subCount} ⟧\n` +
    `『 ◈ 』 المتصلة ↜ ⟦ ${subConnected} ⟧\n` +
    `『 ◈ 』 المنفصلة ↜ ⟦ ${subCount - subConnected} ⟧\n` +
    `『 ◈ 』 المالكين ↜ ⟦ ${owners.length} ⟧\n\n` +

    `${line}\n` +
    `> ♛ Al_H̶W̶A̶R̶Y̶ • SYSTEM STATUS`;

  await conn.linkPreview(
    m.chat,
    {
      text: msg,
      url: MENU_IMG,
      height: 438,
      width: 734,
      title: "Al_H̶W̶A̶R̶Y̶ | SYSTEM INFORMATION",
      description: "♛ BLACK & SILVER • WHATSAPP BOT SYSTEM",
    },
    { quoted: m }
  );
};

handler.command = ["معلومات", "info", "botinfo", "حالة"];
handler.category = "info";
handler.usage = ["معلومات"];

export default handler;
