import herPortrait from "./photos/her-portrait.jpg";
import memoryGoldenHour from "./photos/memory-golden-hour.jpg";
import memoryRoseBlush from "./photos/memory-rose-blush.jpg";
import memoryTogether from "./photos/memory-together.jpg";
import type { GiftConfig } from "../src/types/gift";

/**
 * ============================================================================
 *  CUSTOMIZE YOUR NEW YEAR 2027 WEBSITE RIGHT HERE IN VS CODE!
 *  Save this file (Ctrl + S) and the live website updates immediately.
 *
 *  To change photos:
 *  1. Put your photo inside:  INFO CHANGE/photos/
 *  2. Import it at the top (e.g. `import pic1 from "./photos/pic1.jpg";`)
 *  3. Use `pic1` in `heroPhoto` or inside `memories` below!
 * ============================================================================
 */
export const SITE_CONFIG: GiftConfig = {
  configRevision: 5,

  // 1. HER NAME, YOUR NAME & COUNTDOWN
  herName: "Sangita",
  yourName: "Srutakirtish",
  targetDate: "2027-01-01T00:00", // Format: YYYY-MM-DDTHH:mm

  // 2. HERO & FEATURED DOTTED PORTRAIT
  heroEyebrow: "Welcome To 2027 • Together",
  heroSubtitle:
    "Every ordinary day felt like magic because I got to spend it with you. Here is to every laugh, late-night talk, and dream waiting for us in 2027.",
  heroPhoto: herPortrait, // Replace `herPortrait` or swap INFO CHANGE/photos/her-portrait.jpg
  alternatePhotos: [], // Optional extra photos e.g. [pic2, pic3] imported from ./photos/
  frameStyle: "arch", // "arch" | "polaroid" | "circle"
  photoFocus: "center 20%", // "center top" | "center 20%" | "center center" | "center bottom"
  portraitCaption: "Projected in starlight — my favorite view in every year",

  // 3. DOTTED ML PROJECTION SETTINGS
  dotted: {
    mode: "dotted", // "dotted" | "blend" | "photo" | "moon"
    density: "fine", // "fine" | "balanced" | "dreamy"
    dotLevel: 5, // 1 (Dreamy) .. 5 (Ultra HD) — can also be adjusted on screen with - / +
    palette: "true-color-glow", // "starlight-gold" | "rose-constellation" | "true-color-glow"
    useMlModel: true,
    interactiveRipple: true,
    photoOpacityInBlend: 0.62
  },

  // 3B. HINDI BOLLYWOOD ROMANTIC BACKGROUND MUSIC
  music: {
    defaultSong: "kaun-tujhe", // "kaun-tujhe" (Palak Muchhal) | "midnight-medley" | "raabta" | "tum-hi-ho" | "pehla-nasha" | "tera-ban-jaunga" | "kal-ho-naa-ho" | "kesariya"
    autoCycle: false, // Set true to cycle through the full Bollywood romantic playlist
    customAudioUrl: "", // Optional: import Palak Muchhal's .mp3 into INFO CHANGE/ and pass it here to play the original vocal track
    customAudioTitle: ""
  },

  // 4. WEBSITE DESIGN, COLORS & EFFECTS
  design: {
    theme: "midnight", // "midnight" | "rose" | "aurora" | "velvet" | "lavender"
    customAccent: "", // Optional hex e.g. "#ff9ec4" (leave "" to use theme color)
    customAccent2: "", // Optional hex e.g. "#ffe0a3"
    fontStyle: "editorial", // "editorial" | "romance" | "poetic"
    heroLayout: "split", // "split" | "centered"
    surfaceStyle: "glass", // "glass" | "velvet" | "silk"
    fireworkMode: "mixed", // "mixed" | "hearts" | "gold"
    floatingPetals: true,
    showEnvelope: true,
    sections: {
      countdown: true,
      letter: true,
      reasons: true,
      memories: true,
      wish: true
    }
  },

  // 5. FLOATING "WANT TO OPEN THIS?" + CUTE UPSET/PLEA PROMPTS
  teaseGate: {
    enabled: true,
    promptTitle: "Want to open this?",
    steps: [
      {
        message: "I made a little New Year secret just for you… ready?",
        buttonLabel: "✨ Yes, open it!",
        negativeLabel: "Hmm, maybe not 😒"
      },
      {
        message: "Wait — promise you'll give me your cutest smile first? 😊",
        buttonLabel: "I promise, open!",
        negativeLabel: "Still a bit mad 🙄"
      },
      {
        message: "Careful… I may have fallen a little too hard for you this year 💓",
        buttonLabel: "Aww, let me see!",
        negativeLabel: "Nope, try harder 😤"
      },
      {
        message: "Wait, are you blushing right now? You're way too cute when you do 🌸",
        buttonLabel: "Stop teasing & open!",
        negativeLabel: "Not blushing yet 🙈"
      },
      {
        message: "Every midnight wish I made for 2027 somehow started with you ✨",
        buttonLabel: "Open my heart 🥹",
        negativeLabel: "Convince me more 😌"
      },
      {
        message: "Last catch — ready to see how hopelessly crazy I am about you? 🥂",
        buttonLabel: "Yes, show me! 🎆",
        negativeLabel: "Wait… no! 😜"
      }
    ],
    negativeSteps: [
      {
        message:
          "Wait… are you still a tiny bit upset with me? 🥺 Look how hard my heart is trying right now!",
        acceptLabel: "Okay fine, smiling 🙂",
        rejectLabel: "Nope, still upset 😒"
      },
      {
        message:
          "Hey, don't stay mad at the guy who literally built a sky full of stars just to see your eyes shine 🌙✨",
        acceptLabel: "Aww… okay maybe 🥺",
        rejectLabel: "Hmph, not enough 🙄"
      },
      {
        message:
          "Honestly, you look dangerously adorable even when you pretend to be angry at me 🌸💓",
        acceptLabel: "Stoppp, I'm blushing 🙈",
        rejectLabel: "Still pretending 😤"
      },
      {
        message:
          "What if I promise extra warm hugs, endless patience, and loving you louder in 2027? 🫂✨",
        acceptLabel: "That's sweet, open! 🥹",
        rejectLabel: "Say please first 😌"
      }
    ],
    pleaStage: {
      message:
        "Plz plz plzzz… 🥺💓 Don't leave me hanging right before 2027! One tiny tap on Accept — I promise this whole midnight sky was made to make you smile ✨",
      acceptLabel: "💖 Plz Plz Plz… Accept!",
      rejectLabel: "Reject 🙈",
      rejectTeaseNote:
        "Nice try 😘 Reject is broken when it comes to us — only Accept works tonight!"
    },
    caughtYouTitle: "Finally, I got you! 😉💓",
    caughtYouMessage:
      "I knew you couldn't resist me for long… look at that cute blush! Welcome to our 2027, my love ✨🎆"
  },

  // 6. YOUR LOVE LETTER
  letterHeading: "Before the Clock Strikes Twelve",
  letterBody:
    "As this year gently closes and a brand new one begins, I just wanted you to pause for a moment and see yourself the way I see you — radiant, kind, and effortlessly the best part of my every day.\n\nThank you for every smile you gave me when I needed it most, for every small moment that turned into my favorite memory, and for making my world feel softer and brighter just by being in it.\n\nIn 2027, my biggest wish is simple: more time with you, more adventures together, and a thousand more reasons to make you feel as loved as you make me feel.",
  letterClosing: "Always & forever yours,",

  // 7. INTERACTIVE KEEPSAKE CARDS (TAP TO REVEAL)
  reasons: [
    {
      title: "Your Smile",
      text: "It is still my favorite sight in the entire world — one look from you can turn my hardest day around."
    },
    {
      title: "Our Late-Night Talks",
      text: "Even silence with you feels warm, and hours with you always pass like minutes."
    },
    {
      title: "The Way You Care",
      text: "You notice the little things nobody else sees, and you love with a gentleness I will never take for granted."
    },
    {
      title: "My 2027 Promise",
      text: "I promise to keep choosing you, cheering for your dreams, and holding your hand through every season ahead."
    }
  ],

  // 8. MEMORY GALLERY (IMPORT PHOTOS FROM ./photos/ ABOVE & SET `image: myPic`)
  memories: [
    {
      image: memoryGoldenHour,
      icon: "☀️",
      date: "Golden Hour",
      caption: "Even sunset light slows down just to glow on you",
      focus: "center 20%"
    },
    {
      image: memoryTogether,
      icon: "🥂",
      date: "You & Me • Together",
      caption: "My favorite place in every universe is right beside you",
      focus: "center 22%",
      featured: true
    },
    {
      image: memoryRoseBlush,
      icon: "🌹",
      date: "Rose & Blush",
      caption: "That shy little smile that makes my heart forget how to beat",
      focus: "center 34%"
    }
  ]
};
