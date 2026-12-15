import { FONT_STYLES } from "./fancy-text";

export interface NameIdea {
  name: string;
  text: string;
  category: string;
}
export interface GuideSection {
  title: string;
  intro: string;
  subsections: { title: string; text: string }[];
}
export interface IdeaGroup {
  label: string;
  /** Font style ids from FONT_STYLES, used in turn for the names in this group. */
  styles: string[];
  names: string[];
}
export interface NamePageSource {
  /** URL path without the leading slash, e.g. "free-fire-stylish-names". */
  slug: string;
  /** Short label for menus, cards and links. */
  navLabel: string;
  /** One-line summary for the name ideas hub. */
  summary: string;
  title: string;
  description: string;
  /** H1 as [plain part, highlighted part]. */
  heading: [string, string];
  intro: string;
  /** Section heading after the idea count, e.g. "Free Fire names to copy". */
  ideasHeading: string;
  sampleNames: string[];
  groups: IdeaGroup[];
  guide: GuideSection[];
  faqs: { q: string; a: string }[];
}
export interface NamePageContent extends NamePageSource {
  ideas: NameIdea[];
}

export function buildNamePage(source: NamePageSource): NamePageContent {
  const ideas = source.groups.flatMap((group) =>
    group.names.map((name, index) => {
      const id = group.styles[index % group.styles.length];
      const style = FONT_STYLES.find((s) => s.id === id);
      if (!style) throw new Error(`Unknown font style "${id}"`);
      return { name, text: style.transform(name), category: group.label };
    }),
  );
  return { ...source, ideas };
}

const groupStyles = {
  Cool: ["sans-bold", "double-struck", "small-caps"],
  Gaming: ["star", "bold-fraktur", "lenticular"],
  Attitude: ["bold", "fraktur", "bold-italic"],
  Aesthetic: ["bold-script", "sparkle", "flower"],
};

function audienceGroups(groups: Record<keyof typeof groupStyles, string[]>): IdeaGroup[] {
  return (Object.keys(groupStyles) as (keyof typeof groupStyles)[]).map((label) => ({
    label,
    styles: groupStyles[label],
    names: groups[label],
  }));
}

export const BOYS_PAGE: NamePageContent = buildNamePage({
  slug: "stylish-names-for-boys",
  navLabel: "Names for boys",
  summary: "Cool nicknames, gamer tags and aesthetic display names for boys.",
  heading: ["Stylish names", "for boys"],
  ideasHeading: "stylish names for boys",
  title: "Stylish Names for Boys – Cool & Gaming Ideas | StylishNameMaker",
  description:
    "Explore 44 stylish names for boys, from cool gamer tags to aesthetic nicknames. Create fancy text with our free generator and copy your favorite name.",
  intro:
    "Find a cool nickname, a bold gamer tag or an aesthetic display name. Make your own name stylish, or choose from 44 ready-made ideas below.",
  sampleNames: ["Bilal", "Zayn", "Alex", "Noah", "Kai"],
  groups: audienceGroups({
    Cool: [
      "Ace",
      "Maverick",
      "Kai",
      "Zayn",
      "Jett",
      "Atlas",
      "Cruz",
      "Axel",
      "Ryder",
      "Knox",
      "Nico",
    ],
    Gaming: [
      "ShadowAce",
      "NeonKnight",
      "FrostByte",
      "PixelWolf",
      "StormRider",
      "GhostMode",
      "BlazeQuest",
      "NovaStrike",
      "EchoRush",
      "VortexKai",
      "TurboJett",
    ],
    Attitude: [
      "Unbroken",
      "LoneWolf",
      "Fearless",
      "RuleBreaker",
      "IronWill",
      "BoldSoul",
      "NoLimits",
      "SilentKing",
      "WildCard",
      "TrueGrit",
      "RebelAce",
    ],
    Aesthetic: [
      "MoonlitKai",
      "CloudAtlas",
      "OceanBlue",
      "VelvetSky",
      "SilverEcho",
      "IndigoJett",
      "StarryNoah",
      "QuietOrbit",
      "MistyRiver",
      "DaydreamZayn",
      "SolarMuse",
    ],
  }),
  guide: [
    {
      title: "How to choose a stylish name that feels like you",
      intro:
        "Start with an idea you actually like, not a pile of symbols. Think about your nickname, a favorite hobby or a mood you want to express. The boys' collection offers starting points, but these styles are open to everyone. Choose a name you can recognize, share and comfortably keep using.",
      subsections: [
        {
          title: "Start with a short, memorable base",
          text: "Try your first name, a nickname or two familiar words. Kai, Atlas and Jett work as short bases; names such as PixelWolf add a clear theme. Say each option aloud before decorating it. If a friend cannot remember or pronounce it, simplify the spelling. Avoid adding random numbers just to make a name look different. When a platform requires a unique username, a meaningful word can be easier to remember than a long string of digits.",
        },
        {
          title: "Match the name to the setting",
          text: "A casual chat name and a competitive game name can have different personalities. For a social profile, a clean bold version of your real nickname may feel natural. For a game, a fictional alias can separate play from your everyday identity. Keep school, work and public accounts in mind before choosing an aggressive phrase. You can sound confident without insulting other players, copying a creator's identity or suggesting that you represent a team you have not joined.",
        },
      ],
    },
    {
      title: "Pick between cool, gaming, attitude and aesthetic ideas",
      intro:
        "The four groups give you different starting points rather than strict rules. Cool names emphasize a simple identity, gaming names suggest action or a fictional character, attitude names express confidence, and aesthetic names lean into imagery. Browse each group before settling on one. You can borrow a base from one category and apply a completely different font in the generator. The idea and the lettering do not have to come as a fixed pair.",
      subsections: [
        {
          title: "Keep gaming and attitude names readable",
          text: "ShadowAce or IronWill can make an impression without needing a symbol around every letter. Bold text and gothic lettering offer different looks, so compare them at the size your game actually displays. A name that looks great on a full screen may become hard to read in a small player list. Use decoration sparingly when teammates need to identify you quickly. Keep a plain-text version handy for friend requests, voice chats and any game field that rejects special characters.",
        },
        {
          title: "Build an aesthetic name around one image",
          text: "Names such as OceanBlue and QuietOrbit work because they suggest a clear scene. Pick one theme: space, weather, music or a favorite color. Pair it with your nickname if you want a more personal result, then try script or outline lettering. Resist combining every theme into one long name. A single recognizable image is usually easier to remember. Look at the result beside your profile picture so the words and the picture feel intentional rather than unrelated.",
        },
      ],
    },
    {
      title: "Generate fancy text and test it before saving",
      intro:
        "Type your chosen name in the box and press Generate. The results use the same Unicode transformations as the homepage, including bold, script, outline and decorated styles. These are alternate text characters, not a font file you install. Copy a result, paste it into the destination field and check the preview before saving your profile. The generator changes the lettering; it does not reserve usernames or check whether a name is already taken.",
      subsections: [
        {
          title: "Check the actual app's name rules",
          text: "Display names and account usernames are not always the same field. An app may allow decoration in a display name while limiting its username to ordinary letters, numbers or a few punctuation marks. Games can also impose their own length and character rules. If a result is rejected, remove the outer symbols or choose a simpler style. Do not assume that every Unicode character will work everywhere. Test on your actual device, and ask a friend to check how it appears on theirs.",
        },
        {
          title: "Keep an accessible version nearby",
          text: "Fancy characters may be spoken unexpectedly by screen readers, and unfamiliar lettering can make names harder for people to recognize. Keep your regular nickname visible in a bio or another suitable profile field when clarity matters. Use plain text for important contact information, links and instructions. If someone needs to search for you, share the account's ordinary username or profile link instead of relying only on the decorative display name. Style should add personality without making your identity difficult to find.",
        },
      ],
    },
    {
      title: "Make your final choice safe and personal",
      intro:
        "Before you commit, compare two or three options rather than collecting dozens indefinitely. Paste each into the same profile preview and look at the spacing, letter shapes and overall length. Choose the one you can recognize immediately. A name does not need the most elaborate frame to stand out. Often, a familiar nickname in a clean style makes a stronger impression than an alias that feels disconnected from the person using it.",
      subsections: [
        {
          title: "Leave private details out of public names",
          text: "Avoid combining your full legal name with a birth year, school, address or phone number. Public gaming profiles can be seen by people outside your friend group, so use a nickname if you want some separation. Check that your alias does not accidentally reveal details you would not share in a public conversation. A fictional word pair can still feel personal without being identifying. Never use someone else's private information as a joke, and avoid names designed to impersonate another account.",
        },
        {
          title: "Save a backup and revisit when needed",
          text: "Copy your favorite result into a note along with its plain spelling. If a platform stops displaying a symbol correctly, you can switch to a simpler variation without rebuilding the name from memory. Reuse a recognizable base across accounts if that helps friends find you, but respect each site's rules. A stylish name is a flexible display choice, not a permanent commitment. When your interests change, update the theme while keeping enough familiarity that your friends still know it is you.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can I use these names in games?",
      a: "You can try them as gamer tags where special characters are allowed. Each game has its own name rules; if a decorated result is rejected, try bold text or the plain nickname.",
    },
    {
      q: "Are the ready-made names available usernames?",
      a: "Availability is not checked. These are display-name ideas, so check the username field in the app or game before choosing one.",
    },
    {
      q: "Can I style my own name instead?",
      a: "Yes. Enter your name above, press Generate and copy any result. The same free generator works on the homepage too.",
    },
    {
      q: "Why do some letters appear as boxes?",
      a: "Your device or the destination app may not support those Unicode characters. Choose a different style and test it before saving.",
    },
  ],
});

export const GIRLS_PAGE: NamePageContent = buildNamePage({
  slug: "stylish-names-for-girls",
  navLabel: "Names for girls",
  summary: "Aesthetic nicknames, gamer tags and confident names for girls.",
  heading: ["Stylish names", "for girls"],
  ideasHeading: "stylish names for girls",
  title: "Stylish Names for Girls – Aesthetic & Gaming Ideas | StylishNameMaker",
  description:
    "Discover 44 stylish names for girls, including aesthetic nicknames, cool gamer tags and attitude ideas. Generate fancy text for your name and copy it free.",
  intro:
    "Explore aesthetic nicknames, confident gamer tags and cool display names. Style your own name, or copy one of 44 ready-made ideas for your next profile.",
  sampleNames: ["Ayesha", "Luna", "Sophia", "Maya", "Zoe"],
  groups: audienceGroups({
    Cool: ["Luna", "Aria", "Zoe", "Maya", "Skye", "Jade", "Raven", "Quinn", "Sage", "Ivy", "Cleo"],
    Gaming: [
      "NovaQuest",
      "PixelLuna",
      "FrostFox",
      "NeonRaven",
      "EchoBlade",
      "StormIvy",
      "ArcadeAria",
      "ShadowSkye",
      "EmberRush",
      "LunarKnight",
      "GlitchJade",
    ],
    Attitude: [
      "FearlessSoul",
      "WildHeart",
      "RebelRose",
      "Unstoppable",
      "BoldQueen",
      "NoDrama",
      "FreeSpirit",
      "OwnTheSky",
      "BraveMuse",
      "IronRose",
      "StayTrue",
    ],
    Aesthetic: [
      "MoonlitLuna",
      "PetalDream",
      "VelvetRose",
      "CloudMuse",
      "PearlSky",
      "LilacEcho",
      "StarlitMaya",
      "WillowWish",
      "OceanBloom",
      "SilverAria",
      "DaisyOrbit",
    ],
  }),
  guide: [
    {
      title: "Choose a stylish name with your own personality",
      intro:
        "Your display name can be playful, competitive or understated. You do not need a floral name because you are browsing the girls' collection. Use these ideas as starting points. A simple nickname can be as distinctive as a decorated alias. Start with the words, then decide how much style to add.",
      subsections: [
        {
          title: "Find a base you will enjoy using",
          text: "Write down a few possibilities: your nickname, a favorite fictional theme, a color or a word that describes your mood. Luna and Jade are short options; CloudMuse and RebelRose give you a more themed identity. Say each one aloud and imagine a friend calling you by it. If a combination feels forced, remove a word. Choose something you would still like without the fancy lettering, because you may need a plain version in apps that restrict special characters.",
        },
        {
          title: "Decide how personal your profile should be",
          text: "A public gaming account does not need to use the same name as a private family chat. Think about who can see the profile and whether you want strangers to connect it with your everyday identity. A nickname can make the account feel personal without sharing your full name. If you use the profile for professional work, prioritize recognition over elaborate decoration. If it is a hobby account, a fictional alias can give you more room to experiment with different moods.",
        },
      ],
    },
    {
      title: "Explore four different name styles",
      intro:
        "Cool, gaming, attitude and aesthetic describe the mood of the names, not rules about who should use them. Browse all four groups and notice which words you keep returning to. You might like a short cool name in script, or a dreamy name in bold gothic text. The ready-made examples show possibilities, while the generator lets you apply another style to your own spelling. Mixing ideas thoughtfully is more useful than copying every decoration you see.",
      subsections: [
        {
          title: "Give aesthetic names a clear theme",
          text: "PetalDream suggests something different from DaisyOrbit, even though both include a nature word. Pick one visual direction, such as flowers, night skies, ocean colors or music. Pair your favorite word with a short nickname, then compare script, outline and clean bold versions. Keep the finished name short enough to read beside a small profile picture. A name with one clear theme is easier to recognize than a long collection of unrelated words, hearts, stars and punctuation competing for attention.",
        },
        {
          title: "Choose confident gaming and attitude names",
          text: "A competitive nickname can feel bold without being hostile. EchoBlade, IronRose and StayTrue suggest different personalities while keeping a readable base. Consider how the name will appear in a scoreboard or a chat message, not only in a large profile preview. Too many outer symbols can crowd out the word itself. Avoid language aimed at insulting other players or suggesting false team membership. A confident name should express your style, not make someone else the target of the joke.",
        },
      ],
    },
    {
      title: "Turn your chosen name into copy-ready text",
      intro:
        "Enter your name in the generator and press Generate to see the available styles. Copy one result and paste it into the profile field where you plan to use it. The lettering is made from Unicode characters, so you do not need to install a separate font. Results can look different across devices and apps. Always review the destination's own preview before saving, especially if you choose a style with small letters or several decorative symbols.",
      subsections: [
        {
          title: "Separate display names from usernames",
          text: "An account can have both a display name and a unique username, and the rules for those fields may differ. A decorated name that works in the first field may not be accepted in the second. The generator does not check availability, reserve an account name or bypass a platform's restrictions. Read the app's current rules if your result is rejected. Try fewer symbols or a simpler font first, and keep an ordinary spelling available for account handles that require it.",
        },
        {
          title: "Test readability and accessibility",
          text: "Look at the pasted name on a phone, not just a desktop screen. Ask whether the words are easy to recognize at a glance and whether the symbols display correctly. Some Unicode styles can be difficult for screen readers to pronounce, so keep a plain version of your name visible where clarity matters. Share a profile link or ordinary account handle when someone needs to find you. Avoid using decorative characters for essential instructions, contact details or information people need to read accurately.",
        },
      ],
    },
    {
      title: "Keep your name recognizable, private and flexible",
      intro:
        "Compare your shortlisted names in the same setting. Use the same profile picture and field so the comparison is fair. Look for breathing room around the letters. If a style feels crowded, remove a wrapper. Choose a name that stays comfortable and clear when the novelty wears off.",
      subsections: [
        {
          title: "Avoid revealing more than you intend",
          text: "Do not add a school name, birthday, phone number or home location to a public nickname. Several small details together can reveal more than a single word alone. Use a fictional theme if you want your public account to stay separate from private accounts. Check the whole profile, not just the name, for information you would rather keep within your friend group. Also avoid imitating another person's account closely enough that people might mistake you for them. Originality and privacy work well together.",
        },
        {
          title: "Keep a plain backup for later",
          text: "Save the fancy result and its ordinary spelling in a note. That gives you an easy fallback if an app rejects the characters or a device shows missing-symbol boxes. You can keep the base name and change only the lettering when your taste changes. Consistency can help friends recognize you across profiles, but it is fine to use different aliases for different communities. Revisit the name occasionally, check that it still suits you, and favor a readable result over adding decoration just for its own sake.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Do I have to choose a floral or cute name?",
      a: "No. Pick any style you like, including cool, bold or competitive gaming names. Both collections are open to everyone.",
    },
    {
      q: "Will these names work on social media?",
      a: "They may work in display names or bios where Unicode text is allowed. Username fields can have stricter rules, so test the exact field before saving.",
    },
    {
      q: "Can I copy a ready-made idea for free?",
      a: "Yes. Each idea has its own Copy button, and you can also generate stylish versions of your own nickname without an account.",
    },
    {
      q: "How do I make an idea more personal?",
      a: "Use its plain spelling as a starting point, replace a word with your nickname and enter the new version in the generator above.",
    },
  ],
});
