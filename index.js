import { Client } from "meowsab";
import { subBots, subs } from "./system/sub.js";
import { api } from "./system/api.js";
import "meowsab/safe";
import "./system/database.js";
import * as baileys from "baileys";
import notifications from "./system/notifications.js";
import path from "node:path";

/* ========== Client Config ======== */

const client = new Client({
  // commands
  plugsdir: "plugins",
  prefix: [".", "!"],

  // baileys
  library: [baileys],

  // session
  sessionStorage: {
    type: "sqlite",          
    path: "./session",
  },

  // pairing code
  login: {
    method: "pair",
    number: "2‏‪01229982764‬‏",
    code: "ALHW1234",
  },

  // owners
  owners: [
    { jid: "201556853817@s.whatsapp.net", lid: "201556853817@lid" },
    { jid: "201556853817@s.whatsapp.net", lid: "201556853817@lid" },
    { jid: "201211883781@s.whatsapp.net", lid: "201211883781@lid" },
    { lid: "201211883781@lid" },
    { jid: "201556853817@s.whatsapp.net", lid: "201211883781@lid" },
    { username: "T7_14" },  
  ],

  // control settings
  settings: {
    message_owner_only: false,
    private_mode: false,
    message_group_only: false,
    no_message_baileys: false,
    from_me: false,
  },
});

/* ========== Config Info ======== */

const { config } = client;

config.info = {
  nameBot: "Al_ꞍʍⱯɹʎ ",
  title: "Al_ĤŴÃŘЎ",
  channel: {
    isForwarded: true,
    forwardingScore: 1,
    forwardedNewsletterMessageInfo: {
      newsletterJid: "@newsletter",
      newsletterName: "A̶l̶_̶H̶W̶A̶R̶Y̶",
      serverMessageId: 0,
    },
  },
  newsletter: {
    name: "A̶̶̶l̶̶̶_̶̶̶H̶̶̶W̶̶̶A̶̶̶R̶̶̶Y̶̶̶",
    jid: "@newsletter",
  },
  images: [
    "https://raw.githubusercontent.com/MohamedVex/Lora-Upload1/main/uploads/1791910619812.jpg",
    "https://raw.githubusercontent.com/MohamedVex/Lora-Upload1/main/uploads/1791910652175.jpg",
    "https://raw.githubusercontent.com/MohamedVex/Lora-Upload1/main/uploads/1791910673893.jpg",
    "https://raw.githubusercontent.com/MohamedVex/Lora-Upload1/main/uploads/1791910702904.jpg",
  ],
};

/* ========== Send the error to owner ======== */

const conn = client.sock;
const owner = client.owners?.[0]?.jid;

client.on("error", async (err) => {
  if (!conn || !owner) return;

  const errorText = String(err?.stack || err?.message || err).slice(0, 3500);

  try {
    await conn.sendMessage(owner, { text: errorText });
  } catch (e) {
    console.error("Failed to send error:", e);
  }
});

/* ========== Notification ======== */

const plugins = client.plug();
plugins.notification(notifications);
/* ========== Starting & Server ======== */

const start = async () => {
  await client.connect();
  await subBots(client);
  await subs.start()
  await api({ client, subs })
};

start().catch((err) => {
  console.error("❌ Startup error:", err.message);
});