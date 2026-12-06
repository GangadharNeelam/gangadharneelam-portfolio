import fs from "fs";
import path from "path";

/**
 * SERVER-SIDE PRIVATE VAULT PROFILES & AUTO-DISCOVERED PRIVATE MEDIA
 * ---------------------------------------------------------------------------
 * To add new photos for Varma or Gayathri without touching code:
 *   - Drop .jpg / .jpeg / .png / .webp files into:
 *       private/chosen-family/varma/
 *       private/chosen-family/gayathri/
 *   - Push to GitHub / deploy. They are automatically discovered and served
 *     ONLY to that authenticated member via /api/chosen-family/media/[id].
 *
 * Edit the personal letters below anytime to add inside jokes or new notes.
 */

const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

export const MEDIA_MIME_TYPES = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

// Optional custom captions, framing & stories keyed by exact filename inside
// private/chosen-family/<userId>/. Any new dropped photo without an entry here
// still renders automatically with clean default styling.
const PRIVATE_PHOTO_NOTES = {
  varma: {
    "varma-overlook-portrait.jpg": {
      caption: "Above the falls",
      description:
        "Standing by the railing with the roar of water right behind us - one of those quiet afternoons where nothing needed to be rushed.",
      orientation: "portrait",
      objectPosition: "center 20%",
      order: 1,
    },
    "varma-waterfall-seated.jpg": {
      caption: "Mist on the rocks",
      description:
        "Sitting on the riverbank boulders while mist drifted over the water. Easy silence, clear skies, and zero rush to leave.",
      orientation: "portrait",
      objectPosition: "center 24%",
      order: 2,
    },
    "varma-cliff-waterfall.jpg": {
      caption: "Looking down at emerald water",
      description:
        "From the edge of the sandstone ridge watching the waterfall drop straight into the green pool below.",
      orientation: "portrait",
      objectPosition: "center 34%",
      order: 3,
    },
    "waterfall-red-hoodie.jpg": {
      caption: "Facing the open water",
      description:
        "Just standing on the stones taking in the whole sweep of the falls - a frame that still brings back the sound of that day.",
      orientation: "portrait",
      objectPosition: "center 25%",
      order: 4,
    },
  },
  gayathri: {
    "gayathri-festive.jpg": {
      caption: "Lamps, silk, and a festive morning",
      description:
        "Warm lamp glow, flowers on the floor, and that peaceful, unmistakable smile that lights up every festival at home.",
      orientation: "portrait",
      objectPosition: "center 18%",
      order: 1,
    },
    "gayathri-roses.jpg": {
      caption: "Peach & pink roses",
      description:
        "That soft, shy smile looking down at a little bouquet - one of those gentle moments you want to freeze forever.",
      category: "Together",
      orientation: "portrait",
      objectPosition: "center 22%",
      section: "together",
      order: 2,
    },
    "gayathri-tiny-flower.jpg": {
      caption: "A tiny flower on an evening walk",
      description:
        "Stopping mid-walk just to hold out a little white wildflower - turning an ordinary night street into something sweet.",
      orientation: "portrait",
      objectPosition: "center 26%",
      order: 3,
    },
    "gayathri-green-bangles.jpg": {
      caption: "Green bangles & biggest smile",
      description:
        "Hands up showing off the sparkling green bangles and jhumkas - pure joy in a single frame.",
      orientation: "portrait",
      objectPosition: "center 24%",
      order: 4,
    },
    "gayathri-gorintaku.jpg": {
      caption: "Fresh gorintaku palms",
      description:
        "Peeking out behind bright orange gorintaku fingertips - classic tradition mixed with effortless playfulness.",
      orientation: "portrait",
      objectPosition: "center 26%",
      order: 5,
    },
    "gayathri-terrace-night.jpg": {
      caption: "City lights from the terrace",
      description:
        "Quiet breeze on the rooftop with the whole city glowing behind - calm, easy, and unhurried.",
      orientation: "portrait",
      objectPosition: "center 22%",
      order: 6,
    },
    "gayathri-evening-path.jpg": {
      caption: "Evening stroll under the lights",
      description:
        "Walking down the quiet evening lane with warm streetlights and soft clouds overhead.",
      orientation: "portrait",
      objectPosition: "center 26%",
      order: 7,
    },
    "gayathri-midnight-platform.jpg": {
      caption: "23:50 on the platform",
      description:
        "Late-night train station lights, a cozy hoodie, and that tired-but-happy smile right before midnight.",
      orientation: "portrait",
      objectPosition: "center 24%",
      order: 8,
    },
    "gayathri-pani-puri.jpg": {
      caption: "Red umbrella pani puri stop",
      description:
        "No evening feels complete without a street-side pani puri break under the bright red umbrella.",
      orientation: "portrait",
      objectPosition: "center 22%",
      order: 9,
    },
    "gayathri-street-snacks.jpg": {
      caption: "Evening snacks & hot jalebi",
      description:
        "Warm yellow stall lights, fresh samosas and jalebis, and the happiest street-food pitstop.",
      orientation: "portrait",
      objectPosition: "center 22%",
      order: 10,
    },
    "gayathri-shades.jpg": {
      caption: "Aviators & full attitude",
      description:
        "Sunglasses indoors, playful pout, and zero seriousness - always knowing how to make the room laugh.",
      orientation: "portrait",
      objectPosition: "center 20%",
      order: 11,
    },
    "gayathri-fairy-lights.jpg": {
      caption: "Under the fairy lights",
      description:
        "Cozy corner glow, the world map behind, and a quiet, comfortable evening indoors.",
      orientation: "portrait",
      objectPosition: "center 28%",
      order: 12,
    },
    "gayathri-kitchen-floor.jpg": {
      caption: "Kitchen floor cooking",
      description:
        "Sitting right on the floor making food together - the most real, homey kind of happiness.",
      orientation: "portrait",
      objectPosition: "center 26%",
      order: 13,
    },
    "gayathri-scrunch-smile.jpg": {
      caption: "Unfiltered scrunched-nose laugh",
      description:
        "Pure, unguarded laughter caught right up close - the kind of comfort you only have with chosen family.",
      orientation: "portrait",
      objectPosition: "center 32%",
      order: 14,
    },
    "gayathri-candid.jpg": {
      caption: "Mid-call afternoon",
      description:
        "Nothing posed, nothing planned - just a real, ordinary afternoon caught in the middle of a call, which somehow makes it one of my favourites.",
      category: "Everyday",
      orientation: "landscape",
      objectPosition: "center 24%",
      section: "together",
      order: 15,
    },
    "together-garden-evening.jpg": {
      caption: "Evening smiles by the garden",
      description:
        "Easy evening air, warm smiles side by side, and zero rush to be anywhere else.",
      category: "Evening",
      orientation: "landscape",
      objectPosition: "center 22%",
      section: "together",
      order: 16,
    },
    "together-cinema-credits.jpg": {
      caption: "After the credits rolled",
      description:
        "Still grinning in the theatre aisle as the end credits scrolled across the screen behind us.",
      category: "Movie Night",
      orientation: "landscape",
      objectPosition: "center 25%",
      section: "together",
      order: 17,
    },
    "together-rooftop-shoulders.jpg": {
      caption: "Rooftop shoulder ride at dusk",
      description:
        "Pure carefree chaos on the terrace with city lights waking up all around us.",
      category: "Terrace",
      orientation: "portrait",
      objectPosition: "center 32%",
      section: "together",
      order: 18,
    },
    "together-blue-bangles-gr.jpg": {
      caption: "Blue bangles & GR in henna",
      description:
        "Sparkling blue silk bangles paired with a little henna heart drawn right on the palm.",
      category: "Little Details",
      orientation: "portrait",
      objectPosition: "center 45%",
      section: "together",
      order: 19,
    },
    "together-green-bangles-gr.jpg": {
      caption: "Green bangles & henna heart",
      description:
        "Hands held close with bright green bangles and that tiny GR heart still fresh.",
      category: "Little Details",
      orientation: "portrait",
      objectPosition: "center 45%",
      section: "together",
      order: 20,
    },
    "together-daisy-focus.jpg": {
      caption: "One small white daisy",
      description:
        "Holding up a tiny wildflower in focus on a quiet evening walk together.",
      category: "Evening Walk",
      orientation: "portrait",
      objectPosition: "center 40%",
      section: "together",
      order: 21,
    },
    "together-flowers-lane.jpg": {
      caption: "Yellow & magenta blooms",
      description:
        "Evening walk along the lane framed right behind a bright handful of yellow and magenta flowers.",
      category: "Evening Walk",
      orientation: "portrait",
      objectPosition: "center 32%",
      section: "together",
      order: 22,
    },
    "together-train-doorway.jpg": {
      caption: "At the red train doorway",
      description:
        "Backpack on at the bright red train door - ready for another journey together.",
      category: "On The Move",
      orientation: "portrait",
      objectPosition: "center 26%",
      section: "together",
      order: 23,
    },
  },
};

const SHARED_REEL_PHOTOS = [
  {
    id: "shared-trio-together",
    src: "/chosen-family/trio-together.jpg",
    alt: "All three of us smiling close together",
    caption: "The three of us",
    description:
      "Close together and genuinely happy - the simplest reminder of how lucky I am to have people like you in my life.",
    orientation: "landscape",
    objectPosition: "center 28%",
  },
  {
    id: "shared-trio-flowers",
    src: "/chosen-family/trio-flowers-evening.jpg",
    alt: "Evening walk with yellow blossoms and magenta bougainvillea",
    caption: "Yellow blossoms & evening laughs",
    description:
      "Flowers tucked playfully into our hair on an evening out - zero seriousness and pure laughter.",
    orientation: "landscape",
    objectPosition: "center 22%",
  },
  {
    id: "shared-trio-temple",
    src: "/chosen-family/trio-temple-steps.jpg",
    alt: "Seated side by side on kolam-painted temple steps",
    caption: "Painted temple steps",
    description:
      "Sitting together on colourful stone steps - calm, grounded, and grateful for every season we get to share.",
    orientation: "landscape",
    objectPosition: "center 26%",
  },
];

const VAULT_BASE_PROFILES = {
  varma: {
    id: "varma",
    displayName: "Varma",
    dedication: "For Varma",
    featuredFile: "varma-overlook-portrait.jpg",
    featuredMarginNote: "By the falls - unhurried, just as it should be.",
    salutation: "Varma,",
    letterParagraphs: [
      "I do not say this out loud nearly often enough, so I wanted to leave it somewhere quiet where you can always come back to it. The way you look out for me - checking in without waiting for a reason, noticing when my head is full even when I say I am fine, and stepping up before I even think to ask - is something I never take lightly. You have a quiet, steady way of taking care of the people you love without ever making a show of it.",
      "What means the most to me is how safe and real everything feels around you. With you, there is never any pretending, no keeping score, and no need to explain myself twice. Whether we are miles away watching a waterfall hit the rocks or just sitting around talking about nothing in particular, you make me feel genuinely valued - like my time, my worries, and my small wins actually matter.",
      "That kind of loyalty and warmth is rare, and I know how lucky I am to have a brother I did not just inherit, but found along the way. You have been there through the heavy stretches and the loud, careless laughs alike, and my life is honestly calmer and better simply because you are in it.",
      "Looking ahead, I cannot picture the coming years without you right there in them - more unplanned road trips, bigger milestones to celebrate side by side, building our lives and still finding time to sit down, catch up, and laugh the exact same way years from now. No matter how much life grows or changes around us, I always want you in my corner, and I will always be in yours.",
    ],
    signOffLine: "Always grateful for you,",
    signature: "Gangadhar",
    reelTitle: "Moments I keep close",
    reelNote: "Hover or tap any frame to pause and read it up close.",
  },
  gayathri: {
    id: "gayathri",
    displayName: "Gayathri",
    dedication: "For Gayathri",
    featuredFile: "gayathri-festive.jpg",
    featuredMarginNote: "Festive light & the warmth you bring everywhere.",
    salutation: "Gayathri,",
    letterParagraphs: [
      "Thank you for coming into my life. I don't think I say it nearly enough, or properly when I do, but you have genuinely made my life so much better and brighter than it was before you. Right from day one, you never made me feel like I had to try hard or prove myself to belong. You welcomed me as I was, took the patience to actually understand me, valued me, and always made me feel wanted. That kind of comfort is rare.",
      "It's honestly the small things with you that stay with me the most. The way you look out for me without making a big deal out of it, how you notice when my mood is off before I even say a word, the random mid-call laughs, the evening walks, street-side pani puri, or just sitting on the floor talking about nothing. You bring a kind of warmth that makes even a tiring, ordinary day feel lighter just because you're in it.",
      "We haven't always had it easy. We've had our misunderstandings, our disagreements, and moments where things got messy or frustrating. What makes our bond so special to me isn't that we never fought, it's that even when things got hard, we didn't walk away. We stayed, figured it out, and chose each other instead of giving up. And from the bottom of my heart, I'm truly sorry for every time I hurt you, upset you, or didn't handle something the way I should have, whether I meant to or didn't even realize it at the time. You never deserved a single moment of hurt from my side.",
      "Through everything, there is one thing that has never changed: I have only ever wished good for you, and I have always just wanted to see you genuinely happy. I pray that God hears every single prayer you've ever made, even the quiet ones you don't tell anyone about, and gives you the exact life you've always dreamed of and manifested for yourself.",
      "More than anything, I really hope and wish that our bond stays forever. Life will keep moving, seasons will change, and we'll have new milestones and busy days ahead, but I want you in my life through all of it. Years from now, I still want us checking in on each other, laughing at the same silly things, and having each other's back the exact same way we do today.",
    ],
    signOffLine: "Always here for you,",
    signature: "Gangadhar",
    togetherTitle: "Our Memories Together",
    togetherNote: "Tap any photograph to view it up close.",
    reelTitle: "Moments I keep close",
    reelNote: "Hover or tap any frame to pause and read it up close.",
  },
};

function prettifyFilename(fileName) {
  const base = path.basename(fileName, path.extname(fileName));
  return base
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function discoverPrivatePhotos(userId) {
  const userDir = path.join(process.cwd(), "private", "chosen-family", userId);
  const notesMap = PRIVATE_PHOTO_NOTES[userId] || {};

  let files = [];
  try {
    files = fs
      .readdirSync(userDir, { withFileTypes: true })
      .filter((entry) => {
        if (!entry.isFile()) return false;
        const ext = path.extname(entry.name).toLowerCase();
        return ALLOWED_EXTENSIONS.has(ext);
      })
      .map((entry) => entry.name);
  } catch {
    files = [];
  }

  // Sort curated photos by explicit order first, then any newly dropped files alphabetically
  files.sort((a, b) => {
    const orderA = notesMap[a]?.order ?? 999;
    const orderB = notesMap[b]?.order ?? 999;
    if (orderA !== orderB) return orderA - orderB;
    return a.localeCompare(b);
  });

  return files.map((fileName) => {
    const meta = notesMap[fileName] || {};
    return {
      id: `priv-${fileName}`,
      fileName,
      src: `/api/chosen-family/media/${encodeURIComponent(fileName)}`,
      alt: meta.caption || prettifyFilename(fileName),
      category: meta.category || "Memory",
      caption: meta.caption || prettifyFilename(fileName),
      description: meta.description || "",
      orientation: meta.orientation || "portrait",
      objectPosition: meta.objectPosition || "center 22%",
      section: meta.section || "reel",
    };
  });
}

function hydrateProfile(userId) {
  const base = VAULT_BASE_PROFILES[userId];
  if (!base) return null;

  const privatePhotos = discoverPrivatePhotos(userId);
  const featuredMatch =
    privatePhotos.find((p) => p.fileName === base.featuredFile) ||
    privatePhotos[0] ||
    SHARED_REEL_PHOTOS[0];

  const togetherPhotos = privatePhotos.filter((p) => p.section === "together");
  const soloReelPhotos = privatePhotos.filter((p) => p.section !== "together");
  const reelPhotos = [...soloReelPhotos, ...SHARED_REEL_PHOTOS];

  return {
    id: base.id,
    displayName: base.displayName,
    dedication: base.dedication,
    featuredPhoto: {
      src: featuredMatch.src,
      alt: featuredMatch.alt,
      objectPosition: featuredMatch.objectPosition,
      marginNote: base.featuredMarginNote,
    },
    salutation: base.salutation,
    letterParagraphs: base.letterParagraphs,
    signOffLine: base.signOffLine,
    signature: base.signature,
    togetherTitle: base.togetherTitle || "Our Memories Together",
    togetherNote: base.togetherNote || "Tap any photograph to view it up close.",
    togetherPhotos,
    reelTitle: base.reelTitle,
    reelNote: base.reelNote,
    photos: reelPhotos,
  };
}

function getConfiguredPasscode(userId) {
  if (userId === "varma") {
    return process.env.CHOSEN_FAMILY_VARMA_PASSCODE || "varma2026";
  }
  if (userId === "gayathri") {
    return process.env.CHOSEN_FAMILY_GAYATHRI_PASSCODE || "gayathri2026";
  }
  return null;
}

export function authenticateVaultUser(rawUsername, rawPasscode) {
  const normalized = String(rawUsername || "").trim().toLowerCase();
  const passcode = String(rawPasscode || "").trim();
  if (!VAULT_BASE_PROFILES[normalized]) return null;

  const expected = getConfiguredPasscode(normalized);
  if (!expected || passcode !== expected) return null;

  return hydrateProfile(normalized);
}

export function getVaultProfileById(userId) {
  const normalized = String(userId || "").trim().toLowerCase();
  if (!VAULT_BASE_PROFILES[normalized]) return null;
  return hydrateProfile(normalized);
}
