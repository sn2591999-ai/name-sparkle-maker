import type { NamePageSource } from "../name-pages";

const page: NamePageSource = {
  slug: "discord-stylish-names",
  navLabel: "Discord names",
  summary: "Fancy Discord display names and server nicknames to copy.",
  title: "Stylish Discord Names – Fancy Display Name Ideas | StylishNameMaker",
  description:
    "Copy 40 stylish Discord name ideas or make your own fancy display name and server nickname with our free Unicode font generator.",
  heading: ["Stylish names", "for Discord"],
  intro:
    "Stand out in member lists and voice channels with a stylish Discord display name. Style your own name, or copy one of 40 ideas below.",
  ideasHeading: "Discord name ideas",
  sampleNames: ["Pixel", "Bilal", "Nova", "Raven", "Kai"],
  groups: [
    {
      label: "Gamer",
      styles: ["gamer", "lenticular", "bold-fraktur"],
      names: [
        "RespawnReady",
        "LagSurvivor",
        "NightRaider",
        "CritHit",
        "AFK Legend",
        "QueuePop",
        "TankMain",
        "HealerOnDuty",
        "SpeedrunSoul",
        "BossFight",
      ],
    },
    {
      label: "Chill",
      styles: ["small-caps", "sans", "bold-script"],
      names: [
        "Lofi Listener",
        "Midnight Chat",
        "Tea And Code",
        "Slow Mornings",
        "Quiet Hours",
        "Cozy Corner",
        "Rainy Window",
        "Late Owl",
        "Mellow Moon",
        "Soft Voice",
      ],
    },
    {
      label: "Mysterious",
      styles: ["fraktur", "double-struck", "sound"],
      names: [
        "Unknown Signal",
        "Shadow Byte",
        "Static Ghost",
        "Null Pointer",
        "Echo Zero",
        "Silent Raven",
        "Glitch Wraith",
        "Void Walker",
        "Cipher Night",
        "Hidden Path",
      ],
    },
    {
      label: "Funny",
      styles: ["circled", "squared", "upside-down"],
      names: [
        "Mute Button",
        "Ping Me Never",
        "Server Gremlin",
        "Emoji Spammer",
        "Typing Forever",
        "Bot Not Bot",
        "Lurker Pro",
        "Reaction Only",
        "Meme Archive",
        "Ctrl Z Life",
      ],
    },
  ],
  guide: [
    {
      title: "Discord's three kinds of names",
      intro:
        "Discord gives you a username, a global display name and a separate nickname for each server. Knowing where fancy text works saves you from errors.",
      subsections: [
        {
          title: "Username: plain only",
          text: "Your Discord username is unique and is used to add you as a friend. It only allows lowercase letters, numbers, underscores and periods, so stylish fonts will not work there. Pick something short and easy to type, because friends will need to type it exactly to find you.",
        },
        {
          title: "Display name and server nicknames: style freely",
          text: "Your display name is what people see in chats and member lists across Discord, and it accepts Unicode characters. Each server also lets you set a nickname that only appears in that server, which is perfect for a themed or decorated name. Some servers have their own rules about nicknames, so read the rules channel before using lots of symbols.",
        },
      ],
    },
    {
      title: "Setting a stylish Discord name",
      intro:
        "Type your name above, press Generate and copy a style. In Discord, open User Settings, go to your profile and paste into the display name field, or right-click a server icon and edit your server profile.",
      subsections: [
        {
          title: "Keep mentions easy",
          text: "When people @mention you, Discord matches what they type against names. Heavily styled names can be hard to mention because friends cannot type the special letters. Keeping your normal name inside the style, or using a styled nickname only in fun servers, makes it easier for people to reach you.",
        },
        {
          title: "Readability in dark and light mode",
          text: "Thin scripts and small symbols can be hard to see on Discord's dark theme. After pasting, check your name in a busy chat. If it looks faint, switch to a bold or double-struck style. These are easier to read and still look different from everyone else in the member list.",
        },
      ],
    },
    {
      title: "Be a good server member",
      intro:
        "A creative name helps you build a presence in a community, but it should never get in the way of other members.",
      subsections: [
        {
          title: "Avoid names that disrupt",
          text: "Some symbols stretch across multiple lines or overlap other text. Moderators often change or remove these names because they make chat hard to read. Stick to the styles on this page, which change the letters without breaking the layout, and avoid stacking many decorations together.",
        },
        {
          title: "Protect your identity",
          text: "Large public servers include many strangers. Keep your full name, age and location out of your display name. A themed name like Midnight Chat or Pixel lets you be recognizable within a community without sharing anything personal.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can my Discord username have fancy fonts?",
      a: "No. Usernames allow only lowercase letters, numbers, underscores and periods. Use stylish text for your display name or server nickname.",
    },
    {
      q: "How do I change my nickname in one server only?",
      a: "Open the server, select your server profile and paste a styled nickname. It only shows in that server.",
    },
    {
      q: "Why can't friends mention me?",
      a: "Special letters are hard to type. Keep a normal word in your name or tell friends your plain username.",
    },
    {
      q: "Will these symbols break Discord?",
      a: "No. These styles only swap letters for Unicode characters and display normally in chats and member lists.",
    },
  ],
};

export default page;
