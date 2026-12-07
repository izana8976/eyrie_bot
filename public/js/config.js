/* =====================================================================
   EDIT HERE – shob text, command, price, link ekhan theke change koro (js/app.js touch korte hobe na)
   ===================================================================== */
const CONFIG = {
  name: "EYRIE",
  tagline: "One bot. Every feature.",
  heroTitle: ["Rule your server from the ", "EYRIE"],
  heroText: "Security, moderation, music, leveling and fun — all in one sleek Discord bot that works with both slash and prefix commands.",
  invite:  "https://discord.com/oauth2/authorize?client_id=1571824244961181728&permissions=8&integration_type=0&scope=bot", // <- tomar bot er Application ID boshao
  support: "https://discord.gg/NGPxzqJSU",                                                                         // <- support server link
  prefix: "!",
  stats: [["27+","Modules"],["146+","Commands"],["24/7","Uptime"],["/ & !","Slash + prefix"]],
  demo: [
    ["!antinuke on", "Antinuke enabled. Your server is protected."],
    ["!afk studying", "You’re now AFK: studying"],
    ["/play lofi beats", "Now playing: lofi beats"]
  ]
};

// icon = emoji, cmds = [command, description, usage]
const FEATURES = [
  { name:"AFK", tag:"Utility", icon:"🌙", desc:"Let people know you’re away.", points:["Custom AFK status","Auto-clear when you return"],
    cmds:[["afk","Set your AFK status","!afk <reason>"],["afklist","Show AFK members","!afklist"],["afkremove","Remove someone’s AFK","!afkremove @user"]] },
  { name:"Antinuke", tag:"Security", icon:"🛡️", desc:"Stop raids before they start.", points:["Instant kick on first violation","Auto-revert of channels, roles, bans","Whitelist for trusted users"],
    cmds:[["antinuke on","Enable protection","!antinuke on"],["antinuke off","Disable protection","!antinuke off"],["antinuke status","Show current settings","!antinuke status"],
      ["antinuke check","Diagnose permissions and hierarchy","!antinuke check"],["antinuke logchannel","Set the security log channel","!antinuke logchannel #logs"],
      ["antinuke limit","Set the trigger limit","!antinuke limit 1 10"],["antinuke punish","Choose kick, ban or strip","!antinuke punish kick"],
      ["antinuke whitelist","Add, remove or list trusted users","!antinuke whitelist add @user"],["antinuke reset","Reset all settings","!antinuke reset"]] },
  { name:"Automod", tag:"Moderation", icon:"🤖", desc:"Spam, caps and links handled.", points:["Anti-spam and anti-link","Caps and mention limits"],
    cmds:[["automod","Open automod settings","!automod"],["antispam","Toggle spam filter","!antispam on"],["antilink","Toggle link filter","!antilink on"],["anticaps","Toggle caps filter","!anticaps on"]] },
  { name:"Leveling", tag:"Engagement", icon:"📈", desc:"XP, ranks and role rewards.", points:["Rank cards","Role rewards per level"],
    cmds:[["rank","Show your rank card","!rank"],["leaderboard","Top members by XP","!leaderboard"],["levelrole","Add a role reward","!levelrole 5 @role"],["setxp","Set a member’s XP","!setxp @user 500"]] },
  { name:"Music", tag:"Music", icon:"🎵", desc:"High-quality music with 24/7 mode.", points:["YouTube, Spotify and more","24/7 voice mode"],
    cmds:[["play","Play a song or playlist","/play <song>"],["pause","Pause playback","!pause"],["skip","Skip the current track","!skip"],["queue","Show the queue","!queue"],["volume","Change the volume","!volume 80"],["247","Toggle 24/7 mode","!247"]] },
  { name:"Tickets", tag:"Utility", icon:"🎫", desc:"Private support threads.", points:["One-click ticket creation","Private threads for staff"],
    cmds:[["ticket","Create or set up tickets","!ticket setup"]] }
];

const PLANS = [
  { name:"Free", badge:"", price:"$0", per:"forever", hot:false,
    items:["All core modules","Prefix + slash commands","Community support"], cta:"Get started", link:"invite" },
  { name:"Server Premium", badge:"Monthly", price:"$4", per:"/ month", hot:true,
    items:["All premium features","Applies to 1 server","Cancel any time","Priority support"], cta:"Get Server Premium", link:"support" },
  { name:"Lifetime Premium", badge:"Permanent", price:"$9", per:"one-time", hot:false,
    items:["All premium features","Pay once, keep forever","Applies to 1 server","All future updates"], cta:"Get Lifetime", link:"support" }
];

const FAQ = [
  ["How do I add EYRIE to my server?","Click Add to Discord, choose your server and approve the permissions."],
  ["Why is Antinuke not kicking someone?","Move EYRIE’s role above every other role in Server Settings → Roles, and run the antinuke check command."],
  ["Does EYRIE support slash commands?","Yes. Every command works with both the ! prefix and the / slash menu."],
  ["Where can I get help?","Join our support server and open a ticket. We usually reply quickly."]
];
